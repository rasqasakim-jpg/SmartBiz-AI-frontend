import { api } from "@/lib/api";
import type { ApiResponse, User } from "@/lib/types";
export const authService = {
  register: (body: { fullName: string; email: string; password: string }) => api.post<ApiResponse<User>>("/api/auth/register", body).then(r => r.data),
  verifyOtp: (body: { email: string; code: string }) => api.post<ApiResponse<never>>("/api/auth/verify-otp", body).then(r => r.data),
  resendOtp: (email: string) => api.post<ApiResponse<never>>("/api/auth/resend-otp", { email }).then(r => r.data),
  login: (body: { email: string; password: string }) => api.post<ApiResponse<{ token: string; user: User }>>("/api/auth/login", body).then(r => r.data),
};
