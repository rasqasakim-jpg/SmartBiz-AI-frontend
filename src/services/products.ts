import { api } from "@/lib/api";
import type { ApiResponse, Product } from "@/lib/types";
export type ProductInput = { name: string; sku?: string; description?: string; price: number; stock: number; minStock: number };
export const productService = {
  list: (search = "") => api.get<ApiResponse<Product[]>>("/api/products", { params: { search: search || undefined } }).then(r => r.data),
  detail: (id: string) => api.get<ApiResponse<Product>>(`/api/products/${id}`).then(r => r.data),
  create: (body: ProductInput) => api.post<ApiResponse<Product>>("/api/products", body).then(r => r.data),
  update: (id: string, body: Partial<ProductInput>) => api.patch<ApiResponse<Product>>(`/api/products/${id}`, body).then(r => r.data),
  remove: (id: string) => api.delete<ApiResponse<never>>(`/api/products/${id}`).then(r => r.data),
  image: (id: string, file: File) => { const body = new FormData(); body.append("image", file); return api.patch<ApiResponse<Product>>(`/api/products/${id}/image`, body, { headers: { "Content-Type": "multipart/form-data" } }).then(r => r.data); },
};
