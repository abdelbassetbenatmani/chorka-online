import type { Rug } from "./rug";

const FRINGE = 12;
const DURATION = 3800;

export const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Height of canvas needed for a rug and its fringe, in knots. */
export const wovenHeight = (rug: Rug) => rug.height + FRINGE;

/** Draws the rug knot row by knot row. Returns a function that stops the loom. */
export function weave(canvas: HTMLCanvasElement, rug: Rug) {
  const knot = Math.max(
    3,
    Math.round((canvas.clientWidth * devicePixelRatio) / rug.width),
  );
  canvas.width = rug.width * knot;
  canvas.height = wovenHeight(rug) * knot;
  const context = canvas.getContext("2d")!;

  // Bare warp threads, waiting to be covered.
  context.fillStyle = "rgb(28 22 19 / 0.35)";
  for (let x = 0; x < rug.width; x += 2) {
    context.fillRect(
      x * knot + knot / 3,
      0,
      Math.max(1, knot / 4),
      rug.height * knot,
    );
  }

  const drawRow = (y: number) => {
    context.globalAlpha = 1;
    for (let x = 0; x < rug.width; x++) {
      context.fillStyle = rug.colorAt(x, y);
      context.fillRect(x * knot, y * knot, knot, knot);
      // Uneven wool, then the shadow between knots.
      context.fillStyle =
        (x * 7 + y * 13 + ((x * y) % 5)) % 3
          ? "rgb(0 0 0 / 0.07)"
          : "rgb(255 255 255 / 0.1)";
      context.fillRect(x * knot, y * knot, knot, knot);
    }
    context.fillStyle = "rgb(0 0 0 / 0.32)";
    context.fillRect(0, (y + 1) * knot - 1, canvas.width, 1);
    for (let x = 0; x < rug.width; x++)
      context.fillRect((x + 1) * knot - 1, y * knot, 1, knot);
  };

  const drawFringe = () => {
    context.fillStyle = "#1c1613";
    for (let x = 0; x < rug.width; x += 2) {
      const length = FRINGE - 3 + ((x * 5) % 4);
      context.fillRect(
        x * knot + knot / 4,
        rug.height * knot,
        knot,
        length * knot,
      );
    }
  };

  let woven = 0;
  let frame = 0;
  let start: number | undefined;
  const duration = reducedMotion() ? 0 : DURATION;

  const step = (now: number) => {
    start ??= now;
    const target = duration
      ? Math.min((now - start) / duration, 1) * rug.height
      : rug.height;
    while (woven < target) drawRow(woven++);
    if (woven < rug.height) {
      frame = requestAnimationFrame(step);
    } else {
      drawFringe();
    }
  };
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}
