export type IconName =
  | "building"
  | "utensils"
  | "shopping"
  | "sparkles"
  | "credit-card"
  | "landmark"
  | "wallet"
  | "car"
  | "receipt"
  | "goal";

export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: TransactionType;
  accountId: string;
  note?: string;
  iconName: IconName;
  iconClass: string;
};

export type BudgetItem = {
  id: string;
  name: string;
  iconName: IconName;
  limit: number;
  className: string;
  iconClass: string;
};

export type AccountItem = {
  id: string;
  name: string;
  number: string;
  balance: number;
  iconName: IconName;
  iconClass: string;
};

export type ExpenseItem = {
  name: string;
  value: number;
  color: string;
};

export type CashFlowItem = {
  month: string;
  income: number;
  expense: number;
};

export type SavingGoal = {
  id: string;
  name: string;
  target: number;
  saved: number;
  deadline: string;
};

export type AppSettings = {
  notifications: boolean;
  monthlyReminder: boolean;
  compactNumbers: boolean;
};
