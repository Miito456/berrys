import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import type { FlavourConfig } from '@/data/flavours';
import {
  computeFrameMetrics,
  computeWordLayout,
  measureWordInkWidth100,
  type FrameMetrics,
  type WordLayout,
} from '@/utils/layout';

export interface ViewportLayout {
  readonly frame: FrameMetrics;
  readonly wordLayouts: Readonly<Record<string, WordLayout>>;
}

function syncRootCssVars(frame: FrameMetrics) {
  const root = document.documentElement;
  root.classList.toggle('mobile', frame.isMobile);
  root.style.setProperty('--u', `${frame.u}px`);
  root.style.setProperty('--fy', `${frame.fy}px`);
}

function buildLayout(flavours: readonly FlavourConfig[]): ViewportLayout {
  const frame = computeFrameMetrics(window.innerWidth, window.innerHeight);
  syncRootCssVars(frame);
  const wordLayouts: Record<string, WordLayout> = {};
  for (const flavour of flavours) {
    wordLayouts[flavour.id] = computeWordLayout(
      measureWordInkWidth100(flavour.name),
      flavour.name.length,
      frame,
    );
  }
  return { frame, wordLayouts };
}

export function useViewportLayout(flavours: readonly FlavourConfig[]) {
  const [state, setState] = useState(() => ({
    layout: buildLayout(flavours),
    version: 0,
  }));

  const recompute = useCallback(() => {
    setState((prev) => ({
      layout: buildLayout(flavours),
      version: prev.version + 1,
    }));
  }, [flavours]);

  useLayoutEffect(() => {
    syncRootCssVars(state.layout.frame);
  }, [state.layout.frame]);

  useEffect(() => {
    window.addEventListener('resize', recompute);
    let mounted = true;
    document.fonts?.ready.then(() => {
      if (mounted) recompute();
    });
    return () => {
      mounted = false;
      window.removeEventListener('resize', recompute);
    };
  }, [recompute]);

  return {
    layout: state.layout,
    layoutVersion: state.version,
    recompute,
  };
}
