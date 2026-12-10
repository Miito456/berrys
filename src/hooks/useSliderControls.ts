import { useCallback, useEffect, useRef } from 'react';
import {
  AUTOPLAY_INTERVAL_MS,
  detectSwipeDirection,
  INTERACTION_PAUSE_MS,
} from '@/utils/transition';

interface UseSliderControlsOptions {
  readonly stageRef: React.RefObject<HTMLElement | null>;
  readonly isTransitioningRef: React.MutableRefObject<boolean>;
  readonly onNext: () => void;
  readonly onPrev: () => void;
}

export function useSliderControls({
  stageRef,
  isTransitioningRef,
  onNext,
  onPrev,
}: UseSliderControlsOptions) {
  const lastInteractionRef = useRef(0);
  const onNextRef = useRef(onNext);
  const onPrevRef = useRef(onPrev);
  onNextRef.current = onNext;
  onPrevRef.current = onPrev;

  const recordInteraction = useCallback(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.hidden || isTransitioningRef.current) return;
      if (Date.now() - lastInteractionRef.current < INTERACTION_PAUSE_MS) return;
      onNextRef.current();
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [isTransitioningRef]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        recordInteraction();
        onNextRef.current();
      } else if (e.key === 'ArrowLeft') {
        recordInteraction();
        onPrevRef.current();
      }
    };

    let tracking = false;
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      tracking = true;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!tracking || e.pointerId !== pointerId) return;
      tracking = false;
      pointerId = null;

      const dir = detectSwipeDirection(e.clientX - startX, e.clientY - startY);
      if (dir === 1) {
        recordInteraction();
        onNextRef.current();
      } else if (dir === -1) {
        recordInteraction();
        onPrevRef.current();
      }
    };

    const onPointerCancel = (e: PointerEvent) => {
      if (e.pointerId === pointerId) {
        tracking = false;
        pointerId = null;
      }
    };

    const stage = stageRef.current;
    window.addEventListener('keydown', onKeyDown);
    stage?.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      stage?.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
    };
  }, [recordInteraction, stageRef]);

  return { recordInteraction };
}
