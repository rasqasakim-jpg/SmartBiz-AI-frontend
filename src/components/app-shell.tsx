"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, Bot, Box, Boxes, ChevronRight, CircleUserRound, LayoutDashboard, LogOut, Menu, ReceiptText, Settings, ShoppingCart, Store, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { Skeleton } from "./ui";
import { useAuthStore } from "@/stores/auth-store";
import { businessService } from "@/services/business";
import { inventoryService } from "@/services/inventory";
import { cn } from "@/lib/utils";

const items = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/kasir", "Kasir", ShoppingCart],
  ["/transaksi", "Transaksi", ReceiptText],
  ["/produk", "Produk", Box],
  ["/inventaris", "Inventaris", Boxes],
  ["/pelanggan", "Pelanggan", Users],
  ["/smartbiz-ai", "SmartBiz AI", Bot],
  ["/profil-bisnis", "Profil Bisnis", Store],
  ["/pengaturan", "Pengaturan Akun", Settings],
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const path=usePathname(); const router=useRouter(); const [open,setOpen]=useState(false);
  const qc=useQueryClient();
  const {token,hydrated,user,logout}=useAuthStore();
  const business=useQuery({queryKey:["business"],queryFn:()=>businessService.me(),enabled:hydrated&&!!token,retry:false});
  const low=useQuery({queryKey:["low-stock"],queryFn:()=>inventoryService.lowStock(),enabled:!!business.data});
  useEffect(()=>{if(hydrated&&!token)router.replace("/login")},[hydrated,token,router]);
  useEffect(()=>{if(business.error&&typeof business.error==="object"&&"response" in business.error&&(business.error as {response?:{status?:number}}).response?.status===404&&!path.startsWith("/onboarding"))router.replace("/onboarding/business")},[business.error,path,router]);
  if(!hydrated||!token)return <div className="grid min-h-screen place-items-center"><Skeleton className="h-10 w-48"/></div>;
  const current=items.find(([href])=>path.startsWith(href));
  const signOut=()=>{logout();qc.clear();router.replace("/login")};
  return <div className="min-h-screen bg-[#f4f7f1]">
    <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r bg-white transition-transform lg:translate-x-0",open?"translate-x-0":"-translate-x-full")}>
      <div className="flex h-20 items-center justify-between border-b px-6"><Logo/><button className="lg:hidden" onClick={()=>setOpen(false)}><X/></button></div>
      <div className="m-4 flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
        <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#eef4ea] font-extrabold text-[#5f7c61]">{business.data?.data.logoUrl?<img src={business.data.data.logoUrl} alt="" className="size-full object-cover"/>:(business.data?.data.name?.[0]||"S")}</span>
        <div className="min-w-0"><p className="truncate text-sm font-extrabold">{business.isLoading?"Memuat...":business.data?.data.name||"SmartBiz AI"}</p><p className="text-xs text-slate-500">Ruang bisnis</p></div>
      </div>
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-4 pb-4">{items.map(([href,label,Icon])=><Link onClick={()=>setOpen(false)} key={href} href={href} className={cn("flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold",path.startsWith(href)?"bg-[#eef4ea] text-[#4f6f52]":"text-slate-600 hover:bg-slate-50 hover:text-slate-950")}><Icon className="shrink-0" size={19}/><span className="min-w-0 truncate">{label}</span></Link>)}</nav>
      <div className="border-t p-4"><button onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"><LogOut className="shrink-0" size={19}/><span>Logout</span></button></div>
    </aside>
    {open&&<button aria-label="Tutup menu" onClick={()=>setOpen(false)} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"/>}
    <div className="lg:pl-72">
      <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white/95 px-4 backdrop-blur sm:px-7">
        <div className="flex items-center gap-3"><button className="grid size-10 place-items-center rounded-xl border lg:hidden" onClick={()=>setOpen(true)}><Menu size={20}/></button><div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex"><span>Aplikasi</span><ChevronRight size={14}/><b className="text-slate-700">{current?.[1]||"SmartBiz AI"}</b></div></div>
        <div className="flex min-w-0 items-center gap-3"><Link href="/inventaris" className="relative grid size-10 shrink-0 place-items-center rounded-xl border text-slate-600"><Bell size={19}/>{(low.data?.data.length||0)>0&&<span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-red-600 text-[10px] font-bold text-white">{low.data?.data.length}</span>}</Link><Link href="/pengaturan" className="flex min-w-0 max-w-[11rem] items-center gap-2 rounded-xl bg-[#eef4ea] p-1 pr-3 sm:max-w-xs"><span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-white text-[#5f7c61]">{user?.avatarUrl?<img src={user.avatarUrl} alt="" className="size-full object-cover"/>:<CircleUserRound size={20}/>}</span><span className="hidden min-w-0 truncate text-sm font-bold sm:block">{user?.fullName}</span></Link></div>
      </header>
      <main className="p-4 pb-24 sm:p-7 lg:pb-7">{children}</main>
    </div>
    <nav className="fixed bottom-0 left-0 right-0 z-30 flex justify-around border-t bg-white px-2 py-2 lg:hidden">{items.slice(0,5).map(([href,label,Icon])=><Link key={href} href={href} className={cn("flex min-w-14 flex-col items-center gap-1 rounded-lg p-1 text-[10px] font-bold",path.startsWith(href)?"text-[#5f7c61]":"text-slate-400")}><Icon size={19}/><span className="max-w-14 truncate">{label}</span></Link>)}</nav>
  </div>;
}
