"use client";

import { useEffect, useRef } from "react";

export default function YouTubePlayer({
  videoId,
  shape = "16 / 9",
}: {
  videoId: string;
  /** The picture's real width / height. Wider than 16 / 9 trims YouTube's black bars. */
  shape?: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!iframe.contentWindow) return;
        if (entry.isIntersecting) {
          iframe.contentWindow.postMessage(
            JSON.stringify({ event: "command", func: "playVideo" }),
            "*"
          );
        } else {
          iframe.contentWindow.postMessage(
            JSON.stringify({ event: "command", func: "pauseVideo" }),
            "*"
          );
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(iframe);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio: shape }}>
      <iframe
        ref={iframeRef}
        className="absolute top-1/2 -translate-y-1/2 w-full aspect-video"
        src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=${videoId}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Brāv Introduction"
      />
    </div>
  );
}
