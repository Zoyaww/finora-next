import { ChevronRight } from "lucide-react";

import { formatCurrency, formatDate } from "@/lib/format";
import { iconMap } from "@/lib/icons";
import type { Transaction } from "@/types/finance";

export default function TransactionsCard({
  transactions,
  onViewAll,
}: {
  transactions: Transaction[];
  onViewAll: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_12px_40px_rgba(30,41,59,0.05)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Transaksi Terbaru</h3>
          <p className="mt-1 text-sm text-slate-400">Aktivitas keuangan terakhir</p>
        </div>
        <button
          onClick={onViewAll}
          className="flex items-center gap-1 text-xs font-semibold text-blue-600"
        >
          Lihat semua
          <ChevronRight size={15} />
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {transactions.slice(0, 5).map((transaction) => {
          const Icon = iconMap[transaction.iconName];
          return (
            <div
              key={transaction.id}
              className="flex items-center gap-3 px-5 py-4 transition hover:bg-slate-50/70 sm:px-6"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${transaction.iconClass}`}
              >
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {transaction.name}
                </p>
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                  <span>{transaction.category}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>{formatDate(transaction.date)}</span>
                </div>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-bold ${
                    transaction.type === "income"
                      ? "text-emerald-600"
                      : "text-slate-800"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {formatCurrency(transaction.amount)}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">Berhasil</p>
              </div>
            </div>
          );
        })}

        {!transactions.length && (
          <div className="px-6 py-12 text-center text-sm text-slate-400">
            Transaksi tidak ditemukan.
          </div>
        )}
      </div>
    </article>
  );
}
