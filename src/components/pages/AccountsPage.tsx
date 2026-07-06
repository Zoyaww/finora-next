import { Plus } from "lucide-react";

import { formatCurrency } from "@/lib/format";
import { iconMap } from "@/lib/icons";
import type { AccountItem } from "@/types/finance";

export default function AccountsPage({
  accounts,
  onAdd,
}: {
  accounts: AccountItem[];
  onAdd: () => void;
}) {
  const total = accounts.reduce((sum, item) => sum + item.balance, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rekening Saya</h1>
          <p className="mt-1 text-sm text-slate-400">
            Total saldo seluruh rekening: {formatCurrency(total)}
          </p>
        </div>
        <button
          onClick={onAdd}
          className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-200"
        >
          <Plus size={18} />
          Tambah Rekening
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {accounts.map((account) => {
          const Icon = iconMap[account.iconName];
          return (
            <article
              key={account.id}
              className="rounded-[28px] border border-white/80 bg-white p-6 shadow-[0_12px_40px_rgba(30,41,59,0.05)]"
            >
              <div className="mb-8 flex items-start justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${account.iconClass}`}
                >
                  <Icon size={21} />
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-600">
                  Aktif
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-500">{account.name}</p>
              <p className="mt-1 text-xs text-slate-400">{account.number}</p>
              <p className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                {formatCurrency(account.balance)}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
