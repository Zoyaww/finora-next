"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Goal,
} from "lucide-react";

import AccountModal from "@/components/forms/AccountModal";
import TransactionModal from "@/components/forms/TransactionModal";
import AccountsCard from "@/components/dashboard/AccountsCard";
import BalanceCard from "@/components/dashboard/BalanceCard";
import BudgetCard from "@/components/dashboard/BudgetCard";
import CashFlowChart from "@/components/dashboard/CashFlowChart";
import ExpenseChart from "@/components/dashboard/ExpenseChart";
import SummaryCard from "@/components/dashboard/SummaryCard";
import TransactionsCard from "@/components/dashboard/TransactionsCard";
import Header from "@/components/layout/Header";
import MobileNavigation from "@/components/layout/MobileNavigation";
import Sidebar from "@/components/layout/Sidebar";
import AccountsPage from "@/components/pages/AccountsPage";
import BudgetPage from "@/components/pages/BudgetPage";
import ReportsPage from "@/components/pages/ReportsPage";
import SavingsPage from "@/components/pages/SavingsPage";
import SettingsPage from "@/components/pages/SettingsPage";
import TransactionsPage from "@/components/pages/TransactionsPage";
import Toast from "@/components/ui/Toast";
import {
  initialAccounts,
  initialBudgets,
  initialSavingGoals,
  initialSettings,
  initialTransactions,
} from "@/data/dashboard";
import { formatCurrency } from "@/lib/format";
import type {
  AccountItem,
  AppSettings,
  BudgetItem,
  SavingGoal,
  Transaction,
} from "@/types/finance";

