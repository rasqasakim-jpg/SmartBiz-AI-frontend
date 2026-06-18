import { api } from "@/lib/api";
import type { ApiResponse } from "@/lib/types";
export const aiService = {
  restock: () => api.post<ApiResponse<{ suggestion: string; analysisData: unknown[] }>>("/api/ai/restock-sugesstion").then(r => r.data),
  summary: () => api.post<ApiResponse<{ insight: string; summaryData: unknown }>>("/api/ai/business-summary").then(r => r.data),
  promo: (body: { productId: string; promoText?: string; channel?: string; tone?: string }) => api.post<ApiResponse<{ content: string }>>("/api/ai/promo-generator", body).then(r => r.data),
};
