import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";

type SummaryCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  trend: string;
  trendType: "up" | "down";
  iconClass: string;
};

export default function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendType,
  iconClass,
}: SummaryCardProps) {
  return (
    <article className="rounded-[26px] border border-white/80 bg-white p-5 shadow-[0_12px_40px_rgba(30,41,59,0.05)]">
      <div className="mb-5 flex items-start justify-between">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconClass}`}
        >
          <Icon size={20} strokeWidth={2.2} />
        </span>

        <span
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            trendType === "up"
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {trendType === "up" ? (
            <TrendingUp size={13} />
          ) : (
            <TrendingDown size={13} />
          )}
          {trend}
        </span>
      </div>

      <p className="mb-1 text-sm font-medium text-slate-400">{title}</p>
      <h3 className="text-[22px] font-bold tracking-tight text-slate-900">
        {value}
      </h3>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </article>
  );
}