const storageKeys = {
  transactions: "finora-transactions",
  accounts: "finora-accounts",
  budgets: "finora-budgets",
  goals: "finora-goals",
  settings: "finora-settings",
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function DashboardPage() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [transactionModalOpen, setTransactionModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [accounts, setAccounts] = useState<AccountItem[]>(initialAccounts);
  const [budgets, setBudgets] = useState<BudgetItem[]>(initialBudgets);
  const [goals, setGoals] = useState<SavingGoal[]>(initialSavingGoals);
  const [settings, setSettings] = useState<AppSettings>(initialSettings);

  useEffect(() => {
    setTransactions(readStorage(storageKeys.transactions, initialTransactions));
    setAccounts(readStorage(storageKeys.accounts, initialAccounts));
    setBudgets(readStorage(storageKeys.budgets, initialBudgets));
    setGoals(readStorage(storageKeys.goals, initialSavingGoals));
    setSettings(readStorage(storageKeys.settings, initialSettings));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(storageKeys.transactions, JSON.stringify(transactions));
    window.localStorage.setItem(storageKeys.accounts, JSON.stringify(accounts));
    window.localStorage.setItem(storageKeys.budgets, JSON.stringify(budgets));
    window.localStorage.setItem(storageKeys.goals, JSON.stringify(goals));
    window.localStorage.setItem(storageKeys.settings, JSON.stringify(settings));
  }, [hydrated, transactions, accounts, budgets, goals, settings]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredTransactions = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return transactions;
    return transactions.filter((item) =>
      [item.name, item.category, item.note]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword)),
    );
  }, [search, transactions]);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);
  const totalBalance = accounts.reduce((sum, item) => sum + item.balance, 0);
  const saving = Math.max(income - expense, 0);

  function addTransaction(transaction: Transaction) {
    const selectedAccount = accounts.find((item) => item.id === transaction.accountId);
    if (!selectedAccount) return;

    if (transaction.type === "expense" && selectedAccount.balance < transaction.amount) {
      setToast("Saldo rekening tidak cukup untuk transaksi ini.");
      return;
    }

    setTransactions((current) => [transaction, ...current]);
    setAccounts((current) =>
      current.map((account) =>
        account.id === transaction.accountId
          ? {
              ...account,
              balance:
                transaction.type === "income"
                  ? account.balance + transaction.amount
                  : account.balance - transaction.amount,
            }
          : account,
      ),
    );
    setToast("Transaksi berhasil ditambahkan.");
  }

  function deleteTransaction(transaction: Transaction) {
    setTransactions((current) =>
      current.filter((item) => item.id !== transaction.id),
    );
    setAccounts((current) =>
      current.map((account) =>
        account.id === transaction.accountId
          ? {
              ...account,
              balance:
                transaction.type === "income"
                  ? account.balance - transaction.amount
                  : account.balance + transaction.amount,
            }
          : account,
      ),
    );
    setToast("Transaksi dihapus dan saldo dikembalikan.");
  }

  function addAccount(account: AccountItem) {
    setAccounts((current) => [...current, account]);
    setToast("Rekening baru berhasil ditambahkan.");
  }

  function updateBudget(id: string, limit: number) {
    if (limit <= 0) return;
    setBudgets((current) =>
      current.map((item) => (item.id === id ? { ...item, limit } : item)),
    );
    setToast("Batas anggaran berhasil diperbarui.");
  }

  function depositGoal(id: string, amount: number) {
    setGoals((current) =>
      current.map((goal) =>
        goal.id === id
          ? { ...goal, saved: Math.min(goal.saved + amount, goal.target) }
          : goal,
      ),
    );
    setToast("Setoran target tabungan berhasil ditambahkan.");
  }

  function resetData() {
    setTransactions(initialTransactions);
    setAccounts(initialAccounts);
    setBudgets(initialBudgets);
    setGoals(initialSavingGoals);
    setSettings(initialSettings);
    setSearch("");
    setToast("Data contoh berhasil dikembalikan.");
  }

  function dashboardContent() {
    return (
      <>
        <section className="mb-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-1 text-sm font-medium text-slate-400">
                Selamat datang kembali,
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Muhammad Abdul Hamid
              </h1>
            </div>

            <button className="flex w-fit items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm">
              <CalendarDays size={17} />
              Juli 2026
              <ChevronDown size={16} />
            </button>
          </div>
        </section>

        <section className="mb-6 grid gap-5 xl:grid-cols-[1.05fr_1.95fr]">
          <BalanceCard totalBalance={totalBalance} income={income} expense={expense} />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <SummaryCard
              title="Pemasukan"
              value={formatCurrency(income)}
              description="Berdasarkan transaksi tersimpan"
              icon={ArrowDownLeft}
              trend="Aktif"
              trendType="up"
              iconClass="bg-emerald-50 text-emerald-600"
            />
            <SummaryCard
              title="Pengeluaran"
              value={formatCurrency(expense)}
              description="Berdasarkan transaksi tersimpan"
              icon={ArrowUpRight}
              trend="Terkini"
              trendType="down"
              iconClass="bg-rose-50 text-rose-600"
            />
            <SummaryCard
              title="Sisa Arus Kas"
              value={formatCurrency(saving)}
              description="Pemasukan dikurangi pengeluaran"
              icon={Goal}
              trend="Aman"
              trendType="up"
              iconClass="bg-blue-50 text-blue-600"
            />
          </div>
        </section>

        <section className="mb-6 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
          <CashFlowChart />
          <ExpenseChart transactions={transactions} />
        </section>

        <section className="mb-6 grid gap-5 xl:grid-cols-[1.25fr_1fr]">
          <BudgetCard
            budgets={budgets}
            transactions={transactions}
            onViewAll={() => setActiveMenu("Anggaran")}
          />
          <AccountsCard
            accounts={accounts}
            onAdd={() => setAccountModalOpen(true)}
            onViewAll={() => setActiveMenu("Rekening")}
          />
        </section>

        <TransactionsCard
          transactions={filteredTransactions}
          onViewAll={() => setActiveMenu("Transaksi")}
        />
      </>
    );
  }

  function pageContent() {
    switch (activeMenu) {
      case "Transaksi":
        return (
          <TransactionsPage
            transactions={filteredTransactions}
            accounts={accounts}
            search={search}
            onSearchChange={setSearch}
            onAdd={() => setTransactionModalOpen(true)}
            onDelete={deleteTransaction}
          />
        );
      case "Rekening":
        return (
          <AccountsPage
            accounts={accounts}
            onAdd={() => setAccountModalOpen(true)}
          />
        );
      case "Anggaran":
        return (
          <BudgetPage
            budgets={budgets}
            transactions={transactions}
            onUpdateLimit={updateBudget}
          />
        );
      case "Target Tabungan":
        return <SavingsPage goals={goals} onDeposit={depositGoal} />;
      case "Laporan":
        return <ReportsPage transactions={transactions} />;
      case "Pengaturan":
        return (
          <SettingsPage
            settings={settings}
            onSettingsChange={setSettings}
            onReset={resetData}
          />
        );
      default:
        return dashboardContent();
    }
  }

  return (
    <main className="min-h-screen">
      <Sidebar
        activeMenu={activeMenu}
        mobileOpen={mobileOpen}
        onMenuChange={setActiveMenu}
        onMobileOpenChange={setMobileOpen}
      />

      <section className="min-h-screen pb-28 lg:ml-[280px] lg:pb-10">
        <Header
          activeMenu={activeMenu}
          search={search}
          notificationOpen={notificationOpen}
          onSearchChange={setSearch}
          onOpenSidebar={() => setMobileOpen(true)}
          onAddTransaction={() => setTransactionModalOpen(true)}
          onToggleNotifications={() => setNotificationOpen((current) => !current)}
        />

        <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
          {pageContent()}
        </div>
      </section>

      <MobileNavigation
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        onAddTransaction={() => setTransactionModalOpen(true)}
      />

      <TransactionModal
        open={transactionModalOpen}
        accounts={accounts}
        onClose={() => setTransactionModalOpen(false)}
        onSubmit={addTransaction}
      />

      <AccountModal
        open={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        onSubmit={addAccount}
      />

      <Toast message={toast} />
    </main>
  );
}
