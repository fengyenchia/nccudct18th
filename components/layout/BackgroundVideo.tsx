"use client";

import { useEffect, useRef } from "react";

const backgroundPath = "/landing/background/landing-background";

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const isAppleDevice = /Macintosh|Mac OS X|iPhone|iPad|iPod/.test(
      navigator.userAgent,
    );
    const supportsWebM = video.canPlayType('video/webm; codecs="vp9"') !== "";
    video.src = `${backgroundPath}.${isAppleDevice || !supportsWebM ? "mp4" : "webm"}`;
    void video.play().catch(() => {
      // Browser autoplay restrictions leave the poster visible.
    });
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      poster={`${backgroundPath}.png`}
    />
  );
}
