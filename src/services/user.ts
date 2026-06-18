import { api } from "@/lib/api";
import type { ApiResponse, User } from "@/lib/types";
export const userService = {
  me: () => api.get<ApiResponse<User>>("/api/users/me").then(r => r.data),
  update: (body: { fullName: string; phone?: string }) => api.patch<ApiResponse<User>>("/api/users/me", body).then(r => r.data),
  avatar: (file: File) => { const body = new FormData(); body.append("image", file); return api.patch<ApiResponse<User>>("/api/users/me/avatar", body, { headers: { "Content-Type": "multipart/form-data" } }).then(r => r.data); },
};
