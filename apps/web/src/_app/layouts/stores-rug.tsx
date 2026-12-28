/** Each lozenge is a store, and the saffron inside is the investor's money. */
export function StoresRug() {
  return (
    <svg
      viewBox="1 1 45 69"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="h-[min(60dvh,36rem)]"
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
        <path className="fill-saffron" d="M5 4h1v1h1v1H6v1H5V6H4V5h1z" />
        <path
          className="fill-ink-soft"
          d="M0 11h1v1H0zM10 11h1v1h-1zM11 10h1v1h-1zM11 0h1v1h-1z"
        />
      </pattern>
      <rect width="48" height="72" fill="url(#store)" />
    </svg>
  );
}
