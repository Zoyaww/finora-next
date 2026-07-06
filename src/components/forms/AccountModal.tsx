"use client";

import { useState } from "react";

import Modal from "@/components/ui/Modal";
import type { AccountItem } from "@/types/finance";

export default function AccountModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (account: AccountItem) => void;
}) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [balance, setBalance] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || Number(balance) < 0) {
      setError("Nama rekening wajib diisi dan saldo tidak boleh negatif.");
      return;
    }

    onSubmit({
      id: `acc-${Date.now()}`,
      name: name.trim(),
      number: number.trim() || "Rekening baru",
      balance: Number(balance || 0),
      iconName: "landmark",
      iconClass: "bg-indigo-600 text-white",
    });

    setName("");
    setNumber("");
    setBalance("");
    setError("");
    onClose();
  }

  return (
    <Modal
      open={open}
      title="Tambah Rekening"
      description="Tambahkan bank, e-wallet, atau dompet tunai baru."
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Nama rekening
          </span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Contoh: Bank Mandiri"
            className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Nomor atau keterangan
          </span>
          <input
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            placeholder="Contoh: •••• 1234"
            className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Saldo awal
          </span>
          <input
            type="number"
            min="0"
            value={balance}
            onChange={(event) => setBalance(event.target.value)}
            placeholder="0"
            className="h-12 w-full rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </label>

        {error && (
          <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-12 flex-1 rounded-2xl border border-slate-200 text-sm font-semibold text-slate-600"
          >
            Batal
          </button>
          <button
            type="submit"
            className="h-12 flex-1 rounded-2xl bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-200"
          >
            Simpan Rekening
          </button>
        </div>
      </form>
    </Modal>
  );
}
