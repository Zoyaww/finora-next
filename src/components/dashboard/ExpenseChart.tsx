"use client";

import { MoreHorizontal } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import type { Transaction } from "@/types/finance";
import { formatCompactCurrency } from "@/lib/format";

const colors = ["#3b82f6", "#8b5cf6", "#f59e0b", "#14b8a6", "#d1d5db"];

export default function ExpenseChart({ transactions }: { transactions: Transaction[] }) {
  const grouped = transactions
    .filter((item) => item.type === "expense")
    .reduce<Record<string, number>>((result, item) => {
      result[item.category] = (result[item.category] ?? 0) + item.amount;
      return result;
    }, {});

  const expenseData = Object.entries(grouped)
    .map(([name, value], index) => ({
      name,
      value,
      color: colors[index % colors.length],
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  const totalExpense = expenseData.reduce((total, item) => total + item.value, 0);

  return (
    <article className="rounded-[28px] border border-white/80 bg-white p-5 shadow-[0_12px_40px_rgba(30,41,59,0.05)] sm:p-6">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Pengeluaran</h3>
          <p className="mt-1 text-sm text-slate-400">Berdasarkan kategori</p>
        </div>
        <button className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-400">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {expenseData.length ? (
        <>
          <div className="relative mx-auto h-[180px] max-w-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={78}
                  paddingAngle={4}
                  stroke="none"
                >
                  {expenseData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-xs font-medium text-slate-400">Total</p>
              <p className="mt-1 text-lg font-bold text-slate-900">
                {formatCompactCurrency(totalExpense)}
              </p>
            </div>
          </div>

          <div className="mt-2 space-y-3">
            {expenseData.slice(0, 4).map((item) => {
              const percentage = Math.round((item.value / totalExpense) * 100);
              return (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs font-medium text-slate-500">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-700">
                    {percentage}%
                  </span>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex h-[270px] items-center justify-center text-sm text-slate-400">
          Belum ada pengeluaran.
        </div>
      )}
    </article>
  );
}
