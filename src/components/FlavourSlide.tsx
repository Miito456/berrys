import { useLayoutEffect, useMemo, useRef } from 'react';
import { FLOOR_SHADOWS, type FlavourConfig } from '@/data/flavours';
import type { SlideDomHandles } from '@/hooks/useSlideTransition';
import {
  computeSpriteCrop,
  spriteBackgroundStyle,
  uCalc,
  type WordLayout,
} from '@/utils/layout';
import { FruitPiece } from '@/components/FruitPiece';

interface FlavourSlideProps {
  readonly index: number;
  readonly flavour: FlavourConfig;
  readonly wordLayout: WordLayout;
  readonly isActive: boolean;
  readonly isIncoming: boolean;
  readonly onRegister: (index: number, handles: SlideDomHandles | null) => void;
}

export function FlavourSlide({
  index,
  flavour,
  wordLayout,
  isActive,
  isIncoming,
  onRegister,
}: FlavourSlideProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const bottleRef = useRef<HTMLDivElement | null>(null);
  const fruitRef = useRef<HTMLDivElement | null>(null);
  const cornerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    onRegister(index, {
      section: sectionRef.current,
      layers: {
        word: wordRef.current,
        shadow: shadowRef.current,
        bottle: bottleRef.current,
        fruit: fruitRef.current,
        corner: cornerRef.current,
      },
    });
    return () => onRegister(index, null);
  }, [index, onRegister]);

  const bottleCrop = useMemo(
    () => computeSpriteCrop(flavour.items[0], flavour.bottle.w),
    [flavour.items, flavour.bottle.w],
  );

  const sharpPieces = useMemo(
    () => flavour.pieces.filter((p) => p.layer === 'fruit'),
    [flavour.pieces],
  );

  const cornerPieces = useMemo(
    () => flavour.pieces.filter((p) => p.layer === 'corner'),
    [flavour.pieces],
  );

  const slideClass = [
    'slide',
    isActive ? 'is-active' : '',
    isIncoming ? 'is-incoming' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      ref={sectionRef}
      className={slideClass}
      style={{ backgroundColor: flavour.bg }}
      aria-label={`${flavour.name} smoothie`}
      aria-hidden={!isActive && !isIncoming}
    >
      <div className="frame">
        <div ref={wordRef} className="layer layer-word">
          <div
            className="word"
            style={{
              fontSize: uCalc(wordLayout.fontSize),
              letterSpacing: `${wordLayout.letterSpacingEm}em`,
              top: uCalc(wordLayout.top),
            }}
          >
            {flavour.name}
          </div>
        </div>

        <div ref={shadowRef} className="layer layer-shadow">
          {FLOOR_SHADOWS.map((sh) => (
            <div
              key={sh.id}
              className="floor-shadow"
              style={{
                left: uCalc(sh.cx - sh.w / 2),
                top: uCalc(sh.cy - sh.h / 2),
                width: uCalc(sh.w),
                height: uCalc(sh.h),
              }}
            />
          ))}
        </div>

        <div ref={bottleRef} className="layer layer-bottle">
          <div
            className="bottle"
            style={{
              left: uCalc(flavour.bottle.x),
              top: uCalc(flavour.bottle.y),
              width: uCalc(bottleCrop.width),
              height: uCalc(bottleCrop.height),
              ...spriteBackgroundStyle(flavour.sheet, flavour.items[0], flavour.bottle.w),
            }}
          />
        </div>

        <div ref={fruitRef} className="layer layer-fruit">
          {sharpPieces.map((piece) => (
            <FruitPiece
              key={piece.id}
              piece={piece}
              sheet={flavour.sheet}
              box={flavour.items[piece.itemIndex]}
            />
          ))}
        </div>

        <div ref={cornerRef} className="layer layer-corner">
          {cornerPieces.map((piece) => (
            <FruitPiece
              key={piece.id}
              piece={piece}
              sheet={flavour.sheet}
              box={flavour.items[piece.itemIndex]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
