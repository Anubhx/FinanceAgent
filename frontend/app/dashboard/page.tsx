"use client";

import React, { useEffect, useState } from "react";
import TransactionTable from "@/components/TransactionTable";
import axios from "axios";
import { rupees } from "@/components/format";
import { useAuth } from "@clerk/nextjs";

interface Transaction {
  date: string;
  name: string;
  amount: number;
  category: string;
}

export default function DashboardPage() {
  const { userId, getToken } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (userId) {
      fetchData();
    }
  }, [userId]);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/transactions`, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      setTransactions(response.data);
      setHasError(false);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const totalExpense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  const totalIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const categories = Array.from(new Set(transactions.map((t) => t.category)))
    .map((name) => ({
      name,
      amount: transactions
        .filter((t) => t.category === name && t.amount < 0)
        .reduce((acc, t) => acc + Math.abs(t.amount), 0),
    }))
    .filter((c) => c.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const ready = !isLoading && !hasError;

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-muted">ledger overview</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.03em]">Dashboard</h1>
        </div>
        <button
          type="button"
          onClick={fetchData}
          className="h-9 px-4 rounded-md border border-rule bg-sheet text-sm font-semibold hover:bg-accent-soft whitespace-nowrap cursor-pointer"
        >
          Refresh
        </button>
      </div>

      <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 bg-sheet border border-rule rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-rule">
        {[
          { label: "Spent", value: totalExpense, tone: "text-debit" },
          { label: "Received", value: totalIncome, tone: "text-credit" },
          { label: "Net", value: totalIncome - totalExpense, tone: "text-ink" },
        ].map((s) => (
          <div key={s.label} className="px-5 py-4">
            <dt className="font-mono text-xs text-muted">{s.label}</dt>
            <dd className={`mt-1 text-2xl font-bold figures ${s.tone}`}>
              {ready ? rupees(s.value) : "--"}
            </dd>
          </div>
        ))}
      </dl>

      {hasError && (
        <p role="alert" className="mt-4 rounded-xl border border-rule border-l-4 border-l-debit bg-sheet px-4 py-3 text-sm">
          <strong className="text-debit">Could not load transactions.</strong> Check that the Kuber API is running, then select Refresh.
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-8 items-start">
        <section>
          <h2 className="mb-3 font-semibold tracking-tight">Recent transactions</h2>
          {isLoading ? (
            <p role="status" className="bg-sheet border border-rule rounded-2xl py-14 text-center text-sm text-muted">
              Loading transactions...
            </p>
          ) : hasError ? null : (
            <TransactionTable transactions={transactions} />
          )}
        </section>

        <section className="rounded-2xl border border-rule bg-sheet p-5">
          <h2 className="mb-4 font-semibold tracking-tight">Spending by category</h2>
          {ready && categories.length > 0 ? (
            <ul className="space-y-3.5">
              {categories.map((c) => (
                <li key={c.name}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span>{c.name}</span>
                    <span className="font-mono text-xs font-semibold figures">{rupees(c.amount)}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-accent-soft" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${(c.amount / totalExpense) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Nothing to break down yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}
