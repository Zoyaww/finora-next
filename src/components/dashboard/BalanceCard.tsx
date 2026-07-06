import { ArrowDownLeft, ArrowUpRight, WalletCards } from "lucide-react";

import { formatCurrency } from "@/lib/format";

export default function BalanceCard({
  totalBalance,
  income,
  expense,
}: {
  totalBalance: number;
  income: number;
  expense: number;
}) {
  return (
    <article className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 p-6 text-white shadow-[0_22px_60px_rgba(37,99,235,0.28)] sm:p-7">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10" />
      <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-indigo-400/20" />

      <div className="relative">
        <div className="mb-10 flex items-start justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-100">Total Saldo</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {formatCurrency(totalBalance)}
            </h2>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
            <WalletCards size={21} />
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-blue-100">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-200">
                <ArrowDownLeft size={13} />
              </span>
              Pemasukan
            </div>
            <p className="font-semibold">{formatCurrency(income)}</p>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-blue-100">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-400/20 text-rose-200">
                <ArrowUpRight size={13} />
              </span>
              Pengeluaran
            </div>
            <p className="font-semibold">{formatCurrency(expense)}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
