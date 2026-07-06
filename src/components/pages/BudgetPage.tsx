"use client";

import { Save } from "lucide-react";

import { formatCurrency } from "@/lib/format";
import { iconMap } from "@/lib/icons";
import type { BudgetItem, Transaction } from "@/types/finance";

export default function BudgetPage({
  budgets,
  transactions,
  onUpdateLimit,
}: {
  budgets: BudgetItem[];
  transactions: Transaction[];
  onUpdateLimit: (id: string, limit: number) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Anggaran Bulanan</h1>
        <p className="mt-1 text-sm text-slate-400">
          Ubah batas anggaran, lalu tekan tombol simpan pada kategori terkait.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {budgets.map((budget) => {
          const Icon = iconMap[budget.iconName];
          const used = transactions
            .filter(
              (item) => item.type === "expense" && item.category === budget.name,
            )
            .reduce((sum, item) => sum + item.amount, 0);
          const percentage = Math.min(Math.round((used / budget.limit) * 100), 100);

          return (
            <article
              key={budget.id}
              className="rounded-[28px] border border-white/80 bg-white p-6 shadow-[0_12px_40px_rgba(30,41,59,0.05)]"
            >
              <div className="mb-5 flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${budget.iconClass}`}
                >
                  <Icon size={19} />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{budget.name}</h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Terpakai {formatCurrency(used)}
                  </p>
                </div>
              </div>

              <div className="mb-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${budget.className}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="flex items-end gap-3">
                <label className="min-w-0 flex-1">
                  <span className="mb-2 block text-xs font-semibold text-slate-500">
                    Batas anggaran
                  </span>
                  <input
                    type="number"
                    min="1"
                    defaultValue={budget.limit}
                    id={`limit-${budget.id}`}
                    className="h-11 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                  />
                </label>
                <button
                  onClick={() => {
                    const input = document.getElementById(
                      `limit-${budget.id}`,
                    ) as HTMLInputElement | null;
                    onUpdateLimit(budget.id, Number(input?.value ?? budget.limit));
                  }}
                  className="flex h-11 items-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-semibold text-white"
                >
                  <Save size={16} />
                  Simpan
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
