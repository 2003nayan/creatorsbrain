"use server";

import { getVideoIdFromUrl } from "@/lib/getVideoIdFromUrl";
import { redirect } from "next/navigation";

export async function analyseYoutubeVideo(_previousError: string | null, formData: FormData) {
  const url = formData.get("url")?.toString() ?? "";
  const videoId = getVideoIdFromUrl(url);

  if (!videoId) {
    return "Enter a valid YouTube video link. Watch, Shorts, and youtu.be links are supported.";
  }

  redirect(`/video/${videoId}/analysis`);
}
