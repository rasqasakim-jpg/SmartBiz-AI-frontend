import type { Metadata } from "next";
import { Toaster } from "sonner";
import { Providers } from "@/components/providers";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SmartBiz AI", template: "%s | SmartBiz AI" },
  description: "Aplikasi manajemen bisnis, kasir, inventaris, CRM, dan insight AI untuk UMKM Indonesia.",
  keywords: ["POS UMKM", "aplikasi kasir", "inventaris", "SmartBiz AI"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <Providers>{children}</Providers>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
