/**
 * The ToolsGrove mark: a tree whose trunk is a wrench.
 * One source for the React logo, the generated tab icon and the files in /public.
 */
type Point = [number, number];

export const LOGO_VIEWBOX = "386 125 524 500";

const CENTER_X = 648;

/** [base, tip, width] of each leaf on the left half; the right half is its mirror image. */
const LEAVES: [Point, Point, number][] = [
  [[592, 325], [508, 212], 80],
  [[566, 394], [438, 320], 76],
  [[576, 442], [477, 497], 66],
  [[586, 220], [547, 151], 42],
  [[499, 296], [442, 244], 40],
  [[456, 389], [391, 366], 38],
  [[499, 425], [412, 447], 48],
];

const TOP_LEAF: [Point, Point, number] = [[648, 308], [649, 134], 100];

/** A pointed leaf with a slit for the midrib (drawn with the even-odd fill rule). */
function leaf([bx, by]: Point, [tx, ty]: Point, width: number) {
  const length = Math.hypot(tx - bx, ty - by);
  const [nx, ny] = [-(ty - by) / length, (tx - bx) / length];
  const at = (along: number, side: number) =>
    `${(bx + (tx - bx) * along + nx * side).toFixed(1)} ${(by + (ty - by) * along + ny * side).toFixed(1)}`;
  const blade = `M${at(0, 0)}Q${at(0.45, width)} ${at(1, 0)}Q${at(0.45, -width)} ${at(0, 0)}Z`;
  const rib = width * 0.11;
  return `${blade}M${at(0.02, 0)}Q${at(0.2, rib)} ${at(0.62, 0)}Q${at(0.2, -rib)} ${at(0.02, 0)}Z`;
}

const mirror = ([x, y]: Point): Point => [CENTER_X * 2 - x, y];

export const LOGO_LEAVES = [
  TOP_LEAF,
  ...LEAVES,
  ...LEAVES.map(([base, tip, width]): [Point, Point, number] => [mirror(base), mirror(tip), width]),
]
  .map(([base, tip, width]) => leaf(base, tip, width))
  .join("");

export const LOGO_TRUNK =
  "M618 332C596 342 581 364 581 389C581 413 594 431 612 443C618 451 619 463 616 479L603 560C598 592 578 603 533 618" +
  "H634C639 590 643 540 643 493Q648 479 653 493C653 540 657 590 662 618H763C718 603 698 592 693 560L680 479" +
  "C677 463 678 451 684 443C702 431 715 413 715 389C715 364 700 342 678 332V378L648 398L618 378Z";

export const LEAF_COLORS = ["#4ade80", "#10b981", "#0f8a80"] as const;
export const TRUNK_COLORS = ["#f1f5f9", "#94a3b8"] as const;
export const TILE_COLOR = "#0b1720";

/** The mark on its dark tile, for places that need a standalone image (tab icon, app icon). */
export function logoTileSvg(size = 64) {
  const [light, mid, deep] = LEAF_COLORS;
  const [silver, steel] = TRUNK_COLORS;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="leaf" gradientUnits="userSpaceOnUse" x1="780" y1="140" x2="520" y2="500">
      <stop offset="0" stop-color="${light}"/><stop offset="0.5" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/>
    </linearGradient>
    <linearGradient id="trunk" gradientUnits="userSpaceOnUse" x1="648" y1="332" x2="648" y2="618">
      <stop offset="0" stop-color="${silver}"/><stop offset="1" stop-color="${steel}"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="15" fill="${TILE_COLOR}"/>
  <svg x="5" y="5" width="54" height="54" viewBox="${LOGO_VIEWBOX}">
    <path fill="url(#leaf)" fill-rule="evenodd" d="${LOGO_LEAVES}"/>
    <path fill="url(#trunk)" d="${LOGO_TRUNK}"/>
  </svg>
</svg>
`;
}
