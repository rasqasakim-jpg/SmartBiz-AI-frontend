import { api } from "@/lib/api";
import type { ApiResponse, Customer } from "@/lib/types";
export type CustomerInput = { name: string; phone?: string; email?: string; address?: string; notes?: string };
export const customerService = {
  list: (search = "") => api.get<ApiResponse<Customer[]>>("/api/customers", { params: { search: search || undefined } }).then(r => r.data),
  detail: (id: string) => api.get<ApiResponse<Customer>>(`/api/customers/${id}`).then(r => r.data),
  create: (body: CustomerInput) => api.post<ApiResponse<Customer>>("/api/customers", body).then(r => r.data),
  update: (id: string, body: CustomerInput) => api.patch<ApiResponse<Customer>>(`/api/customers/${id}`, body).then(r => r.data),
  remove: (id: string) => api.delete<ApiResponse<never>>(`/api/customers/${id}`).then(r => r.data),
};
