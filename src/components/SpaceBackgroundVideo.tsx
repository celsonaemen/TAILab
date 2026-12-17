import { useEffect, useRef } from "react";
import spacePoster from "./aron-visuals-GdP2aN8GS7k-unsplash.jpg";
import spaceVideo from "./vecteezy_panoramic-view-of-a-deep-space-nebula-with-glowing-stars-and_90023729.mp4";

export function SpaceBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    el.playbackRate = 0.45;
    void el.play().catch(() => {});
  }, []);

  return (
    <div className="space-bg" aria-hidden="true">
      <video
        ref={videoRef}
        className="space-bg-video"
        src={spaceVideo}
        poster={spacePoster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
      <div className="space-bg-scrim" />
    </div>
  );
}
