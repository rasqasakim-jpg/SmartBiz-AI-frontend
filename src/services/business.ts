import { api } from "@/lib/api";
import type { ApiResponse, Business } from "@/lib/types";
export type BusinessInput = Pick<Business, "name" | "type"> & Partial<Pick<Business, "phone" | "address" | "description">>;
export const businessService = {
  me: () => api.get<ApiResponse<Business>>("/api/businesses/me").then(r => r.data),
  create: (body: BusinessInput) => api.post<ApiResponse<Business>>("/api/businesses", body).then(r => r.data),
  update: (body: Partial<BusinessInput>) => api.patch<ApiResponse<Business>>("/api/businesses/me", body).then(r => r.data),
  logo: (file: File) => { const body = new FormData(); body.append("image", file); return api.patch<ApiResponse<Business>>("/api/businesses/me/logo", body, { headers: { "Content-Type": "multipart/form-data" } }).then(r => r.data); },
  remove: () => api.delete<ApiResponse<never>>("/api/businesses/me").then(r => r.data),
};
