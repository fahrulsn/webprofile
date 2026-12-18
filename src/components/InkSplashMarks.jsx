/* eslint-disable react/prop-types */

/**
 * Dry-brush ink swoosh with bristle tails and organic ink droplets,
 * modeled after the stark sumi-e splash strokes in the user's reference artwork.
 */
export const DryBrushStroke = ({
  color = "currentColor",
  accent = "var(--cinnabar)",
  width = "100%",
  height = 24,
  flip = false,
  className,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 640 36"
    fill="none"
    aria-hidden="true"
    className={className}
    style={flip ? { transform: "scaleX(-1)" } : undefined}
    preserveAspectRatio="none"
  >
    {/* Main dry-brush body */}
    <path
      d="M8 21C86 11 218 8 368 14C468 18 548 16 616 11C596 16 572 20 538 22C424 26 244 20 82 26C48 27 24 25 8 21Z"
      fill={color}
      fillOpacity="0.72"
    />
    {/* Bristle streaks at tail */}
    <path
      d="M524 14C564 13 598 9 634 6M544 19C578 18 608 16 632 14M518 23C558 24 590 24 622 22M12 18C44 14 78 12 114 11"
      stroke={color}
      strokeOpacity="0.55"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Ink splatter droplets */}
    <circle cx="596" cy="27" r="2.2" fill={accent} fillOpacity="0.85" />
    <circle cx="614" cy="29" r="1.4" fill={color} fillOpacity="0.75" />
    <circle cx="572" cy="8" r="1.6" fill={color} fillOpacity="0.65" />
    <circle cx="48" cy="10" r="1.5" fill={accent} fillOpacity="0.78" />
    <circle cx="28" cy="29" r="1.8" fill={color} fillOpacity="0.6" />
  </svg>
);
