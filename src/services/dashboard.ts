import { api } from "@/lib/api";
import type { ApiResponse, Transaction } from "@/lib/types";
export type Summary = { totalCustomers: number; totalProducts: number; totalTransactions: number; totalRevenue: string | number; lowStockProducts: number };
export type TopProduct = { productId: string; name: string; sku?: string; totalSold: number; totalRevenue: number };
export const dashboardService = {
  summary: () => api.get<ApiResponse<Summary>>("/api/dashboard/summary").then(r => r.data),
  recent: () => api.get<ApiResponse<Transaction[]>>("/api/dashboard/recent-transactions").then(r => r.data),
  top: () => api.get<ApiResponse<TopProduct[]>>("/api/dashboard/top-products").then(r => r.data),
  chart: () => api.get<ApiResponse<{ date: string; revenue: number }[]>>("/api/dashboard/revenue-chart").then(r => r.data),
};
