import { describe, expect, it } from 'vitest';
import {
  computeTransitionFrame,
  COVER_TABLE,
  detectSwipeDirection,
  evaluateCoverage,
} from '@/utils/transition';

describe('transition utilities', () => {
  it('reproduces all 16 measured coverage keyframes', () => {
    for (const [t, c] of COVER_TABLE) {
      expect(evaluateCoverage(t)).toBeCloseTo(c, 6);
    }
  });

  it('computes forward wipe clip-path, outgoing drift, and incoming parallax', () => {
    const start = computeTransitionFrame(0, 1, 1440);
    expect(start.clipPath).toBe('inset(0 0.0000% 0 0)');
    expect(start.incomingOffsetsPx.corner).toBeCloseTo(0.75 * 1440, 4);
    expect(start.done).toBe(false);

    const end = computeTransitionFrame(970, 1, 1440);
    expect(end.clipPath).toBe('inset(0 100.0000% 0 0)');
    expect(end.incomingOffsetsPx.word).toBe(0);
    expect(end.done).toBe(true);
  });

  it('detects horizontal swipes over 45px only', () => {
    expect(detectSwipeDirection(-60, 10)).toBe(1);
    expect(detectSwipeDirection(60, -15)).toBe(-1);
    expect(detectSwipeDirection(45, 0)).toBeNull();
    expect(detectSwipeDirection(-50, 90)).toBeNull();
  });
});
