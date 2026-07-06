"use client";

import { Plus, Search, Trash2 } from "lucide-react";

import { formatCurrency, formatDate } from "@/lib/format";
import { iconMap } from "@/lib/icons";
import type { AccountItem, Transaction } from "@/types/finance";

export default function TransactionsPage({
  transactions,
  accounts,
  search,
  onSearchChange,
  onAdd,
  onDelete,
}: {
  transactions: Transaction[];
  accounts: AccountItem[];
  search: string;
  onSearchChange: (value: string) => void;
  onAdd: () => void;
  onDelete: (transaction: Transaction) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Semua Transaksi</h1>
          <p className="mt-1 text-sm text-slate-400">
            Kelola pemasukan dan pengeluaran dalam satu tempat.
          </p>
        </div>
        <button
          onClick={onAdd}
          className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-200"
        >
          <Plus size={18} />
          Tambah Transaksi
        </button>
      </div>

      <div className="relative md:hidden">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Cari transaksi..."
          className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none"
        />
      </div>

      <section className="overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_12px_40px_rgba(30,41,59,0.05)]">
        <div className="divide-y divide-slate-100">
          {transactions.map((transaction) => {
            const Icon = iconMap[transaction.iconName];
            const account = accounts.find((item) => item.id === transaction.accountId);

            return (
              <div
                key={transaction.id}
                className="flex items-center gap-3 px-5 py-4 sm:px-6"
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
                  <p className="mt-1 text-xs text-slate-400">
                    {transaction.category} · {account?.name ?? "Rekening"} · {formatDate(transaction.date)}
                  </p>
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
                  <button
                    onClick={() => onDelete(transaction)}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-rose-500"
                  >
                    <Trash2 size={12} />
                    Hapus
                  </button>
                </div>
              </div>
            );
          })}

          {!transactions.length && (
            <div className="px-6 py-16 text-center text-sm text-slate-400">
              Tidak ada transaksi yang sesuai pencarian.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
