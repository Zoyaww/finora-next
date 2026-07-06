"use client";

import type { AppSettings } from "@/types/finance";

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 rounded-full transition ${
        checked ? "bg-blue-600" : "bg-slate-200"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

export default function SettingsPage({
  settings,
  onSettingsChange,
  onReset,
}: {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Pengaturan</h1>
        <p className="mt-1 text-sm text-slate-400">
          Atur preferensi dasar aplikasi Finora.
        </p>
      </div>

      <article className="rounded-[28px] bg-white p-6 shadow-[0_12px_40px_rgba(30,41,59,0.05)]">
        <div className="divide-y divide-slate-100">
          {[
            {
              key: "notifications" as const,
              title: "Notifikasi aplikasi",
              description: "Tampilkan pengingat anggaran dan transaksi.",
            },
            {
              key: "monthlyReminder" as const,
              title: "Pengingat bulanan",
              description: "Ingatkan untuk memeriksa laporan setiap akhir bulan.",
            },
            {
              key: "compactNumbers" as const,
              title: "Nominal ringkas",
              description: "Gunakan format seperti 1,5 jt pada tampilan tertentu.",
            },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between gap-5 py-5 first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">{item.description}</p>
              </div>
              <Toggle
                checked={settings[item.key]}
                onChange={(checked) =>
                  onSettingsChange({ ...settings, [item.key]: checked })
                }
              />
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-[28px] border border-rose-100 bg-rose-50 p-6">
        <h2 className="font-bold text-rose-700">Reset data contoh</h2>
        <p className="mt-1 text-sm leading-6 text-rose-600/80">
          Mengembalikan transaksi, rekening, anggaran, dan target tabungan ke data awal.
        </p>
        <button
          onClick={onReset}
          className="mt-4 rounded-2xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Reset Semua Data
        </button>
      </article>
    </div>
  );
}
