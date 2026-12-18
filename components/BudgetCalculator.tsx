"use client";
import { useState } from "react";

type Field = { key: string; label: string; value: number; hint?: string };

const costs: Field[] = [
  { key: "flights", label: "Round-trip flights", value: 1600 },
  { key: "housing", label: "Housing per month", value: 450 },
  { key: "food", label: "Food per month", value: 350 },
  { key: "transit", label: "Transit and phone per month", value: 80 },
  { key: "fun", label: "Travel and fun per month", value: 200 },
  { key: "oneTime", label: "Visa, insurance, and fees (one time)", value: 500 },
];
const funding: Field[] = [
  { key: "gilman", label: "Gilman Scholarship", value: 4000 },
  { key: "other", label: "Other scholarships", value: 0 },
  { key: "savings", label: "Savings and family support", value: 1000 },
];

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function BudgetCalculator() {
  const [months, setMonths] = useState(5);
  const [v, setV] = useState<Record<string, number>>(
    Object.fromEntries([...costs, ...funding].map((f) => [f.key, f.value]))
  );
  const set = (k: string, n: string) => setV((p) => ({ ...p, [k]: Math.max(0, Number(n) || 0) }));

  const monthly = v.housing + v.food + v.transit + v.fun;
  const total = v.flights + v.oneTime + monthly * months;
  const covered = v.gilman + v.other + v.savings;
  const gap = total - covered;

  const input = (f: Field) => (
    <label key={f.key} className="flex items-center justify-between gap-4 py-2">
      <span>{f.label}</span>
      <input type="number" min={0} inputMode="numeric" value={v[f.key]} onChange={(e) => set(f.key, e.target.value)}
        className="w-28 rounded border border-line bg-white px-2 py-1 text-right" />
    </label>
  );

  return (
    <div className="mt-8 grid gap-10 md:grid-cols-2">
      <div>
        <h2 className="text-xl font-bold">Costs (USD)</h2>
        <label className="flex items-center justify-between gap-4 py-2">
          <span>Months abroad</span>
          <input type="number" min={1} max={12} value={months} onChange={(e) => setMonths(Math.max(1, Number(e.target.value) || 1))}
            className="w-28 rounded border border-line bg-white px-2 py-1 text-right" />
        </label>
        {costs.map(input)}
        <h2 className="mt-6 text-xl font-bold">Funding (USD)</h2>
        {funding.map(input)}
      </div>
      <div className="self-start border-t-4 border-bing bg-white p-6" aria-live="polite">
        <p className="text-sm text-ink/70">Estimated total cost</p>
        <p className="text-4xl font-extrabold">{usd(total)}</p>
        <p className="mt-4 text-sm text-ink/70">Funding lined up</p>
        <p className="text-2xl font-bold">{usd(covered)}</p>
        <p className="mt-4 text-sm text-ink/70">{gap > 0 ? "Still to cover" : "Surplus"}</p>
        <p className={`text-2xl font-bold ${gap > 0 ? "text-seal" : "text-bing"}`}>{usd(Math.abs(gap))}</p>
        <p className="mt-4 text-sm text-ink/70">Monthly living cost: {usd(monthly)}</p>
      </div>
    </div>
  );
}
