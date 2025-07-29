"use server";

import { api } from "@/convex/_generated/api";
import { FeatureFlag, featureFlagEvents } from "@/features/flags";
import { getConvexClient } from "@/lib/convex";
import { client } from "@/lib/schematic";
import { currentUser } from "@clerk/nextjs/server";

import Replicate from "replicate";

const IMAGE_SIZE = { width: 1792, height: 1024 };
const convexClient = getConvexClient();

export const dalleImageGeneration = async (prompt: string, videoId: string) => {
  const user = await currentUser();
  if (!user?.id) throw new Error("User not found");
  if (!prompt) throw new Error("Invalid prompt");

  console.log("🎨 Generating image with prompt:", prompt);

  // Initialize Replicate
  const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN!,
  });

  // Generate image with SDXL
  const output = await replicate.run(
    "stability-ai/sdxl:7762fd07cf82c948538e41f63f77d685e02b063e37e496e96eefd46c929f9bdc",
    {
      input: {
        width: IMAGE_SIZE.width,
        height: IMAGE_SIZE.height,
        prompt: prompt,
        refine: "expert_ensemble_refiner",
        apply_watermark: false,
        num_inference_steps: 25,
      },
    }
  );

  const imageUrl = Array.isArray(output) ? output[0] : null;
  if (!imageUrl) throw new Error("Failed to generate image");

  // Get a short-lived upload URL
  const postUrl = await convexClient.mutation(api.images.generateUploadUrl);

  // Download image from Replicate
  console.log("⬇️ Downloading image from Replicate...");
  const image: Blob = await fetch(imageUrl).then((res) => res.blob());

  // Upload to storage bucket
  const result = await fetch(postUrl, {
    method: "POST",
    headers: { "Content-Type": image.type },
    body: image,
  });

  const { storageId } = await result.json();

  // Save reference in DB
  await convexClient.mutation(api.images.storeImage, {
    storageId,
    videoId,
    userId: user.id,
  });

  const dbImageUrl = await convexClient.query(api.images.getImage, {
    videoId,
    userId: user.id,
  });

  // Track analytics
  await client.track({
    event: featureFlagEvents[FeatureFlag.IMAGE_GENERATION].event,
    company: { id: user.id },
    user: { id: user.id },
  });

  return {
    imageUrl: dbImageUrl,
  };
};
