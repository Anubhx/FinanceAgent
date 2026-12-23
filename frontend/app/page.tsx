import Link from "next/link";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Faq from "@/components/Faq";
import Play from "@/components/Play";
import Ask from "@/components/landing/Ask";
import Inspector from "@/components/landing/Inspector";
import Ribbons from "@/components/landing/Ribbons";
import Savings from "@/components/landing/Savings";
import { CATEGORIES, MONTH, SPEND, TOTAL } from "@/components/landing/sample";
import { rupees } from "@/components/format";
import "./landing.css";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display" });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });

const at = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const WEEKS = [1, 2, 3, 4].map((week) => ({
  label: `Week ${week}`,
  amount: SPEND.filter((t) => Math.ceil(t.day / 7) === week).reduce((sum, t) => sum - t.amount, 0),
}));
const BIGGEST_WEEK = Math.max(...WEEKS.map((w) => w.amount));

const FIXED = SPEND.filter((t) => ["Rent", "Investment", "Utilities"].includes(t.category))
  .reduce((sum, t) => sum - t.amount, 0);
const FIXED_SHARE = Math.round((FIXED / TOTAL) * 100);

const KEPT = [
  ["Your PDF password", "Opens the file, then is dropped. It is never stored."],
  ["Statement text", "For PDFs, sent to Google Gemini to pull out the transactions."],
  ["Transactions", "Stored in the app database under your signed-in account."],
  ["Chat memory", "Goals you mention are kept in a vector store for later sessions."],
];

