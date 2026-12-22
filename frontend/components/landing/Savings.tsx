"use client";

import { useState } from "react";
import { rupees } from "../format";

export default function Savings() {
  const [monthly, setMonthly] = useState(3000);

  return (
    <div className="rounded-2xl border border-rule bg-sheet p-6 sm:p-8">
      <label htmlFor="cut" className="flex flex-wrap justify-between gap-2 font-semibold">
        <span>If you trimmed this much a month</span>
        <output htmlFor="cut" className="font-mono figures text-accent">{rupees(monthly)}</output>
      </label>
      <input
        id="cut"
        type="range"
        min={500}
        max={20000}
        step={500}
        value={monthly}
        onChange={(e) => setMonthly(Number(e.target.value))}
        className="mt-4 w-full accent-[#c4ff29] cursor-pointer"
      />
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {[1, 3, 5].map((years) => (
          <div key={years} className="border-t border-rule pt-4">
            <dt className="text-sm text-muted">After {years === 1 ? "one year" : `${years} years`}</dt>
            <dd className="mt-1 text-3xl font-bold tracking-tight figures">{rupees(monthly * 12 * years)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-xs text-muted">Plain addition, with no interest or returns assumed.</p>
    </div>
  );
}
