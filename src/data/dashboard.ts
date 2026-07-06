import {
  FileChartColumn,
  Goal,
  Grid2X2,
  ReceiptText,
  Settings,
  Target,
  WalletCards,
} from "lucide-react";

import type {
  AccountItem,
  AppSettings,
  BudgetItem,
  CashFlowItem,
  SavingGoal,
  Transaction,
} from "@/types/finance";

export const navigationItems = [
  { label: "Dashboard", icon: Grid2X2 },
  { label: "Transaksi", icon: ReceiptText },
  { label: "Rekening", icon: WalletCards },
  { label: "Anggaran", icon: Target },
  { label: "Target Tabungan", icon: Goal },
  { label: "Laporan", icon: FileChartColumn },
];

export const mobileNavigationItems = [
  { label: "Beranda", icon: Grid2X2 },
  { label: "Transaksi", icon: ReceiptText },
  { label: "Rekening", icon: WalletCards },
  { label: "Anggaran", icon: Target },
  { label: "Profil", icon: Settings },
];

export const initialCashFlowData: CashFlowItem[] = [
  { month: "Jan", income: 6200000, expense: 3900000 },
  { month: "Feb", income: 6800000, expense: 4250000 },
  { month: "Mar", income: 6400000, expense: 4700000 },
  { month: "Apr", income: 7500000, expense: 4400000 },
  { month: "Mei", income: 7200000, expense: 4850000 },
  { month: "Jun", income: 8200000, expense: 5100000 },
  { month: "Jul", income: 8250000, expense: 5350000 },
];

export const cashFlowData = initialCashFlowData;

export const initialTransactions: Transaction[] = [
  {
    id: "trx-1",
    name: "Gaji Bulanan",
    category: "Gaji",
    date: "2026-07-03",
    amount: 6500000,
    type: "income",
    accountId: "acc-bri",
    iconName: "building",
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    id: "trx-2",
    name: "Makan Siang",
    category: "Makanan",
    date: "2026-07-03",
    amount: 45000,
    type: "expense",
    accountId: "acc-cash",
    iconName: "utensils",
    iconClass: "bg-orange-50 text-orange-600",
  },
  {
    id: "trx-3",
    name: "Belanja Bulanan",
    category: "Belanja",
    date: "2026-07-02",
    amount: 425000,
    type: "expense",
    accountId: "acc-bri",
    iconName: "shopping",
    iconClass: "bg-violet-50 text-violet-600",
  },
  {
    id: "trx-4",
    name: "Freelance Website",
    category: "Freelance",
    date: "2026-07-01",
    amount: 1750000,
    type: "income",
    accountId: "acc-bsi",
    iconName: "sparkles",
    iconClass: "bg-blue-50 text-blue-600",
  },
  {
    id: "trx-5",
    name: "Tagihan Internet",
    category: "Tagihan",
    date: "2026-06-30",
    amount: 350000,
    type: "expense",
    accountId: "acc-bri",
    iconName: "credit-card",
    iconClass: "bg-rose-50 text-rose-600",
  },
];

export const initialBudgets: BudgetItem[] = [
  {
    id: "budget-food",
    name: "Makanan",
    iconName: "utensils",
    limit: 1000000,
    className: "bg-blue-500",
    iconClass: "bg-blue-50 text-blue-600",
  },
  {
    id: "budget-transport",
    name: "Transportasi",
    iconName: "car",
    limit: 500000,
    className: "bg-violet-500",
    iconClass: "bg-violet-50 text-violet-600",
  },
  {
    id: "budget-shopping",
    name: "Belanja",
    iconName: "shopping",
    limit: 700000,
    className: "bg-orange-500",
    iconClass: "bg-orange-50 text-orange-600",
  },
];

export const initialAccounts: AccountItem[] = [
  {
    id: "acc-bri",
    name: "Bank BRI",
    number: "•••• 8128",
    balance: 6250000,
    iconName: "landmark",
    iconClass: "bg-blue-600 text-white",
  },
  {
    id: "acc-bsi",
    name: "Bank BSI",
    number: "•••• 4201",
    balance: 2150000,
    iconName: "building",
    iconClass: "bg-emerald-600 text-white",
  },
  {
    id: "acc-cash",
    name: "Dompet Tunai",
    number: "Uang tunai",
    balance: 850000,
    iconName: "wallet",
    iconClass: "bg-slate-800 text-white",
  },
];

export const initialSavingGoals: SavingGoal[] = [
  {
    id: "goal-laptop",
    name: "Beli Laptop Baru",
    target: 15000000,
    saved: 6000000,
    deadline: "2027-12-31",
  },
  {
    id: "goal-emergency",
    name: "Dana Darurat",
    target: 10000000,
    saved: 3500000,
    deadline: "2027-06-30",
  },
];

export const initialSettings: AppSettings = {
  notifications: true,
  monthlyReminder: true,
  compactNumbers: false,
};
