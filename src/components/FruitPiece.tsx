import { useMemo, type CSSProperties } from 'react';
import type { FruitPieceConfig, SpriteBox } from '@/data/flavours';
import { computeSpriteCrop, spriteBackgroundStyle, uCalc } from '@/utils/layout';

interface FruitPieceProps {
  readonly piece: FruitPieceConfig;
  readonly sheet: string;
  readonly box: SpriteBox;
}

type BobStyle = CSSProperties & {
  '--r': string;
  '--dur': string;
  '--delay': string;
};

export function FruitPiece({ piece, sheet, box }: FruitPieceProps) {
  const crop = useMemo(() => computeSpriteCrop(box, piece.w), [box, piece.w]);

  const bobTiming = useMemo(
    () => ({
      dur: `${(3.2 + Math.random() * 1.8).toFixed(2)}s`,
      delay: `${(-Math.random() * 4).toFixed(2)}s`,
    }),
    [],
  );

  const outerClass = [
    'piece',
    piece.mirror ? 'is-mirrored' : '',
    piece.layer === 'corner' ? 'is-corner' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const innerStyle: BobStyle = {
    '--r': `${piece.rot}deg`,
    '--dur': bobTiming.dur,
    '--delay': bobTiming.delay,
    ...spriteBackgroundStyle(sheet, box, piece.w),
  };

  return (
    <div
      className={outerClass}
      style={{
        left: uCalc(piece.x),
        top: uCalc(piece.y),
        width: uCalc(crop.width),
        height: uCalc(crop.height),
      }}
    >
      <div className="piece-inner" style={innerStyle} />
    </div>
  );
}
