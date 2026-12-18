import spaceBackdrop from "./aron-visuals-GdP2aN8GS7k-unsplash.jpg";

export function SpaceBackgroundVideo() {
  return (
    <div className="space-bg" aria-hidden="true">
      <img className="space-bg-img" src={spaceBackdrop} alt="" decoding="async" />
      <div className="space-bg-scrim" />
    </div>
  );
}
