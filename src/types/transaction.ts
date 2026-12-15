export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  title: string;
  categoryId: string;
  type: TransactionType;
  amount: number;
  date: string;
}
