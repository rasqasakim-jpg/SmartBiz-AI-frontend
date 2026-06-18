import { api } from "@/lib/api";
import type { ApiResponse, Transaction } from "@/lib/types";
export type TransactionInput = { customerId?: string; items: { productId: string; quantity: number }[]; discountTotal: number; paymentMethod: "CASH" | "TRANSFER" | "QRIS" | "CARD" | "OTHER" };
export const transactionService = {
  list: (params: Record<string, string | number | undefined>) => api.get<ApiResponse<Transaction[]>>("/api/transactions", { params }).then(r => r.data),
  detail: (id: string) => api.get<ApiResponse<Transaction>>(`/api/transactions/${id}`).then(r => r.data),
  create: (body: TransactionInput) => api.post<ApiResponse<Transaction>>("/api/transactions", body).then(r => r.data),
};
