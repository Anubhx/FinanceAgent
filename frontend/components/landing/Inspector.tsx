"use client";

import { useEffect, useState } from "react";
import { CATEGORIES, MONTH, SPEND } from "./sample";

const STEPS = [
  { name: "Upload", title: "statement.pdf received", log: ["file type      PDF", "password       entered", "password kept  no"] },
  { name: "Read", title: "Transactions pulled out", log: MONTH.slice(0, 3).map((t) => `${String(t.day).padStart(2, "0")}-04  ${t.name}`) },
  { name: "Sort", title: `${SPEND.length} debits into ${CATEGORIES.length} categories`, log: CATEGORIES.slice(0, 3).map((c) => `${c.name.padEnd(15)}₹${c.amount.toLocaleString("en-IN")}`) },
  { name: "Answer", title: "Ready for your question", log: ["Where did most of it go?", "Rent, then your SIP,", "then weekend shopping."] },
];

export default function Inspector() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600);
    return () => clearInterval(timer);
  }, [auto]);

  return (
    <div className="rounded-2xl border border-rule bg-sheet p-5">
      <div className="flex justify-between text-xs text-muted font-mono">
        <span>statement run</span>
        <span>sample data</span>
      </div>
      <ol className="mt-4 grid grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.name} className="relative">
            {i > 0 && (
              <span aria-hidden="true" className={`absolute top-4 right-1/2 w-full h-px transition-colors duration-500 ${i <= step ? "bg-accent" : "bg-rule"}`} />
            )}
            <button
              type="button"
              aria-pressed={i === step}
              onClick={() => { setStep(i); setAuto(false); }}
              className="relative w-full flex flex-col items-center gap-2 text-xs font-semibold cursor-pointer"
            >
              <span className={`h-8 w-8 grid place-items-center rounded-full border font-mono transition-colors duration-500 ${i <= step ? "bg-accent border-accent text-[#090b07]" : "bg-paper border-rule text-muted"}`}>
                {i + 1}
              </span>
              {s.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-5 rounded-xl border border-rule bg-paper p-4 min-h-36" aria-live="polite">
        <p key={step} className="swap font-semibold">{STEPS[step].title}</p>
        <pre key={`log-${step}`} className="swap mt-3 overflow-x-auto font-mono text-xs leading-6 text-muted">{STEPS[step].log.join("\n")}</pre>
      </div>
    </div>
  );
}
