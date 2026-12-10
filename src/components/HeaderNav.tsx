import { useLayoutEffect, useRef, type MouseEvent, type RefObject } from 'react';
import type { FlavourConfig } from '@/data/flavours';

interface HeaderNavProps {
  readonly flavours: readonly FlavourConfig[];
  readonly activeTabIndex: number;
  readonly layoutVersion: number;
  readonly logoRef: RefObject<HTMLAnchorElement | null>;
  readonly tabsRef: RefObject<HTMLElement | null>;
  readonly accountRef: RefObject<HTMLDivElement | null>;
  readonly onSelectFlavour: (index: number) => void;
  readonly onLinkInteract: () => void;
}

export function HeaderNav({
  flavours,
  activeTabIndex,
  layoutVersion,
  logoRef,
  tabsRef,
  accountRef,
  onSelectFlavour,
  onLinkInteract,
}: HeaderNavProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const underlineRef = useRef<HTMLSpanElement | null>(null);
  const prevTabRef = useRef(activeTabIndex);

  useLayoutEffect(() => {
    const btn = buttonRefs.current[activeTabIndex];
    const underline = underlineRef.current;
    if (!btn || !underline) return;

    const animate = prevTabRef.current !== activeTabIndex;
    prevTabRef.current = activeTabIndex;

    underline.classList.toggle('is-animated', animate);
    if (!animate) void underline.offsetWidth;

    underline.style.width = `${btn.offsetWidth}px`;
    underline.style.transform = `translateX(${btn.offsetLeft}px)`;
  }, [activeTabIndex, layoutVersion]);

  const handleDummyClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onLinkInteract();
  };

  return (
    <header className="nav">
      <a ref={logoRef} className="logo ui-reveal" href="#" onClick={handleDummyClick}>
        Blendy
      </a>

      <nav ref={tabsRef} className="tabs ui-reveal" aria-label="Flavours">
        {flavours.map((flavour, idx) => (
          <button
            key={flavour.id}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            className="tab"
            aria-current={idx === activeTabIndex ? 'true' : undefined}
            onClick={() => onSelectFlavour(idx)}
          >
            {flavour.name}
          </button>
        ))}
        <span ref={underlineRef} className="tab-underline" aria-hidden="true" />
      </nav>

      <div ref={accountRef} className="account ui-reveal">
        <a href="#" onClick={handleDummyClick}>
          Cart
        </a>
        <span className="sep" aria-hidden="true">
          |
        </span>
        <a href="#" onClick={handleDummyClick}>
          Register
        </a>
      </div>
    </header>
  );
}
