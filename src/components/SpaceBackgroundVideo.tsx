import { useEffect, useRef } from "react";
import spaceVideo from "./space-nebula-slow-60fps.mp4";

export function SpaceBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    el.playbackRate = 1;
    void el.play().catch(() => {});
  }, []);

  return (
    <div className="space-bg" aria-hidden="true">
      <video
        ref={videoRef}
        className="space-bg-video"
        src={spaceVideo}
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
