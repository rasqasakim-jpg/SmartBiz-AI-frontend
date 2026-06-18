export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  pagination?: { page: number; limit: number; total: number; totalPages: number };
};
export type User = { id: string; fullName: string; email: string; phone?: string; avatarUrl?: string; role: "OWNER" | "STAFF"; isVerified?: boolean };
export type Business = { id: string; name: string; type: BusinessType; phone?: string; address?: string; description?: string; logoUrl?: string };
export type BusinessType = "RETAIL" | "CLINIC" | "LAUNDRY" | "BARBERSHOP" | "RESTAURANT" | "OTHER";
export type Product = { id: string; name: string; sku?: string; description?: string; price: string | number; stock: number; minStock: number; imageUrl?: string; createdAt: string };
export type Customer = { id: string; name: string; phone?: string; email?: string; address?: string; notes?: string; createdAt: string };
export type Movement = { id: string; type: "IN" | "OUT" | "ADJUSTMENT"; quantity: number; note?: string; createdAt: string; product: Pick<Product, "id" | "name" | "sku" | "stock"> };
export type TransactionItem = { id: string; quantity: number; price: string | number; subtotal: string | number; product: Product };
export type Transaction = { id: string; invoiceNumber: string; subtotal: string | number; discountTotal: string | number; grandTotal: string | number; paymentMethod: string; status: string; customer?: Customer; items: TransactionItem[]; createdAt: string };
