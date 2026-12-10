import { useCallback, useEffect, useRef } from 'react';
import { FLAVOURS } from '@/data/flavours';
import { useOpeningSequence, type OpeningUiTargets } from '@/hooks/useOpeningSequence';
import { useSliderControls } from '@/hooks/useSliderControls';
import { useSlideTransition } from '@/hooks/useSlideTransition';
import { useViewportLayout } from '@/hooks/useViewportLayout';
import { BottomControls } from '@/components/BottomControls';
import { FlavourSlide } from '@/components/FlavourSlide';
import { HeaderNav } from '@/components/HeaderNav';

export function App() {
  const stageRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const tabsRef = useRef<HTMLElement | null>(null);
  const accountRef = useRef<HTMLDivElement | null>(null);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const shopRef = useRef<HTMLAnchorElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const cancelOpeningLayersRef = useRef<() => void>(() => {});

  useEffect(() => {
    for (const flavour of FLAVOURS) {
      const img = new Image();
      img.decoding = 'async';
      img.src = flavour.sheet;
    }
  }, []);

  const { layout, layoutVersion, recompute } = useViewportLayout(FLAVOURS);

  const handleBeforeTransition = useCallback(() => {
    cancelOpeningLayersRef.current();
  }, []);

  const {
    activeIndex,
    incomingIndex,
    selectedTabIndex,
    activeIndexRef,
    isTransitioningRef,
    registerSlide,
    getSlide,
    transitionTo,
  } = useSlideTransition(FLAVOURS, layout.frame.frameWidthPx, handleBeforeTransition);

  const getFirstSlide = useCallback(() => getSlide(0), [getSlide]);

  const getUiTargets = useCallback(
    (): OpeningUiTargets => ({
      logo: logoRef.current,
      tabs: tabsRef.current,
      account: accountRef.current,
      prev: prevRef.current,
      shop: shopRef.current,
      next: nextRef.current,
    }),
    [],
  );

  const { cancelOpeningLayers } = useOpeningSequence({
    frameWidthPx: layout.frame.frameWidthPx,
    getFirstSlide,
    getUiTargets,
    isTransitioningRef,
    onReadyRelayout: recompute,
  });

  cancelOpeningLayersRef.current = cancelOpeningLayers;

  const goNext = useCallback(() => {
    transitionTo((activeIndexRef.current + 1) % FLAVOURS.length, 1);
  }, [activeIndexRef, transitionTo]);

  const goPrev = useCallback(() => {
    transitionTo((activeIndexRef.current - 1 + FLAVOURS.length) % FLAVOURS.length, -1);
  }, [activeIndexRef, transitionTo]);

  const { recordInteraction } = useSliderControls({
    stageRef,
    isTransitioningRef,
    onNext: goNext,
    onPrev: goPrev,
  });

  const handleSelectFlavour = useCallback(
    (targetIndex: number) => {
      recordInteraction();
      const current = activeIndexRef.current;
      if (targetIndex === current) return;
      transitionTo(targetIndex, targetIndex > current ? 1 : -1);
    },
    [activeIndexRef, recordInteraction, transitionTo],
  );

  const handlePrevClick = useCallback(() => {
    recordInteraction();
    goPrev();
  }, [goPrev, recordInteraction]);

  const handleNextClick = useCallback(() => {
    recordInteraction();
    goNext();
  }, [goNext, recordInteraction]);

  return (
    <>
      <main
        ref={stageRef}
        className="stage"
        aria-roledescription="carousel"
        aria-label="Blendy smoothie flavours"
      >
        {FLAVOURS.map((flavour, index) => (
          <FlavourSlide
            key={flavour.id}
            index={index}
            flavour={flavour}
            wordLayout={layout.wordLayouts[flavour.id]}
            isActive={index === activeIndex}
            isIncoming={index === incomingIndex}
            onRegister={registerSlide}
          />
        ))}
      </main>

      <div className="ui">
        <HeaderNav
          flavours={FLAVOURS}
          activeTabIndex={selectedTabIndex}
          layoutVersion={layoutVersion}
          logoRef={logoRef}
          tabsRef={tabsRef}
          accountRef={accountRef}
          onSelectFlavour={handleSelectFlavour}
          onLinkInteract={recordInteraction}
        />

        <BottomControls
          prevRef={prevRef}
          shopRef={shopRef}
          nextRef={nextRef}
          onPrev={handlePrevClick}
          onNext={handleNextClick}
          onShopInteract={recordInteraction}
        />
      </div>
    </>
  );
}
