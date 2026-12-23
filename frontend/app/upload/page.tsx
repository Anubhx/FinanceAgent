import UploadDropzone from "@/components/UploadDropzone";

const PIPELINE_STEPS = [
  ["01  Unlock", "If the PDF is locked, your password opens it in memory and is dropped immediately."],
  ["02  Extract", "CSV rows or PDF statement text are parsed into clean, categorised transactions."],
  ["03  Store", "Entries are saved under your signed-in account so Dashboard and Chat stay in sync."],
];

export default function UploadPage() {
  return (
    <div className="max-w-5xl mx-auto px-5 py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="font-mono text-xs text-muted">statement intake · pdf or csv</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06]">
          Upload a statement
        </h1>
        <p className="mt-4 text-muted leading-relaxed">
          PDF or CSV from most major Indian banks. A PDF password is used only to open the file and is never stored.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-start">
        <UploadDropzone />

        <aside className="rounded-2xl border border-rule bg-sheet p-6">
          <p className="font-mono text-xs text-muted">what happens next</p>
          <dl className="mt-4 divide-y divide-rule">
            {PIPELINE_STEPS.map(([title, desc]) => (
              <div key={title} className="py-4 first:pt-0 last:pb-0">
                <dt className="font-mono text-xs font-semibold text-accent">{title}</dt>
                <dd className="mt-1.5 text-sm text-muted leading-relaxed">{desc}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
