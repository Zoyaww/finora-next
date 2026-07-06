"use client";

import { useEffect, useState } from "react";

import Modal from "@/components/ui/Modal";
import type {
  AccountItem,
  IconName,
  Transaction,
  TransactionType,
} from "@/types/finance";

const expenseCategories = [
  "Makanan",
  "Transportasi",
  "Belanja",
  "Tagihan",
  "Pendidikan",
  "Kesehatan",
  "Hiburan",
  "Lainnya",
];

const incomeCategories = [
  "Gaji",
  "Freelance",
  "Bonus",
  "Penjualan",
  "Hadiah",
  "Lainnya",
];

function getIcon(category: string, type: TransactionType): IconName {
  if (type === "income") {
    return category === "Freelance" ? "sparkles" : "building";
  }

  const map: Record<string, IconName> = {
    Makanan: "utensils",
    Transportasi: "car",
    Belanja: "shopping",
    Tagihan: "credit-card",
  };

  return map[category] ?? "receipt";
}

export default function TransactionModal({
  open,
  accounts,
  onClose,
  onSubmit,
}: {
  open: boolean;
  accounts: AccountItem[];
  onClose: () => void;
  onSubmit: (transaction: Transaction) => void;
}) {
  const [type, setType] = useState<TransactionType>("expense");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Makanan");
  const [accountId, setAccountId] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setAccountId(accounts[0]?.id ?? "");
    setDate(new Date().toISOString().slice(0, 10));
  }, [open, accounts]);

  const categories = type === "income" ? incomeCategories : expenseCategories;

  function changeType(nextType: TransactionType) {
    setType(nextType);
    setCategory(nextType === "income" ? "Gaji" : "Makanan");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericAmount = Number(amount);

    if (!name.trim() || numericAmount <= 0 || !accountId || !date) {
      setError("Lengkapi nama, nominal, rekening, dan tanggal transaksi.");
      return;
    }

    onSubmit({
      id: `trx-${Date.now()}`,
      name: name.trim(),
      category,
      amount: numericAmount,
      type,
      accountId,
      date,
      note: note.trim(),
      iconName: getIcon(category, type),
      iconClass:
        type === "income"
          ? "bg-emerald-50 text-emerald-600"
          : "bg-rose-50 text-rose-600",
    });

    setName("");
    setAmount("");
    setNote("");
    setError("");
    onClose();
  }

  return (
    <Modal
      open={open}
      title="Tambah Transaksi"
      description="Transaksi baru langsung memperbarui saldo dan ringkasan dashboard."
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-5">
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
          <button
            type="button"
            onClick={() => changeType("expense")}
            className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
              type === "expense"
                ? "bg-white text-rose-600 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Pengeluaran
          </button>
          <button
            type="button"
            onClick={() => changeType("income")}
            className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
              type === "income"
                ? "bg-white text-emerald-600 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Pemasukan
          </button>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Nama transaksi
          </span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={type === "income" ? "Contoh: Gaji bulanan" : "Contoh: Makan siang"}
            className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Nominal
            </span>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="0"
              className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Kategori
            </span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Rekening
            </span>
            <select
              value={accountId}
              onChange={(event) => setAccountId(event.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            >
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Tanggal
            </span>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Catatan opsional
          </span>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            placeholder="Tambahkan keterangan transaksi..."
            className="w-full resize-none rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </label>

        {error && (
          <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
            {error}
          </p>
        )}

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="h-12 flex-1 rounded-2xl border border-slate-200 text-sm font-semibold text-slate-600"
          >
            Batal
          </button>
          <button
            type="submit"
            className="h-12 flex-1 rounded-2xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
          >
            Simpan Transaksi
          </button>
        </div>
      </form>
    </Modal>
  );
}
