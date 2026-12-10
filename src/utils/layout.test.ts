import { describe, expect, it } from 'vitest';
import {
  computeFrameMetrics,
  computeSpriteCrop,
  computeWordLayout,
  isMobileViewport,
} from '@/utils/layout';

describe('layout utilities', () => {
  it('detects mobile vs desktop including short landscape phones (844x390)', () => {
    expect(isMobileViewport(1440, 900)).toBe(false);
    expect(isMobileViewport(844, 390)).toBe(false);
    expect(isMobileViewport(390, 844)).toBe(true);
    expect(isMobileViewport(360, 640)).toBe(true);
  });

  it('computes exact desktop word sizes and cap-line vertical alignment', () => {
    const desktop = computeFrameMetrics(1440, 900);

    const berry = computeWordLayout(275, 'Berry'.length, desktop);
    expect(berry.fontSize).toBe(445);
    expect(berry.letterSpacingEm).toBe(0.005);
    expect(Math.round(berry.top)).toBe(181);

    const banana = computeWordLayout(393.8, 'Banana'.length, desktop);
    expect(banana.letterSpacingEm).toBe(-0.035);
    expect(Math.round(banana.fontSize)).toBe(372);
    expect(Math.round(banana.top)).toBe(217);

    const strawberry = computeWordLayout(576.2, 'Strawberry'.length, desktop);
    expect(strawberry.letterSpacingEm).toBe(-0.035);
    expect(Math.round(strawberry.fontSize)).toBe(257);
    expect(Math.round(strawberry.top)).toBe(275);
  });

  it('computes exact CSS sprite crop geometry from sheet coordinates', () => {
    const crop = computeSpriteCrop([233, 60, 598, 917], 372);
    const s = 372 / 598;
    expect(crop.width).toBe(372);
    expect(crop.height).toBeCloseTo(917 * s, 6);
    expect(crop.bgSize).toBeCloseTo(2048 * s, 6);
    expect(crop.bgPosX).toBeCloseTo(-233 * s, 6);
    expect(crop.bgPosY).toBeCloseTo(-60 * s, 6);
  });
});
