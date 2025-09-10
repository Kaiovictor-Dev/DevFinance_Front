import type { Category, CategorySummary } from "./category";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  userId: string;
  description: string;
  amount: number;
  date: string | Date;
  type: TransactionType;
  category: Category;
  updatedAt: string | Date;
  createdAt: string | Date;
}

export interface TransactionFilter {
  year: number;
  month: number;
  categoryId?: string;
  type?: TransactionType;
}

export interface TransactionSummary {
  totalExpenses: number;
  totalIncomes: number;
  balance: number;
  expensesByCategory: CategorySummary[];
}

export interface MonthlyItem {
  name: string;
  expenses: number;
  income: number;
}

export interface CreateTransactionDTO {
  description: string;
  amount: number;
  date: string | Date;
  type: TransactionType;
  categoryId: string;
}
