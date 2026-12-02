import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ASSET_MAX,
  ASSET_MIN,
  ASSET_PRESETS,
  ASSET_STEP,
  estimateAssets,
} from "../content";
import { cx } from "../lib/cx";

export function Estimator({ compact = false }: { compact?: boolean }) {
  const [assets, setAssets] = useState(2000);
  const estimate = estimateAssets(assets);
  const next = estimate.mode === "included" ? "/free-trial" : `/demo?assets=${assets}`;

  return (
    <div id="estimator" className="card scroll-mt-24 p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker">Asset estimator</p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-ink-950">
            {assets.toLocaleString("en-US")}
            <span className="ml-2 text-base font-medium text-ink-500">assets</span>
          </p>
        </div>
        <p className="text-right">
          <span className="block text-sm font-medium text-ink-500">{estimate.plan}</span>
          <span className="text-2xl font-semibold tracking-tight text-ink-950">{estimate.price}</span>
        </p>
      </div>
      <label htmlFor="asset-count" className="mt-4 block text-sm font-medium text-ink-950">
        How many CIs would the CMDB hold?
      </label>
      <input
        id="asset-count"
        className="mt-2 w-full accent-pine"
        type="range"
        min={ASSET_MIN}
        max={ASSET_MAX}
        step={ASSET_STEP}
        value={assets}
        onChange={(event) => setAssets(Number(event.target.value))}
        aria-valuetext={`${assets.toLocaleString("en-US")} assets, ${estimate.plan}, ${estimate.price}`}
      />
      <div className="mt-1 flex justify-between text-[11px] font-medium text-ink-500">
        <span>{ASSET_MIN.toLocaleString("en-US")}</span>
        <span>2,000 included</span>
        <span>6,000</span>
        <span>{ASSET_MAX.toLocaleString("en-US")}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {ASSET_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={assets === preset}
            onClick={() => setAssets(preset)}
            className={cx(
              "min-h-[36px] rounded-full border px-3 text-sm font-semibold",
              assets === preset ? "border-pine bg-pine-soft text-ink-950" : "border-line bg-white text-ink-700",
            )}
          >
            {preset.toLocaleString("en-US")}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm font-semibold text-ink-950">{estimate.annual}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink-500">{estimate.detail}</p>
      {!compact ? (
        <p className="mt-3 text-sm leading-relaxed text-ink-500">
          An asset is one CI. Servers, VMs, cloud instances, network gear, end-user devices, and major software titles
          count. Components, operating systems, and ordinary installed software do not, unless you promote them.
        </p>
      ) : null}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Link to={next} className="btn-primary">
          {estimate.mode === "included" ? "Start the 60-minute map" : "Talk through this estate"}
        </Link>
        {compact ? (
          <Link to="/pricing#comparison" className="btn-line">
            Full comparison
          </Link>
        ) : null}
      </div>
    </div>
  );
}
