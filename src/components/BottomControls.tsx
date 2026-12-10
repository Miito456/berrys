import type { MouseEvent, RefObject } from 'react';

interface BottomControlsProps {
  readonly prevRef: RefObject<HTMLButtonElement | null>;
  readonly shopRef: RefObject<HTMLAnchorElement | null>;
  readonly nextRef: RefObject<HTMLButtonElement | null>;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly onShopInteract: () => void;
}

export function BottomControls({
  prevRef,
  shopRef,
  nextRef,
  onPrev,
  onNext,
  onShopInteract,
}: BottomControlsProps) {
  const handleShopClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onShopInteract();
  };

  return (
    <>
      <button
        ref={prevRef}
        className="arrow arrow-prev ui-reveal"
        type="button"
        aria-label="Previous flavour"
        onClick={onPrev}
      >
        <svg viewBox="0 0 28 28" aria-hidden="true">
          <path d="M24 14H4 M12 6l-8 8 8 8" />
        </svg>
      </button>

      <a ref={shopRef} className="shop-now ui-reveal" href="#" onClick={handleShopClick}>
        SHOP NOW
      </a>

      <button
        ref={nextRef}
        className="arrow arrow-next ui-reveal"
        type="button"
        aria-label="Next flavour"
        onClick={onNext}
      >
        <svg viewBox="0 0 28 28" aria-hidden="true">
          <path d="M4 14h20 M16 6l8 8-8 8" />
        </svg>
      </button>
    </>
  );
}
