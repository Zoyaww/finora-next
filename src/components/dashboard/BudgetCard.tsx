import { ChevronRight } from "lucide-react";

import { iconMap } from "@/lib/icons";
import { formatCurrency } from "@/lib/format";
import type { BudgetItem, Transaction } from "@/types/finance";

export default function BudgetCard({
  budgets,
  transactions,
  onViewAll,
}: {
  budgets: BudgetItem[];
  transactions: Transaction[];
  onViewAll: () => void;
}) {
  return (
    <article className="rounded-[28px] border border-white/80 bg-white p-5 shadow-[0_12px_40px_rgba(30,41,59,0.05)] sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Anggaran Bulanan</h3>
          <p className="mt-1 text-sm text-slate-400">Pantau penggunaan anggaranmu</p>
        </div>
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-xs font-semibold text-blue-600"
        >
          Lihat semua
          <ChevronRight size={15} />
        </button>
      </div>

      <div className="space-y-5">
        {budgets.slice(0, 3).map((item) => {
          const Icon = iconMap[item.iconName];
          const used = transactions
            .filter(
              (transaction) =>
                transaction.type === "expense" && transaction.category === item.name,
            )
            .reduce((total, transaction) => total + transaction.amount, 0);
          const percentage = Math.min(Math.round((used / item.limit) * 100), 100);

          return (
            <div key={item.id}>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ${item.iconClass}`}
                  >
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {formatCurrency(used)} dari {formatCurrency(item.limit)}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-700">{percentage}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${item.className}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
