import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { LAYER_NAMES } from '@/data/flavours';
import { PARALLAX_FACTORS } from '@/utils/transition';
import type { SlideDomHandles } from '@/hooks/useSlideTransition';

export interface OpeningUiTargets {
  readonly logo: HTMLElement | null;
  readonly tabs: HTMLElement | null;
  readonly account: HTMLElement | null;
  readonly prev: HTMLElement | null;
  readonly shop: HTMLElement | null;
  readonly next: HTMLElement | null;
}

const EASING = 'cubic-bezier(0.22, 0.8, 0.3, 1)';
const UI_DELAYS: readonly (readonly [keyof OpeningUiTargets, number])[] = [
  ['logo', 250],
  ['tabs', 330],
  ['account', 410],
  ['prev', 490],
  ['shop', 570],
  ['next', 650],
];

interface UseOpeningSequenceOptions {
  readonly frameWidthPx: number;
  readonly getFirstSlide: () => SlideDomHandles | undefined;
  readonly getUiTargets: () => OpeningUiTargets;
  readonly isTransitioningRef: React.MutableRefObject<boolean>;
  readonly onReadyRelayout: () => void;
}

export function useOpeningSequence({
  frameWidthPx,
  getFirstSlide,
  getUiTargets,
  isTransitioningRef,
  onReadyRelayout,
}: UseOpeningSequenceOptions) {
  const layerAnimsRef = useRef<Animation[]>([]);
  const uiAnimsRef = useRef<Animation[]>([]);
  const startedRef = useRef(false);
  const doneRef = useRef(false);
  const frameWidthRef = useRef(frameWidthPx);
  frameWidthRef.current = frameWidthPx;

  const cancelAnims = (listRef: React.MutableRefObject<Animation[]>) => {
    for (const anim of listRef.current) {
      try {
        anim.cancel();
      } catch {
      }
    }
    listRef.current = [];
  };

  const cancelOpeningLayers = useCallback(() => cancelAnims(layerAnimsRef), []);

  const finishIntro = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    document.documentElement.classList.remove('intro-pending');
    cancelAnims(layerAnimsRef);
    cancelAnims(uiAnimsRef);

    const targets = getUiTargets();
    for (const [key] of UI_DELAYS) {
      const el = targets[key];
      if (el) {
        el.style.opacity = '';
        el.style.translate = '';
      }
    }

    if (!isTransitioningRef.current) {
      const slide = getFirstSlide();
      if (slide) {
        for (const layer of LAYER_NAMES) {
          const el = slide.layers[layer];
          if (el) el.style.transform = '';
        }
      }
    }
  }, [getFirstSlide, getUiTargets, isTransitioningRef]);

  useLayoutEffect(() => {
    if (startedRef.current || doneRef.current) return;
    const slide = getFirstSlide();
    if (!slide) return;
    for (const layer of LAYER_NAMES) {
      const el = slide.layers[layer];
      if (el) {
        el.style.transform = `translate3d(${PARALLAX_FACTORS[layer] * frameWidthRef.current}px, 0, 0)`;
      }
    }
  }, [getFirstSlide]);

  useEffect(() => {
    let active = true;
    let cleanupTimer: number | null = null;
    const failsafeTimer = window.setTimeout(finishIntro, 3000);

    const start = () => {
      if (!active || startedRef.current || doneRef.current) return;
      startedRef.current = true;
      onReadyRelayout();

      const slide = getFirstSlide();
      if (slide) {
        for (const layer of LAYER_NAMES) {
          const el = slide.layers[layer];
          if (!el) continue;
          const startX = PARALLAX_FACTORS[layer] * frameWidthRef.current;
          el.style.transform = '';
          const anim = el.animate(
            [
              { transform: `translate3d(${startX}px, 0, 0)` },
              { transform: 'translate3d(0px, 0, 0)' },
            ],
            { duration: 900, easing: EASING, fill: 'both' },
          );
          anim.onfinish = () => {
            if (!isTransitioningRef.current) el.style.transform = '';
            anim.cancel();
          };
          layerAnimsRef.current.push(anim);
        }
      }

      const targets = getUiTargets();
      for (const [key, delay] of UI_DELAYS) {
        const el = targets[key];
        if (!el) continue;
        const anim = el.animate(
          [
            { opacity: 0, translate: '0 14px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 1000, delay, easing: EASING, fill: 'both' },
        );
        anim.onfinish = () => {
          el.style.opacity = '1';
          el.style.translate = '0 0';
          anim.cancel();
        };
        uiAnimsRef.current.push(anim);
      }

      document.documentElement.classList.remove('intro-pending');
      cleanupTimer = window.setTimeout(finishIntro, 1750);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }

    return () => {
      active = false;
      window.clearTimeout(failsafeTimer);
      if (cleanupTimer !== null) window.clearTimeout(cleanupTimer);
      cancelAnims(layerAnimsRef);
      cancelAnims(uiAnimsRef);
      startedRef.current = false;
    };
  }, [finishIntro, getFirstSlide, getUiTargets, isTransitioningRef, onReadyRelayout]);

  return { cancelOpeningLayers };
}
