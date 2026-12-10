import { useCallback, useEffect, useRef, useState } from 'react';
import { LAYER_NAMES, type FlavourConfig, type LayerName } from '@/data/flavours';
import { computeTransitionFrame, type SlideDirection } from '@/utils/transition';

export interface SlideDomHandles {
  section: HTMLElement | null;
  layers: Record<LayerName, HTMLElement | null>;
}

export function useSlideTransition(
  flavours: readonly FlavourConfig[],
  frameWidthPx: number,
  onBeforeTransition?: () => void,
) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);

  const activeIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const frameWidthRef = useRef(frameWidthPx);
  const rafIdRef = useRef<number | null>(null);
  const handlesRef = useRef<Map<number, SlideDomHandles>>(new Map());

  frameWidthRef.current = frameWidthPx;

  const registerSlide = useCallback((index: number, handles: SlideDomHandles | null) => {
    if (handles) {
      handlesRef.current.set(index, handles);
    } else {
      handlesRef.current.delete(index);
    }
  }, []);

  const getSlide = useCallback((index: number) => handlesRef.current.get(index), []);

  const clearSlideStyles = useCallback((handles: SlideDomHandles | undefined) => {
    if (!handles) return;
    if (handles.section) handles.section.style.clipPath = '';
    for (const layer of LAYER_NAMES) {
      const el = handles.layers[layer];
      if (el) el.style.transform = '';
    }
  }, []);

  const transitionTo = useCallback(
    (targetIndex: number, direction: SlideDirection) => {
      const fromIndex = activeIndexRef.current;
      if (isTransitioningRef.current || targetIndex === fromIndex) return;

      const from = handlesRef.current.get(fromIndex);
      const to = handlesRef.current.get(targetIndex);
      if (!from?.section || !to?.section) return;

      onBeforeTransition?.();
      isTransitioningRef.current = true;
      setSelectedTabIndex(targetIndex);
      setIncomingIndex(targetIndex);

      to.section.classList.remove('is-active');
      to.section.classList.add('is-incoming');
      to.section.setAttribute('aria-hidden', 'false');

      const startTime = performance.now();

      const tick = (now: number) => {
        const frame = computeTransitionFrame(now - startTime, direction, frameWidthRef.current);

        if (from.section) from.section.style.clipPath = frame.clipPath;
        for (const layer of LAYER_NAMES) {
          const fromLayer = from.layers[layer];
          if (fromLayer) fromLayer.style.transform = `translate3d(${frame.outgoingDriftPx}px, 0, 0)`;
          const toLayer = to.layers[layer];
          if (toLayer) toLayer.style.transform = `translate3d(${frame.incomingOffsetsPx[layer]}px, 0, 0)`;
        }

        if (!frame.done) {
          rafIdRef.current = requestAnimationFrame(tick);
          return;
        }

        rafIdRef.current = null;
        to.section?.classList.remove('is-incoming');
        to.section?.classList.add('is-active');
        clearSlideStyles(to);

        from.section?.classList.remove('is-active', 'is-incoming');
        from.section?.setAttribute('aria-hidden', 'true');
        clearSlideStyles(from);

        activeIndexRef.current = targetIndex;
        document.body.style.backgroundColor = flavours[targetIndex].bg;
        isTransitioningRef.current = false;
        setActiveIndex(targetIndex);
        setIncomingIndex(null);
      };

      tick(startTime);
    },
    [clearSlideStyles, flavours, onBeforeTransition],
  );

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  return {
    activeIndex,
    incomingIndex,
    selectedTabIndex,
    activeIndexRef,
    isTransitioningRef,
    registerSlide,
    getSlide,
    transitionTo,
  };
}
