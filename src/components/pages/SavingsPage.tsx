"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { formatCurrency, formatDate } from "@/lib/format";
import type { SavingGoal } from "@/types/finance";

export default function SavingsPage({
  goals,
  onDeposit,
}: {
  goals: SavingGoal[];
  onDeposit: (id: string, amount: number) => void;
}) {
  const [amounts, setAmounts] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Target Tabungan</h1>
        <p className="mt-1 text-sm text-slate-400">
          Tambahkan setoran dan pantau perkembangan setiap target.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {goals.map((goal) => {
          const percentage = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
          return (
            <article
              key={goal.id}
              className="rounded-[28px] border border-white/80 bg-white p-6 shadow-[0_12px_40px_rgba(30,41,59,0.05)]"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{goal.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Target selesai {formatDate(goal.deadline)}
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                  {percentage}%
                </span>
              </div>

              <p className="text-2xl font-bold text-slate-900">
                {formatCurrency(goal.saved)}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                dari {formatCurrency(goal.target)}
              </p>

              <div className="my-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="flex gap-3">
                <input
                  type="number"
                  min="1"
                  value={amounts[goal.id] ?? ""}
                  onChange={(event) =>
                    setAmounts((current) => ({
                      ...current,
                      [goal.id]: event.target.value,
                    }))
                  }
                  placeholder="Nominal setoran"
                  className="h-11 min-w-0 flex-1 rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
                <button
                  onClick={() => {
                    const amount = Number(amounts[goal.id] ?? 0);
                    if (amount > 0) {
                      onDeposit(goal.id, amount);
                      setAmounts((current) => ({ ...current, [goal.id]: "" }));
                    }
                  }}
                  className="flex h-11 items-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-semibold text-white"
                >
                  <Plus size={16} />
                  Setor
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
