import { average } from "../config/example-year";

/** A rug is a grid of knots. Every drawing on the page reads its colors from here. */
export interface Rug {
  width: number;
  height: number;
  colorAt: (x: number, y: number) => string;
}

const INK = "#1c1613";
const SAFFRON = "#f2a71b";
const WOOL = "#f4efe6";
const PINE = "#23935f";
const PINE_SOFT = "#93cda9";
const MADDER = "#d23c27";
const MADDER_SOFT = "#f0a28c";

export const BORDER = 7;
export const CELL_WIDTH = 7;
export const CELL_HEIGHT = 14;
/** Side band that shows the whole portfolio's result, plus one saffron line. */
export const BAND = 10;

/** Strong results get the full dye, small ones a lighter one. */
function dye(result: number, strong: number) {
  if (Math.abs(result) < 0.3) return WOOL;
  if (result > 0) return result >= strong ? PINE : PINE_SOFT;
  return result <= -strong ? MADDER : MADDER_SOFT;
}

/** A stepped diamond. The first knot row of each cell is the saffron thread. */
function diamond(x: number, y: number, width: number, color: string) {
  if (y === 0) return SAFFRON;
  const center = (width - 1) / 2;
  const distance = Math.abs(x - center) / (width / 2) + Math.abs(y - 7) / 6.5;
  if (distance > 1) return INK;
  return distance < 0.3 ? INK : color;
}

function framed(
  innerWidth: number,
  innerHeight: number,
  inner: Rug["colorAt"],
): Rug {
  const width = innerWidth + BORDER * 2;
  const height = innerHeight + BORDER * 2;
  return {
    width,
    height,
    colorAt(x, y) {
      const depth = Math.min(x, y, width - 1 - x, height - 1 - y);
      if (depth >= BORDER) return inner(x - BORDER, y - BORDER);
      if (depth === 0 || depth === BORDER - 1) return SAFFRON;
      const along =
        depth === Math.min(y, height - 1 - y) ? x - width / 2 : y - height / 2;
      const zigzag = Math.abs((((Math.floor(along) % 8) + 8) % 8) - 4);
      return depth - 1 === zigzag ? WOOL : INK;
    },
  };
}

/** 24 store columns by 12 month rows, with the portfolio's month on both sides. */
export function yearRug(year: number[][]): Rug {
  const stores = year[0]!.length;
  const months = year.map(average);
  const innerWidth = BAND * 2 + stores * CELL_WIDTH;
  return framed(innerWidth, year.length * CELL_HEIGHT, (x, y) => {
    const month = Math.floor(y / CELL_HEIGHT);
    const row = y % CELL_HEIGHT;
    const side = Math.min(x, innerWidth - 1 - x);
    if (side === BAND - 1) return SAFFRON;
    if (side < BAND)
      return diamond(side, row, BAND - 1, dye(months[month]!, 1));
    const column = x - BAND;
    const result = year[month]![Math.floor(column / CELL_WIDTH)]!;
    return diamond(column % CELL_WIDTH, row, CELL_WIDTH, dye(result, 2));
  });
}

/** One month of the year, one motif per store. */
export function monthRug(results: number[]): Rug {
  return framed(results.length * CELL_WIDTH, CELL_HEIGHT, (x, y) =>
    diamond(
      x % CELL_WIDTH,
      y,
      CELL_WIDTH,
      dye(results[Math.floor(x / CELL_WIDTH)]!, 2),
    ),
  );
}

/** Saffron motifs only: an amount of the investor's own money. */
export function moneyRug(columns: number, rows: number): Rug {
  return framed(columns * CELL_WIDTH, rows * CELL_HEIGHT, (x, y) =>
    diamond(x % CELL_WIDTH, y % CELL_HEIGHT, CELL_WIDTH, SAFFRON),
  );
}
