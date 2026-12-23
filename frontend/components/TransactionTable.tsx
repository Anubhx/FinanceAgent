"use client";

import React from "react";
import Link from "next/link";
import { rupees } from "@/components/format";

interface Transaction {
  date: string;
  name: string;
  amount: number;
  category: string;
}

export default function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-sheet border border-rule rounded-2xl py-14 px-5 text-center">
        <p className="font-medium">No transactions yet</p>
        <p className="mt-1 text-sm text-muted">
          <Link href="/upload" className="text-accent underline underline-offset-2">Upload a statement</Link> to fill this ledger.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-sheet border border-rule rounded-2xl" tabIndex={0} role="region" aria-label="Transactions">
      <table className="w-full text-left text-sm">
        <thead className="text-muted">
          <tr className="border-b border-rule">
            <th scope="col" className="px-4 py-3 font-mono text-xs font-medium">Date</th>
            <th scope="col" className="px-4 py-3 font-mono text-xs font-medium">Description</th>
            <th scope="col" className="hidden sm:table-cell px-4 py-3 font-mono text-xs font-medium">Category</th>
            <th scope="col" className="px-4 py-3 font-mono text-xs font-medium text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {transactions.map((t, i) => (
            <tr key={i} className="hover:bg-accent-soft/60">
              <td className="px-3 sm:px-4 py-3 text-muted sm:whitespace-nowrap font-mono text-xs figures">{t.date}</td>
              <td className="px-4 py-3">
                <div className="font-medium">{t.name}</div>
                <div className="sm:hidden text-xs text-muted">{t.category}</div>
              </td>
              <td className="hidden sm:table-cell px-4 py-3 text-muted">{t.category}</td>
              <td className={`px-4 py-3 text-right font-mono font-semibold whitespace-nowrap figures ${t.amount < 0 ? "text-debit" : "text-credit"}`}>
                {t.amount > 0 ? "+" : ""}{rupees(t.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
