export type SpriteBox = readonly [x: number, y: number, width: number, height: number];

export type LayerName = 'word' | 'shadow' | 'bottle' | 'fruit' | 'corner';

export const LAYER_NAMES: readonly LayerName[] = [
  'word',
  'shadow',
  'bottle',
  'fruit',
  'corner',
] as const;

export interface FloorShadow {
  readonly id: string;
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly h: number;
}

export interface FruitPieceConfig {
  readonly id: string;
  readonly itemIndex: 1 | 2 | 3;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly rot: number;
  readonly mirror: boolean;
  readonly layer: 'fruit' | 'corner';
}

export interface FlavourConfig {
  readonly id: string;
  readonly name: string;
  readonly bg: string;
  readonly sheet: string;
  readonly items: readonly [SpriteBox, SpriteBox, SpriteBox, SpriteBox];
  readonly bottle: { readonly x: number; readonly y: number; readonly w: number };
  readonly pieces: readonly FruitPieceConfig[];
}

const HIGGS_PROXY = 'https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=';
const sheetUrl = (orig: string) => `${HIGGS_PROXY}${encodeURIComponent(orig)}`;

export const FLOOR_SHADOWS: readonly FloorShadow[] = [
  { id: 'left-fruit', cx: 345, cy: 650, w: 170, h: 24 },
  { id: 'bottle', cx: 720, cy: 708, w: 320, h: 30 },
  { id: 'right-fruit', cx: 1318, cy: 638, w: 160, h: 22 },
  { id: 'bottom-right-fruit', cx: 1045, cy: 760, w: 150, h: 22 },
] as const;

export const FLAVOURS: readonly FlavourConfig[] = [
  {
    id: 'berry',
    name: 'Berry',
    bg: '#C2B0DC',
    sheet: sheetUrl(
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png',
    ),
    items: [
      [233, 60, 598, 917],
      [1209, 272, 569, 573],
      [265, 1230, 579, 572],
      [1192, 1192, 626, 641],
    ],
    bottle: { x: 518, y: 138, w: 372 },
    pieces: [
      { id: 'berry-top-left', itemIndex: 2, x: 383, y: 178, w: 104, rot: 0, mirror: false, layer: 'fruit' },
      { id: 'berry-upper-right', itemIndex: 3, x: 960, y: 232, w: 118, rot: 0, mirror: false, layer: 'fruit' },
      { id: 'berry-mid-left', itemIndex: 1, x: 295, y: 478, w: 129, rot: -8, mirror: false, layer: 'fruit' },
      { id: 'berry-far-right', itemIndex: 1, x: 1247, y: 455, w: 123, rot: 15, mirror: false, layer: 'fruit' },
      { id: 'berry-lower-right', itemIndex: 2, x: 968, y: 590, w: 110, rot: 30, mirror: false, layer: 'fruit' },
      { id: 'berry-corner-bl', itemIndex: 1, x: -15, y: 590, w: 255, rot: 0, mirror: false, layer: 'corner' },
      { id: 'berry-corner-tr', itemIndex: 3, x: 1282, y: 40, w: 200, rot: 0, mirror: false, layer: 'corner' },
    ],
  },
  {
    id: 'kiwi',
    name: 'Kiwi',
    bg: '#B4D58A',
    sheet: sheetUrl(
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png',
    ),
    items: [
      [217, 90, 610, 874],
      [1204, 257, 619, 601],
      [250, 1197, 619, 522],
      [1200, 1186, 633, 650],
    ],
    bottle: { x: 504, y: 135, w: 403 },
    pieces: [
      { id: 'kiwi-top-left', itemIndex: 2, x: 376, y: 170, w: 144, rot: -150, mirror: true, layer: 'fruit' },
      { id: 'kiwi-upper-right', itemIndex: 3, x: 960, y: 228, w: 152, rot: 0, mirror: false, layer: 'fruit' },
      { id: 'kiwi-mid-left', itemIndex: 1, x: 303, y: 460, w: 168, rot: 0, mirror: false, layer: 'fruit' },
      { id: 'kiwi-far-right', itemIndex: 2, x: 1187, y: 462, w: 148, rot: -25, mirror: false, layer: 'fruit' },
      { id: 'kiwi-lower-right', itemIndex: 2, x: 946, y: 606, w: 150, rot: 10, mirror: true, layer: 'fruit' },
      { id: 'kiwi-corner-bl', itemIndex: 1, x: -10, y: 575, w: 260, rot: 0, mirror: false, layer: 'corner' },
      { id: 'kiwi-corner-tr', itemIndex: 3, x: 1285, y: 30, w: 200, rot: 0, mirror: false, layer: 'corner' },
    ],
  },
  {
    id: 'banana',
    name: 'Banana',
    bg: '#F3DA8A',
    sheet: sheetUrl(
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png',
    ),
    items: [
      [194, 76, 579, 873],
      [1205, 228, 596, 597],
      [230, 1181, 624, 648],
      [1193, 1182, 646, 659],
    ],
    bottle: { x: 512, y: 135, w: 383 },
    pieces: [
      { id: 'banana-top-left', itemIndex: 1, x: 387, y: 147, w: 123, rot: 0, mirror: false, layer: 'fruit' },
      { id: 'banana-upper-right', itemIndex: 2, x: 970, y: 223, w: 136, rot: -10, mirror: true, layer: 'fruit' },
      { id: 'banana-mid-left', itemIndex: 3, x: 298, y: 483, w: 132, rot: 15, mirror: false, layer: 'fruit' },
      { id: 'banana-far-right', itemIndex: 2, x: 1245, y: 462, w: 150, rot: 20, mirror: false, layer: 'fruit' },
      { id: 'banana-lower-right', itemIndex: 3, x: 950, y: 582, w: 130, rot: -12, mirror: false, layer: 'fruit' },
      { id: 'banana-corner-bl', itemIndex: 3, x: 0, y: 585, w: 235, rot: 0, mirror: false, layer: 'corner' },
      { id: 'banana-corner-tr', itemIndex: 1, x: 1280, y: 30, w: 190, rot: 0, mirror: false, layer: 'corner' },
    ],
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    bg: '#F2AFC0',
    sheet: sheetUrl(
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png',
    ),
    items: [
      [226, 88, 594, 887],
      [1190, 216, 561, 653],
      [257, 1168, 604, 662],
      [1240, 1169, 632, 686],
    ],
    bottle: { x: 512, y: 135, w: 386 },
    pieces: [
      { id: 'strawberry-top-left', itemIndex: 1, x: 372, y: 142, w: 128, rot: 0, mirror: false, layer: 'fruit' },
      { id: 'strawberry-upper-right', itemIndex: 2, x: 955, y: 225, w: 117, rot: 20, mirror: false, layer: 'fruit' },
      { id: 'strawberry-mid-left', itemIndex: 3, x: 290, y: 455, w: 140, rot: -10, mirror: false, layer: 'fruit' },
      { id: 'strawberry-far-right', itemIndex: 3, x: 1250, y: 432, w: 135, rot: 15, mirror: false, layer: 'fruit' },
      { id: 'strawberry-lower-right', itemIndex: 2, x: 962, y: 558, w: 146, rot: -15, mirror: false, layer: 'fruit' },
      { id: 'strawberry-corner-bl', itemIndex: 1, x: -10, y: 555, w: 245, rot: 0, mirror: false, layer: 'corner' },
      { id: 'strawberry-corner-tr', itemIndex: 1, x: 1285, y: 35, w: 200, rot: 20, mirror: false, layer: 'corner' },
    ],
  },
] as const;
