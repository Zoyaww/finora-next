"use client";

import {
  ArrowRight,
  CircleDollarSign,
  MoreHorizontal,
  Settings,
  Sparkles,
  X,
} from "lucide-react";

import { navigationItems } from "@/data/dashboard";

export default function Sidebar({
  activeMenu,
  mobileOpen,
  onMenuChange,
  onMobileOpenChange,
}: {
  activeMenu: string;
  mobileOpen: boolean;
  onMenuChange: (menu: string) => void;
  onMobileOpenChange: (open: boolean) => void;
}) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Tutup menu"
          onClick={() => onMobileOpenChange(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-slate-200/70 bg-white px-5 py-6 transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-2">
          <button
            onClick={() => onMenuChange("Dashboard")}
            className="flex items-center gap-3 text-left"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
              <CircleDollarSign size={23} />
            </span>
            <span>
              <span className="block text-xl font-bold tracking-tight text-slate-900">
                Finora
              </span>
              <span className="block text-xs font-medium text-slate-400">
                Personal Finance
              </span>
            </span>
          </button>

          <button
            onClick={() => onMobileOpenChange(false)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-1.5">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Menu utama
          </p>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const active = activeMenu === item.label;

            return (
              <button
                key={item.label}
                onClick={() => {
                  onMenuChange(item.label);
                  onMobileOpenChange(false);
                }}
                className={`group flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                    active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "bg-slate-100 text-slate-500 group-hover:bg-white"
                  }`}
                >
                  <Icon size={18} strokeWidth={2.2} />
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto">
          <button
            onClick={() => onMenuChange("Laporan")}
            className="mb-5 w-full rounded-[24px] bg-slate-950 p-5 text-left text-white"
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
              <Sparkles size={19} />
            </span>
            <span className="mb-1 block text-sm font-semibold">
              Ringkasan Pintar
            </span>
            <span className="mb-4 block text-xs leading-5 text-slate-300">
              Pengeluaranmu lebih hemat 8% dibandingkan bulan lalu.
            </span>
            <span className="flex items-center gap-2 text-xs font-semibold text-blue-300">
              Lihat analisis
              <ArrowRight size={14} />
            </span>
          </button>

          <button
            onClick={() => onMenuChange("Pengaturan")}
            className="flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100">
              <Settings size={18} />
            </span>
            Pengaturan
          </button>

          <button
            onClick={() => onMenuChange("Pengaturan")}
            className="mt-4 flex w-full items-center gap-3 border-t border-slate-100 px-2 pt-5 text-left"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
              MH
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-slate-900">
                Muhammad Hamid
              </span>
              <span className="block truncate text-xs text-slate-400">
                hamid@email.com
              </span>
            </span>
            <MoreHorizontal size={18} className="text-slate-400" />
          </button>
        </div>
      </aside>
    </>
  );
}
