"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cashFlowData } from "@/data/dashboard";
import {
  formatCompactCurrency,
  formatCurrency,
} from "@/lib/format";

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  label?: string;
}) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-xl">
      <p className="mb-2 text-xs font-semibold text-slate-500">{label}</p>

      <div className="space-y-1.5">
        {payload.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-6 text-xs"
          >
            <span className="capitalize text-slate-500">
              {item.name === "income" ? "Pemasukan" : "Pengeluaran"}
            </span>
            <span className="font-semibold text-slate-900">
              {formatCurrency(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CashFlowChart() {
  const [period, setPeriod] = useState("7 Bulan");

  return (
    <article className="rounded-[28px] border border-white/80 bg-white p-5 shadow-[0_12px_40px_rgba(30,41,59,0.05)] sm:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Arus Kas</h3>
          <p className="mt-1 text-sm text-slate-400">
            Perbandingan pemasukan dan pengeluaran
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-4 text-xs font-medium text-slate-500 sm:flex">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              Pemasukan
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
              Pengeluaran
            </span>
          </div>

          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 outline-none"
          >
            <option>7 Bulan</option>
            <option>6 Bulan</option>
            <option>3 Bulan</option>
          </select>
        </div>
      </div>

      <div className="h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={cashFlowData}
            margin={{
              top: 10,
              right: 5,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="incomeGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#3b82f6"
                  stopOpacity={0.28}
                />
                <stop
                  offset="95%"
                  stopColor="#3b82f6"
                  stopOpacity={0}
                />
              </linearGradient>

              <linearGradient
                id="expenseGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#a78bfa"
                  stopOpacity={0.22}
                />
                <stop
                  offset="95%"
                  stopColor="#a78bfa"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="#eef2f7"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              tickFormatter={formatCompactCurrency}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: "#cbd5e1",
                strokeDasharray: "4 4",
              }}
            />

            <Area
              type="monotone"
              dataKey="income"
              stroke="#3b82f6"
              strokeWidth={3}
              fill="url(#incomeGradient)"
              activeDot={{
                r: 5,
                strokeWidth: 3,
                stroke: "#ffffff",
              }}
            />

            <Area
              type="monotone"
              dataKey="expense"
              stroke="#a78bfa"
              strokeWidth={3}
              fill="url(#expenseGradient)"
              activeDot={{
                r: 5,
                strokeWidth: 3,
                stroke: "#ffffff",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