export default function HomePage() {
  return (
    <div className={`obsidian ${display.variable} ${code.variable}`}>
      <section className="relative">
        <Ribbons />
        <div className="relative max-w-5xl mx-auto px-5 py-16 sm:py-24 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[1.02] text-balance">
              Your statement, read for you.
            </h1>
            <p className="mt-5 text-lg text-muted leading-relaxed max-w-md">
              Kuber sorts every transaction into a category and answers your questions about it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/upload" className="h-11 px-5 inline-flex items-center rounded-md bg-accent text-[#090b07] font-bold hover:bg-accent-hover">
                Upload a statement
              </Link>
              <a href="#how" className="h-11 px-5 inline-flex items-center rounded-md border border-rule font-semibold hover:bg-accent-soft">
                See how it works
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">PDF or CSV. Password-protected PDFs work.</p>
          </div>
          <Inspector />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5">
        <section id="how" className="pt-20 grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center">
          <div>
            <h2>Most of the work is sorting.</h2>
            <p className="mt-4 text-muted leading-relaxed">
              Bank descriptions are codes and abbreviations. Kuber turns them into categories
              you recognise, so the biggest line is obvious at a glance.
            </p>
          </div>
          <Play>
            <div className="rounded-2xl border border-rule bg-sheet p-5">
              <p className="font-mono text-xs text-muted">sample month · {rupees(TOTAL)} out</p>
              <ul className="mt-4 space-y-3">
                {CATEGORIES.map((c, i) => (
                  <li key={c.name} className="grid grid-cols-[8rem_1fr_5.5rem] items-center gap-3 text-sm">
                    <span>{c.name}</span>
                    <span className="h-2.5 rounded-full bg-accent-soft">
                      <span className="m-grow block h-full rounded-full bg-accent" style={{ ...at(i * 110), width: `${(c.amount / CATEGORIES[0].amount) * 100}%` }} />
                    </span>
                    <span className="text-right font-mono text-xs figures">{rupees(c.amount)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Play>
        </section>

        <section id="ask" className="pt-28">
          <Play>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="h-full rounded-2xl border border-rule bg-sheet p-5 text-sm">
              <p className="font-mono text-xs text-muted">chat · sample answer</p>
              <p className="m-rise mt-4 ml-auto w-fit rounded-xl bg-accent-soft px-4 py-2.5" style={at(100)}>
                Anything odd this month?
              </p>
              <p className="m-rise mt-3 max-w-sm leading-relaxed" style={at(700)}>
                One payment stands out: {rupees(5400)} on weekend shopping on the 18th. It is more
                than twice your electricity bill.
              </p>
            </div>
            <div className="h-full rounded-2xl border border-rule bg-sheet p-6 flex flex-col justify-center">
              <h2>Ask it the way you would ask a friend.</h2>
              <p className="mt-4 text-muted">
                No filters or formulas. Ask what you spent, what looks unusual, or how you could save.
              </p>
            </div>
          </div>
          </Play>
        </section>

        <section className="pt-28 grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-end">
          <div>
            <h2>See which week ran hot.</h2>
            <p className="mt-4 text-muted leading-relaxed">
              Every total comes from lines in your own statement, listed on the dashboard.
            </p>
          </div>
          <Play>
            <div className="grid grid-cols-4 items-end gap-3 h-64" role="img" aria-label="Spending in each week of the sample month">
              {WEEKS.map((w, i) => (
                <div key={w.label} className="h-full flex flex-col justify-end gap-2 text-center">
                  <span className="m-rise font-mono text-xs" style={at(500 + i * 120)}>{rupees(w.amount)}</span>
                  <span
                    className={`m-rise block rounded-t-lg ${w.amount === BIGGEST_WEEK ? "bg-accent" : "bg-accent-soft border border-rule"}`}
                    style={{ ...at(i * 120), height: `${(w.amount / BIGGEST_WEEK) * 75}%` }}
                  />
                  <span className="text-xs text-muted">{w.label}</span>
                </div>
              ))}
            </div>
          </Play>
        </section>

        <section className="mt-28 rounded-3xl bg-accent text-[#090b07] px-6 py-14 text-center">
          <h2>Find out before the next statement lands.</h2>
          <p className="mt-3 font-medium">One upload is enough to start.</p>
          <Link href="/upload" className="mt-6 h-11 px-6 inline-flex items-center rounded-full bg-[#090b07] text-[#c4ff29] font-bold">
            Upload a statement
          </Link>
        </section>

        <section id="data" className="pt-28">
          <h2>What happens to your file.</h2>
          <Play className="mt-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="h-full rounded-2xl border border-rule bg-sheet p-6">
              <svg viewBox="0 0 400 260" className="w-full" role="img" aria-label="A statement flows into Kuber and out to the dashboard, chat and memory">
                {["M200 52V100", "M168 150L76 208", "M200 160V208", "M232 150L324 208"].map((d, i) => (
                  <path key={d} d={d} pathLength={1} className="m-draw" style={at(300 + i * 250)} stroke="#c4ff29" strokeWidth="2" fill="none" />
                ))}
                {[["PDF or CSV", 200, 30], ["Dashboard", 70, 228], ["Chat", 200, 228], ["Memory", 330, 228]].map(([label, x, y], i) => (
                  <g key={label} className="m-pop" style={at(i * 250)}>
                    <rect x={Number(x) - 58} y={Number(y) - 20} width="116" height="40" rx="10" fill="#070806" stroke="rgba(255,255,255,0.18)" />
                    <text x={x} y={Number(y) + 5} textAnchor="middle" fontSize="14" fill="#f4f7f0">{label}</text>
                  </g>
                ))}
                <g className="m-pop" style={at(400)}>
                  <path d="M200 96l38 22v36l-38 22-38-22v-36z" fill="#c4ff29" />
                  <text x="200" y="143" textAnchor="middle" fontSize="18" fontWeight="800" fill="#090b07">K</text>
                </g>
              </svg>
            </div>
            <dl className="h-full rounded-2xl border border-rule bg-sheet px-6 py-2">
              {KEPT.map(([term, desc], i) => (
                <div key={term} className="m-rise py-4 border-b border-rule last:border-0" style={at(i * 140)}>
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-1 text-sm text-muted">{desc}</dd>
                </div>
              ))}
            </dl>
          </div>
          </Play>
        </section>

        <section className="pt-28">
          <h2>A month, seen from Kuber.</h2>
          <Play className="mt-8">
          <div className="grid gap-4 md:grid-cols-[3fr_2fr]">
            <div className="h-full rounded-2xl border border-rule bg-sheet p-6">
              <div className="grid grid-cols-7 gap-2" role="img" aria-label="Calendar of the sample month with spending days lit">
                {Array.from({ length: 30 }, (_, i) => {
                  const spent = SPEND.filter((t) => t.day === i + 1).reduce((sum, t) => sum - t.amount, 0);
                  const income = MONTH.some((t) => t.day === i + 1 && t.amount > 0);
                  const tone = spent > 5000 ? "bg-accent text-[#090b07]" : spent > 0 ? "bg-[#4d6b22]" : income ? "border-2 border-accent" : "bg-accent-soft text-muted";
                  return (
                    <span key={i} className={`m-pop aspect-square rounded-md grid place-items-center text-xs font-mono ${tone}`} style={at(i * 30)}>
                      {i + 1}
                    </span>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-muted">Bright: a large payment. Dim green: a smaller one. Outlined: money in.</p>
            </div>
            <div className="h-full rounded-2xl border border-rule bg-sheet p-6 grid place-items-center text-center">
              <div>
                <svg viewBox="0 0 160 160" className="w-44 mx-auto" role="img" aria-label={`${FIXED_SHARE} percent of spending is fixed`}>
                  <circle cx="80" cy="80" r="66" fill="none" stroke="#1a2412" strokeWidth="14" />
                  <circle cx="80" cy="80" r="66" fill="none" stroke="#c4ff29" strokeWidth="14" strokeLinecap="round" pathLength={100} strokeDasharray={`${FIXED_SHARE} 100`} transform="rotate(-90 80 80)" />
                  <text x="80" y="90" textAnchor="middle" fontSize="32" fontWeight="800" fill="#f4f7f0">{FIXED_SHARE}%</text>
                </svg>
                <p className="mt-4 text-sm text-muted">of the sample month went to rent, bills and SIP</p>
              </div>
            </div>
          </div>
          </Play>
        </section>

        <section className="pt-28">
          <h2>What Kuber never asks of you.</h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {["bank logins needed", "rupees it can move", "passwords stored"].map((label) => (
              <div key={label} className="border-t border-rule pt-5">
                <dd className="text-7xl font-extrabold tracking-tighter text-accent">0</dd>
                <dt className="mt-2 text-muted">{label}</dt>
              </div>
            ))}
          </dl>
        </section>

        <section id="save" className="pt-28">
          <h2 className="mb-8">Small cuts add up.</h2>
          <Savings />
        </section>

        <Faq />

        <section className="pt-28 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-rule bg-sheet p-6 sm:p-8 flex flex-col justify-between gap-8">
            <img src="/logo.svg" alt="" width={48} height={48} />
            <p className="text-2xl font-bold tracking-tight">Kuber reads your statement so you do not have to.</p>
          </div>
          <Ask />
        </section>

        <footer className="mt-16 border-t border-rule py-8 flex flex-wrap justify-between gap-3 text-sm text-muted">
          <span>Kuber AI</span>
          <span>Built with Next.js, FastAPI, LangGraph and Gemini</span>
        </footer>
      </div>
    </div>
  );
}
