import { ArrowDownLeft, ArrowUpRight, PiggyBank } from "lucide-react";

import { formatCurrency } from "@/lib/format";
import type { Transaction } from "@/types/finance";

export default function ReportsPage({ transactions }: { transactions: Transaction[] }) {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);
  const remaining = income - expense;
  const grouped = transactions.reduce<Record<string, number>>((result, item) => {
    if (item.type === "expense") {
      result[item.category] = (result[item.category] ?? 0) + item.amount;
    }
    return result;
  }, {});
  const topCategories = Object.entries(grouped).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Laporan Keuangan</h1>
        <p className="mt-1 text-sm text-slate-400">
          Ringkasan otomatis berdasarkan transaksi yang tersimpan.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total Pemasukan", value: income, icon: ArrowDownLeft, className: "bg-emerald-50 text-emerald-600" },
          { label: "Total Pengeluaran", value: expense, icon: ArrowUpRight, className: "bg-rose-50 text-rose-600" },
          { label: "Sisa Arus Kas", value: remaining, icon: PiggyBank, className: "bg-blue-50 text-blue-600" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.label}
              className="rounded-[26px] bg-white p-5 shadow-[0_12px_40px_rgba(30,41,59,0.05)]"
            >
              <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-2xl ${item.className}`}>
                <Icon size={20} />
              </span>
              <p className="text-sm text-slate-400">{item.label}</p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                {formatCurrency(item.value)}
              </p>
            </article>
          );
        })}
      </div>

      <article className="rounded-[28px] bg-white p-6 shadow-[0_12px_40px_rgba(30,41,59,0.05)]">
        <h2 className="text-lg font-bold text-slate-900">Kategori Pengeluaran Terbesar</h2>
        <div className="mt-5 space-y-4">
          {topCategories.map(([name, value], index) => (
            <div key={name} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-500">
                  {index + 1}
                </span>
                <span className="text-sm font-semibold text-slate-700">{name}</span>
              </div>
              <span className="text-sm font-bold text-slate-900">
                {formatCurrency(value)}
              </span>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
