import { ChevronRight, Plus } from "lucide-react";

import { formatCurrency } from "@/lib/format";
import { iconMap } from "@/lib/icons";
import type { AccountItem } from "@/types/finance";

export default function AccountsCard({
  accounts,
  onAdd,
  onViewAll,
}: {
  accounts: AccountItem[];
  onAdd: () => void;
  onViewAll: () => void;
}) {
  return (
    <article className="rounded-[28px] border border-white/80 bg-white p-5 shadow-[0_12px_40px_rgba(30,41,59,0.05)] sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Rekening Saya</h3>
          <p className="mt-1 text-sm text-slate-400">Saldo dari semua rekening</p>
        </div>
        <button
          onClick={onAdd}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600"
        >
          <Plus size={17} />
        </button>
      </div>

      <div className="space-y-3">
        {accounts.slice(0, 3).map((account) => {
          const Icon = iconMap[account.iconName];
          return (
            <button
              key={account.id}
              onClick={onViewAll}
              className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 p-3.5 text-left transition hover:border-blue-100 hover:bg-blue-50/40"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${account.iconClass}`}
              >
                <Icon size={19} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">{account.name}</p>
                <p className="mt-0.5 text-xs text-slate-400">{account.number}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">
                  {formatCurrency(account.balance)}
                </p>
                <ChevronRight size={15} className="ml-auto mt-1 text-slate-300" />
              </div>
            </button>
          );
        })}
      </div>
    </article>
  );
}
