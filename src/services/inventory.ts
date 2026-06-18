import { api } from "@/lib/api";
import type { ApiResponse, Movement, Product } from "@/lib/types";
export const inventoryService = {
  movements: () => api.get<ApiResponse<Movement[]>>("/api/inventory/movements").then(r => r.data),
  lowStock: () => api.get<ApiResponse<Product[]>>("/api/inventory/low-stock").then(r => r.data),
  stockIn: (body: { productId: string; quantity: number; note?: string }) => api.post<ApiResponse<unknown>>("/api/inventory/stock-in", body).then(r => r.data),
  stockOut: (body: { productId: string; quantity: number; note?: string }) => api.post<ApiResponse<unknown>>("/api/inventory/stock-out", body).then(r => r.data),
  adjustment: (body: { productId: string; newStock: number; note?: string }) => api.post<ApiResponse<unknown>>("/api/inventory/adjusment", body).then(r => r.data),
};
