import type {
  TransactionFilter,
  Transaction,
  TransactionSummary,
} from "../types/transactions";
import { api } from "./api";

export const getTransactions = async (
  filter?: Partial<TransactionFilter>
): Promise<Transaction[]> => {
  const response = await api.get<Transaction[]>("/transactions", {
    params: filter,
  });
  return response.data;
};

export const getTransactionsSummary = async (
  month: number,
  year: number
): Promise<TransactionSummary> => {
  const response = await api.get<TransactionSummary>("/transactions/summary", {
    params: {
      month: String(month), // Converte para string
      year: String(year), // Converte para string
    },
  });
  return response.data;
};
