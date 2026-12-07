import { cn } from "../../utils/cn";

/**
 * The brand's "dial" motif: eight wedges around a common centre.
 *
 * It replaces the old single spinning quarter-disc on the capability cards —
 * that animation was the thing that looked wrong, because a pie shape rotating
 * around its own bounding-box centre sweeps through the card and the arc edge
 * shimmers. A dial rotates about its true centre, each wedge resolves by a tiny
 * amount at a time, and the whole figure stays inside its own square.
 *
 * `progress` (0–1) controls how many wedges are "lit". Hover/focus is handled in
 * CSS so it works with reduced motion too (no transform, only opacity).
 */
export function Dial({
  progress = 1,
  className,
  wedges = 8,
  wedgeTone,
  size,
}: {
  progress?: number;
  className?: string;
  wedges?: number;
  /** Fill for the lit wedges; defaults to currentColor. */
  wedgeTone?: string;
  size?: number;
}) {
  const R = 50;
  const r = 17;
  const step = (Math.PI * 2) / wedges;
  const gap = 0.055;
  const lit = Math.round(progress * wedges);

  const pts = (a: number, rad: number) => [50 + Math.cos(a) * rad, 50 + Math.sin(a) * rad];

  return (
    <svg
      viewBox="0 0 100 100"
      width={size ?? "100%"}
      height={size ?? "100%"}
      className={cn("dial h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: wedges }).map((_, i) => {
        const a0 = i * step - Math.PI / 2 + gap;
        const a1 = (i + 1) * step - Math.PI / 2 - gap;
        const [x0, y0] = pts(a0, R);
        const [x1, y1] = pts(a1, R);
        const [x2, y2] = pts(a1, r);
        const [x3, y3] = pts(a0, r);
        const on = i < lit;
        return (
          <path
            key={i}
            className="dial-wedge"
            d={`M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 0 0 ${x3} ${y3} Z`}
            fill={on ? (wedgeTone ?? "currentColor") : "currentColor"}
            opacity={on ? 1 : 0.2}
          />
        );
      })}
    </svg>
  );
}

/** A small asterisk/starburst used as a text separator in the wordmark rows. */
export function Asterisk({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x="11" y="1" width="2" height="22" rx="1" fill="currentColor" transform={`rotate(${i * 22.5} 12 12)`} />
      ))}
    </svg>
  );
}
