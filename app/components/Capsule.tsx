import type { CSSProperties, ReactNode } from 'react';

// The brand shape: a round badge joined to a pill by a pinched neck, drawn
// in one thin outline. The badge and pill are plain CSS boxes; the neck is
// a small SVG laid over the gap that paints the background across the two
// borders where they meet and draws the two concave curves in their place.
//
// Geometry is in a 72-unit-tall space (badge radius 36, 16-unit gap) and
// scales with --cap-h, so one path serves every size. Each curve starts and
// ends with a short arc that lies exactly on the badge and pill outlines, so
// the handoff to the CSS borders is seamless instead of two strokes
// running side by side.

const NECK_TOP = 'M1.10,10.90 A35.5,35.5 0 0 1 3.19,13.18 C7.1,17.9 13,26.5 20,26.5 C27,26.5 32.9,17.9 36.81,13.18 A35.5,35.5 0 0 1 38.90,10.90';
const NECK_BOTTOM = 'M1.10,61.10 A35.5,35.5 0 0 0 3.19,58.82 C7.1,54.1 13,45.5 20,45.5 C27,45.5 32.9,54.1 36.81,58.82 A35.5,35.5 0 0 0 38.90,61.10';
const NECK_FILL =
  'M0,10.90 L1.10,10.90 A35.5,35.5 0 0 1 3.19,13.18 C7.1,17.9 13,26.5 20,26.5 C27,26.5 32.9,17.9 36.81,13.18 A35.5,35.5 0 0 1 38.90,10.90 L40,10.90 L40,61.10 L38.90,61.10 A35.5,35.5 0 0 1 36.81,58.82 C32.9,54.1 27,45.5 20,45.5 C13,45.5 7.1,54.1 3.19,58.82 A35.5,35.5 0 0 1 1.10,61.10 L0,61.10 Z';

const RING_R = 35.3;
const RING_C = 2 * Math.PI * RING_R;

export default function Capsule({ badge, children, size = 'md', ring, tone, className = '', badgeLabel }: {
  badge: ReactNode;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  // 0–100: draws a progress arc around the badge in `tone`.
  ring?: number;
  // CSS color for the ring and badge text, e.g. 'var(--warn)'.
  tone?: string;
  className?: string;
  badgeLabel?: string;
}) {
  const style = tone ? ({ '--cap-tone': tone } as CSSProperties) : undefined;
  return <div className={`capsule capsule-${size} ${className}`} style={style}>
    <div className="capsule-badge" aria-label={badgeLabel}>
      {typeof ring === 'number' && <svg className="capsule-ring" viewBox="0 0 72 72" aria-hidden="true">
        <circle className="ring-track" cx="36" cy="36" r={RING_R} />
        <circle
          className="ring-arc"
          cx="36" cy="36" r={RING_R}
          strokeDasharray={`${(Math.max(0, Math.min(100, ring)) / 100) * RING_C} ${RING_C}`}
          transform="rotate(-90 36 36)"
        />
      </svg>}
      <span className="capsule-badge-text">{badge}</span>
    </div>
    <svg className="capsule-neck" viewBox="0 0 40 72" preserveAspectRatio="none" aria-hidden="true">
      <path className="capsule-neck-fill" d={NECK_FILL} />
      <path className="capsule-neck-line" d={NECK_TOP} />
      <path className="capsule-neck-line" d={NECK_BOTTOM} />
    </svg>
    <div className="capsule-pill">{children}</div>
  </div>;
}
