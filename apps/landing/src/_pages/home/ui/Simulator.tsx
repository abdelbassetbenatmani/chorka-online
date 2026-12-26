import { formatDzd, getInvestorLevel, splitMonthlyResult } from "@chorka/core";
import { useEffect, useRef, useState } from "react";
import type { Content } from "../config/content";
import { reducedMotion } from "../lib/weave";

interface Props {
  intl: string;
  t: Content["simulator"];
  levelNames: Content["levels"]["names"];
}

const MAX_PERCENT = 5;
const STEP = 0.5;
/** Ten motifs of loss, then ten of profit. */
const MOTIFS = Array.from({ length: 20 }, (_, i) =>
  i < 10 ? (i - 10) * STEP : (i - 9) * STEP,
);

/** Counts from the shown amount to the new one, in whole dinars. */
function useCount(target: number) {
  const [shown, setShown] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    const duration = reducedMotion() ? 0 : 400;
    let start: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      start ??= now;
      const progress = duration ? Math.min((now - start) / duration, 1) : 1;
      const eased = 1 - (1 - progress) ** 3;
      current.current =
        progress === 1
          ? target
          : Math.round((from + (target - from) * eased) / 100) * 100;
      setShown(current.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return shown;
}

export function Simulator({ intl, t, levelNames }: Props) {
  const [invested, setInvested] = useState(50_000_00);
  const [percent, setPercent] = useState(2);

  const { result, fee, investorPart } = splitMonthlyResult(invested, percent);
  const shownPart = useCount(investorPart);
  const level = getInvestorLevel(invested);
  const signedPercent = new Intl.NumberFormat(intl, {
    style: "percent",
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
  }).format(percent / 100);

  return (
    <div className="mt-10 lg:mt-14">
      <p className="text-lg font-semibold">{t.yourPart}</p>
      <p
        className={`display text-[clamp(3rem,11vw,9.5rem)] whitespace-nowrap tabular-nums transition-colors duration-300 ${investorPart < 0 ? "text-[#8f1f11]" : ""}`}
      >
        <bdi>{formatDzd(shownPart, intl, "exceptZero")}</bdi>
      </p>

      <div
        className="mt-6 grid grid-cols-20 bg-ink px-1 py-3 sm:px-2"
        aria-hidden="true"
      >
        {MOTIFS.map((value) => {
          const lit = value < 0 ? percent <= value : percent >= value;
          const color = value < 0 ? "#e8513b" : "#2fae72";
          return (
            <svg
              key={value}
              viewBox="0 0 9 13"
              className="w-full px-[8%]"
              shapeRendering="crispEdges"
            >
              <path
                d="M4 0h1v2h1v2h1v1h1v3H7v1H6v2H5v2H4v-2H3V9H2V8H1V5h1V4h1V2h1z"
                fill={lit ? color : "#453a34"}
                className="transition-[fill] duration-300"
              />
            </svg>
          );
        })}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-14">
        <label className="block">
          {t.amount}
          <span className="block text-2xl font-semibold tabular-nums">
            {formatDzd(invested, intl)}
          </span>
          <input
            type="range"
            min={10_000_00}
            max={300_000_00}
            step={10_000_00}
            value={invested}
            aria-valuetext={formatDzd(invested, intl)}
            onChange={(event) => setInvested(Number(event.target.value))}
            className="loom mt-3"
          />
        </label>
        <label className="block">
          {t.monthlyResult}
          <span className="block text-2xl font-semibold tabular-nums">
            <bdi dir="ltr">{signedPercent}</bdi>
          </span>
          <input
            type="range"
            min={-MAX_PERCENT}
            max={MAX_PERCENT}
            step={STEP}
            value={percent}
            aria-valuetext={signedPercent}
            onChange={(event) => setPercent(Number(event.target.value))}
            className="loom mt-3"
          />
        </label>
        <dl>
          {[
            [t.onYourMoney, formatDzd(result, intl, "exceptZero")],
            [t.fee, formatDzd(-fee, intl, "exceptZero")],
            [t.level, level && levelNames[level]],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-ink/30 py-2.5"
            >
              <dt>{label}</dt>
              <dd className="font-semibold whitespace-nowrap tabular-nums">
                <bdi>{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
