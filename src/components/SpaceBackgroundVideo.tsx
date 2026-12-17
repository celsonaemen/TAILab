import spaceVideo from "./vecteezy_panoramic-view-of-a-deep-space-nebula-with-glowing-stars-and_90023729.mp4";

export function SpaceBackgroundVideo() {
  return (
    <div className="space-bg" aria-hidden="true">
      <video
        className="space-bg-video"
        src={spaceVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <div className="space-bg-scrim" />
    </div>
  );
}
