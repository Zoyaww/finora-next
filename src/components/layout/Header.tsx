"use client";

import { Bell, Menu, Plus, Search, X } from "lucide-react";

import { todayLabel } from "@/lib/format";

export default function Header({
  activeMenu,
  search,
  notificationOpen,
  onSearchChange,
  onOpenSidebar,
  onAddTransaction,
  onToggleNotifications,
}: {
  activeMenu: string;
  search: string;
  notificationOpen: boolean;
  onSearchChange: (value: string) => void;
  onOpenSidebar: () => void;
  onAddTransaction: () => void;
  onToggleNotifications: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-[#f5f7fb]/85 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="relative mx-auto flex max-w-[1600px] items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSidebar}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm lg:hidden"
          >
            <Menu size={21} />
          </button>

          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {activeMenu}
            </h2>
            <p className="hidden text-xs capitalize text-slate-400 sm:block">
              {todayLabel()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:block">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              type="text"
              placeholder="Cari transaksi..."
              className="h-11 w-64 rounded-2xl border border-slate-200 bg-white pl-11 pr-10 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
            />
            {search && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            onClick={onToggleNotifications}
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600"
          >
            <Bell size={19} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
          </button>

          <button
            onClick={onAddTransaction}
            className="hidden h-11 items-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 sm:flex"
          >
            <Plus size={18} />
            Tambah Transaksi
          </button>
        </div>

        {notificationOpen && (
          <div className="absolute right-0 top-14 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-[24px] border border-slate-200 bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Notifikasi</h3>
              <button
                onClick={onToggleNotifications}
                className="text-slate-400"
              >
                <X size={17} />
              </button>
            </div>

            <div className="space-y-2">
              <div className="rounded-2xl bg-orange-50 p-3">
                <p className="text-sm font-semibold text-orange-700">
                  Anggaran belanja hampir habis
                </p>
                <p className="mt-1 text-xs leading-5 text-orange-600/80">
                  Penggunaan kategori Belanja sudah mendekati batas bulanan.
                </p>
              </div>
              <div className="rounded-2xl bg-blue-50 p-3">
                <p className="text-sm font-semibold text-blue-700">
                  Waktunya mencatat transaksi
                </p>
                <p className="mt-1 text-xs leading-5 text-blue-600/80">
                  Pastikan pengeluaran hari ini sudah dicatat.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
