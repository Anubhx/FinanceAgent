"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Ask() {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [opening, setOpening] = useState(false);

  return (
    <form
      className="rounded-2xl bg-accent text-[#090b07] p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setOpening(true);
        router.push(`/chat?q=${encodeURIComponent(question.trim())}`);
      }}
    >
      <label htmlFor="question" className="block text-2xl font-bold tracking-tight">
        Ask the thing that has been bugging you.
      </label>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <input
          id="question"
          required
          maxLength={200}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="How much did I spend on food?"
          className="h-11 min-w-0 flex-1 rounded-md bg-[#090b07] px-4 text-[#f4f7f0] placeholder:text-[#8f978a]"
        />
        <button type="submit" disabled={opening} className="h-11 px-5 rounded-md border-2 border-[#090b07] font-bold cursor-pointer hover:bg-[#090b07] hover:text-[#c4ff29]">
          {opening ? "Opening chat…" : "Ask Kuber"}
        </button>
      </div>
    </form>
  );
}
