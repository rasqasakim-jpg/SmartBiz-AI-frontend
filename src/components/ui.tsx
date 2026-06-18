import { LoaderCircle, PackageOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return <LoaderCircle className={cn("animate-spin", className)} size={18} />;
}
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-slate-200", className)} />;
}
export function EmptyState({ title = "Belum ada data", description = "Data akan muncul di sini setelah ditambahkan." }: { title?: string; description?: string }) {
  return <div className="grid min-h-52 place-items-center p-8 text-center"><div><PackageOpen className="mx-auto mb-3 text-slate-300" size={40} /><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-slate-500">{description}</p></div></div>;
}
export function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1 text-xs font-medium text-red-600">{message}</p> : null;
}
export function PageHeader({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h1 className="text-2xl font-extrabold tracking-tight">{title}</h1><p className="mt-1 text-sm text-slate-500">{description}</p></div>{action}</div>;
}
export function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: "slate" | "red" | "green" | "amber" | "blue" }) {
  const colors = { slate: "bg-slate-100 text-slate-700", red: "bg-red-50 text-red-700", green: "bg-green-50 text-green-700", amber: "bg-amber-50 text-amber-700", blue: "bg-indigo-50 text-indigo-700" };
  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-bold", colors[tone])}>{children}</span>;
}
