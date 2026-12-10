import { LAYER_NAMES, type LayerName } from '@/data/flavours';

export type SlideDirection = 1 | -1;

export const WIPE_DURATION_MS = 970;
export const AUTOPLAY_INTERVAL_MS = 2600;
export const INTERACTION_PAUSE_MS = 6000;
export const SWIPE_THRESHOLD_PX = 45;

export const PARALLAX_FACTORS: Readonly<Record<LayerName, number>> = {
  word: 0.40,
  shadow: 0.30,
  bottle: 0.15,
  fruit: 0.55,
  corner: 0.75,
} as const;

export const COVER_TABLE: readonly (readonly [t: number, c: number])[] = [
  [0, 0],
  [0.031, 0.006],
  [0.134, 0.012],
  [0.206, 0.023],
  [0.278, 0.047],
  [0.34, 0.07],
  [0.412, 0.105],
  [0.485, 0.158],
  [0.546, 0.246],
  [0.583, 0.55],
  [0.62, 0.825],
  [0.69, 0.9],
  [0.79, 0.94],
  [0.85, 0.956],
  [0.93, 0.975],
  [1, 1],
] as const;

export function evaluateCoverage(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;

  for (let i = 0; i < COVER_TABLE.length - 1; i++) {
    const [t0, c0] = COVER_TABLE[i];
    const [t1, c1] = COVER_TABLE[i + 1];
    if (t >= t0 && t <= t1) {
      const k = (t - t0) / (t1 - t0);
      const s = k * k * (3 - 2 * k);
      return c0 + (c1 - c0) * s;
    }
  }
  return 1;
}

export function easeOutQuad(x: number): number {
  const clamped = Math.max(0, Math.min(1, x));
  return 1 - (1 - clamped) * (1 - clamped);
}

export interface TransitionFrame {
  readonly clipPath: string;
  readonly outgoingDriftPx: number;
  readonly incomingOffsetsPx: Readonly<Record<LayerName, number>>;
  readonly done: boolean;
}

export function computeTransitionFrame(
  elapsedMs: number,
  direction: SlideDirection,
  frameWidthPx: number,
): TransitionFrame {
  const t = Math.max(0, elapsedMs / WIPE_DURATION_MS);
  const c = evaluateCoverage(Math.min(1, t));
  const k = easeOutQuad((t - 0.5) / 0.42);

  const pct = (c * 100).toFixed(4);
  const clipPath = direction > 0 ? `inset(0 ${pct}% 0 0)` : `inset(0 0 0 ${pct}%)`;
  const outgoingDriftPx = -direction * c * 0.14 * frameWidthPx;

  const incomingOffsetsPx = {} as Record<LayerName, number>;
  for (const layer of LAYER_NAMES) {
    incomingOffsetsPx[layer] = direction * (1 - k) * PARALLAX_FACTORS[layer] * frameWidthPx;
  }

  return {
    clipPath,
    outgoingDriftPx,
    incomingOffsetsPx,
    done: t >= 1 && k >= 1,
  };
}

export function detectSwipeDirection(dx: number, dy: number): SlideDirection | null {
  if (Math.abs(dx) <= SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) {
    return null;
  }
  return dx < 0 ? 1 : -1;
}
