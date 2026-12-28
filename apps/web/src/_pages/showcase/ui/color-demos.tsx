import { Demo } from "./demo";

const COLORS = [
  { swatch: "bg-primary", name: "primary", use: "Buttons, links, selection" },
  { swatch: "bg-money", name: "money", use: "The investor’s own money" },
  { swatch: "bg-profit", name: "profit", use: "Gains, accepted" },
  { swatch: "bg-loss", name: "loss", use: "Losses, errors, refused" },
  { swatch: "bg-foreground", name: "foreground", use: "Main text" },
  {
    swatch: "bg-muted-foreground",
    name: "muted-foreground",
    use: "Secondary text",
  },
  { swatch: "bg-input", name: "input", use: "Field borders" },
  { swatch: "bg-muted", name: "muted", use: "Soft areas" },
];
const CHART = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
];

export function ColorDemos() {
  return (
    <>
      <Demo name="tokens" wide>
        <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLORS.map(({ swatch, name, use }) => (
            <li key={name}>
              <div className={`h-14 rounded-md border ${swatch}`} />
              <p className="mt-2 font-mono text-xs">{name}</p>
              <p className="text-xs text-muted-foreground">{use}</p>
            </li>
          ))}
        </ul>
      </Demo>
      <Demo name="chart-1 to chart-5, always in this order">
        <div className="flex w-full gap-2">
          {CHART.map((swatch) => (
            <div key={swatch} className={`h-14 flex-1 rounded-md ${swatch}`} />
          ))}
        </div>
      </Demo>
      <Demo name="money, profit, loss">
        <p className="flex w-full items-center gap-2">
          <span className="size-3 bg-money" />
          80 000 DZD investis
        </p>
        <p className="w-full text-profit">+ 2 400 DZD ce mois</p>
        <p className="w-full text-loss">− 600 DZD ce mois</p>
      </Demo>
    </>
  );
}
