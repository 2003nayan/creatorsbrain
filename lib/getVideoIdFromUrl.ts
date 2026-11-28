export function getVideoIdFromUrl(url: string): string | null {
  const input = url.trim();
  let videoUrl: URL;
  try {
    videoUrl = new URL(/^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`);
  } catch {
    return null;
  }

  if (!["http:", "https:"].includes(videoUrl.protocol)) return null;

  const { hostname, pathname, searchParams } = videoUrl;
  const [, firstSegment, secondSegment] = pathname.split("/");
  let videoId: string | null | undefined;

  if (hostname === "youtu.be") {
    videoId = firstSegment;
  } else if (hostname === "youtube.com" || hostname.endsWith(".youtube.com")) {
    if (pathname === "/watch") videoId = searchParams.get("v");
    if (["shorts", "live", "embed"].includes(firstSegment)) videoId = secondSegment;
  }

  return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : null;
}
