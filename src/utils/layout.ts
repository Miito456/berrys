import type { CSSProperties } from 'react';
import type { SpriteBox } from '@/data/flavours';

export const DESIGN_WIDTH = 1440;
export const DESIGN_HEIGHT = 900;
export const SHEET_SIZE = 2048;

export interface FrameMetrics {
  readonly isMobile: boolean;
  readonly u: number;
  readonly fy: number;
  readonly frameWidthPx: number;
  readonly mobileVisibleWidth: number;
}

export interface WordLayout {
  readonly fontSize: number;
  readonly letterSpacingEm: number;
  readonly top: number;
}

export interface SpriteCrop {
  readonly width: number;
  readonly height: number;
  readonly bgSize: number;
  readonly bgPosX: number;
  readonly bgPosY: number;
}

export const uCalc = (designPx: number) => `calc(${designPx} * var(--u))`;

export function isMobileViewport(width: number, height: number): boolean {
  return width <= 820 || height > width;
}

export function computeFrameMetrics(width: number, height: number): FrameMetrics {
  const isMobile = isMobileViewport(width, height);
  const u = isMobile
    ? Math.max(0.1, Math.min(width / 640, (height - 200) / 620))
    : Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);

  return {
    isMobile,
    u,
    fy: isMobile ? 8 : 0,
    frameWidthPx: DESIGN_WIDTH * u,
    mobileVisibleWidth: Math.min(DESIGN_WIDTH, width / u) * 0.92,
  };
}

let cachedMeasureCtx: CanvasRenderingContext2D | null = null;

export function measureWordInkWidth100(text: string): number {
  if (!cachedMeasureCtx && typeof document !== 'undefined') {
    cachedMeasureCtx = document.createElement('canvas').getContext('2d');
  }
  if (!cachedMeasureCtx) {
    return text.length * 60;
  }

  cachedMeasureCtx.font = '700 100px "Poppins", system-ui, sans-serif';
  if ('letterSpacing' in cachedMeasureCtx) {
    (cachedMeasureCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
  }
  const m = cachedMeasureCtx.measureText(text);
  return (m.actualBoundingBoxLeft ?? 0) + (m.actualBoundingBoxRight ?? m.width);
}

export function computeWordLayout(
  rawInk100: number,
  charCount: number,
  frame: FrameMetrics,
): WordLayout {
  const gaps = Math.max(0, charCount - 1);
  const inkDefault100 = rawInk100 + gaps * 0.5;
  const isLong = inkDefault100 * 4.45 > 1330;

  const letterSpacingEm = isLong ? -0.035 : 0.005;
  const ink100 = rawInk100 + gaps * (letterSpacingEm * 100);

  let fontSize: number;
  if (frame.isMobile) {
    fontSize = Math.min(445, frame.mobileVisibleWidth / (ink100 / 100));
  } else {
    fontSize = isLong ? Math.min(445, 1400 / (ink100 / 100)) : 445;
  }

  const baseline = 403.5 + (0.698 * fontSize) / 2;
  const top = baseline - 0.85 * fontSize;

  return { fontSize, letterSpacingEm, top };
}

export function computeSpriteCrop(box: SpriteBox, targetWidth: number): SpriteCrop {
  const [bx, by, bw, bh] = box;
  const s = targetWidth / bw;

  return {
    width: targetWidth,
    height: bh * s,
    bgSize: SHEET_SIZE * s,
    bgPosX: -bx * s,
    bgPosY: -by * s,
  };
}

export function spriteBackgroundStyle(
  sheet: string,
  box: SpriteBox,
  targetWidth: number,
): CSSProperties {
  const crop = computeSpriteCrop(box, targetWidth);
  return {
    backgroundImage: `url("${sheet}")`,
    backgroundSize: `${uCalc(crop.bgSize)} ${uCalc(crop.bgSize)}`,
    backgroundPosition: `${uCalc(crop.bgPosX)} ${uCalc(crop.bgPosY)}`,
  };
}
