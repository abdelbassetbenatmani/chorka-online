interface Props {
  columns: number;
  rows: number;
  /** Fills each store with saffron, the color of the investor's money. */
  invested: boolean;
  className?: string;
}

/** Each lozenge is a store. Use it on an ink ground. */
export function StoresRug({ columns, rows, invested, className }: Props) {
  return (
    <svg
      viewBox={`1 1 ${columns * 12 - 3} ${rows * 12 - 3}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <pattern id="store" width="12" height="12" patternUnits="userSpaceOnUse">
        <path
          className="fill-wool"
          d="M5 1h1v1h1v1h1v1h1v1h1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5h1V4h1V3h1V2h1z"
        />
        <path
          className="fill-ink"
          d="M5 3h1v1h1v1h1v1H7v1H6v1H5V7H4V6H3V5h1V4h1z"
        />
        {invested && (
          <path className="fill-saffron" d="M5 4h1v1h1v1H6v1H5V6H4V5h1z" />
        )}
      </pattern>
      <pattern id="knot" width="12" height="12" patternUnits="userSpaceOnUse">
        <path
          className="fill-ink-soft"
          d="M0 11h1v1H0zM10 11h1v1h-1zM11 10h1v1h-1zM11 0h1v1h-1z"
        />
      </pattern>
      <rect width={columns * 12} height={rows * 12} fill="url(#store)" />
      {/* Knots only between the stores, so none is cut at the edge. */}
      <rect
        x={6}
        y={6}
        width={columns * 12 - 12}
        height={rows * 12 - 12}
        fill="url(#knot)"
      />
    </svg>
  );
}
