"use client";

import { Plus } from "lucide-react";

import { mobileNavigationItems } from "@/data/dashboard";

export default function MobileNavigation({
  activeMenu,
  onMenuChange,
  onAddTransaction,
}: {
  activeMenu: string;
  onMenuChange: (menu: string) => void;
  onAddTransaction: () => void;
}) {
  return (
    <>
      <button
        onClick={onAddTransaction}
        className="fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_15px_35px_rgba(37,99,235,0.4)] sm:hidden"
      >
        <Plus size={24} />
      </button>

      <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-[24px] border border-white/80 bg-white/90 p-2 shadow-[0_15px_50px_rgba(15,23,42,0.15)] backdrop-blur-xl lg:hidden">
        {mobileNavigationItems.map((item) => {
          const Icon = item.icon;
          const targetMenu =
            item.label === "Beranda"
              ? "Dashboard"
              : item.label === "Profil"
                ? "Pengaturan"
                : item.label;
          const active = activeMenu === targetMenu;

          return (
            <button
              key={item.label}
              onClick={() => onMenuChange(targetMenu)}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl py-2 text-[10px] font-semibold transition ${
                active ? "bg-blue-50 text-blue-600" : "text-slate-400"
              }`}
            >
              <Icon size={19} strokeWidth={2.2} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </>
  );
}
