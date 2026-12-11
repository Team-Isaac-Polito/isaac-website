"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function ProjectReel({
  videoUrl,
  poster,
}: {
  videoUrl: string | null;
  poster: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const syncPlayback = (reduceMotion: boolean) => {
      if (reduceMotion) {
        video.pause();
        return;
      }

      void video.play().catch(() => undefined);
    };

    syncPlayback(motionPreference.matches);
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) =>
      syncPlayback(event.matches);

    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    return () =>
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
  }, []);

  if (!videoUrl) {
    return (
      <Image
        src={poster}
        alt=""
        fill
        sizes="100vw"
        className="project-reel-video absolute inset-0 -z-20 h-full w-full object-cover"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      aria-label="RESE.Q MK2 durante una dimostrazione alla Maker Faire"
      className="project-reel-video absolute inset-0 -z-20 h-full w-full object-cover"
      src={videoUrl}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}