"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Logo } from "@/components/logo";
import { FieldError, Spinner } from "@/components/ui";
import { authService } from "@/services/auth";
import { businessService } from "@/services/business";
import { useAuthStore } from "@/stores/auth-store";
import { errorMessage } from "@/lib/utils";

const schema = z.object({ email: z.email("Email tidak valid"), password: z.string().min(6, "Minimal 6 karakter"), fullName: z.string().optional() });
type Values = z.infer<typeof schema>;

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const router = useRouter(); const [show, setShow] = useState(false);
  const qc = useQueryClient();
  const hydrated = useAuthStore(s => s.hydrated); const token = useAuthStore(s => s.token);
  const setSession = useAuthStore(s => s.setSession); const setPendingEmail = useAuthStore(s => s.setPendingEmail);
  const { register, handleSubmit, setError, formState:{ errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) });
  useEffect(()=>{ if(hydrated && token) router.replace("/dashboard"); },[hydrated,token,router]);
  const submit = async (values: Values) => {
    try {
      if(mode==="register") {
        if(!values.fullName || values.fullName.length<3){setError("fullName",{message:"Minimal 3 karakter"});return}
        if(values.password.length<8){setError("password",{message:"Minimal 8 karakter"});return}
        const res=await authService.register({fullName:values.fullName,email:values.email,password:values.password}); setPendingEmail(values.email); toast.success(res.message); router.push("/verify-otp");
      } else {
        const res=await authService.login(values); qc.clear(); setSession(res.data.token,res.data.user); toast.success(res.message);
        try { await businessService.me(); router.replace("/dashboard"); } catch (e) {
          if (typeof e === "object" && e && "response" in e && (e as {response?:{status?:number}}).response?.status===404) router.replace("/onboarding/business");
          else router.replace("/dashboard");
        }
      }
    } catch(e){ toast.error(errorMessage(e)); }
  };
  return <AuthShell title={mode==="login"?"Selamat datang kembali":"Mulai kelola bisnis lebih rapi"} subtitle={mode==="login"?"Masuk untuk melanjutkan ke dashboard bisnis Anda.":"Buat akun SmartBiz AI dalam beberapa langkah."}>
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      {mode==="register"&&<div><label className="label" htmlFor="fullName">Nama lengkap</label><input id="fullName" className="input" placeholder="Nama pemilik bisnis" {...register("fullName")}/><FieldError message={errors.fullName?.message}/></div>}
      <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className="input" placeholder="nama@email.com" {...register("email")}/><FieldError message={errors.email?.message}/></div>
      <div><label className="label" htmlFor="password">Password</label><div className="relative"><input id="password" type={show?"text":"password"} className="input pr-11" placeholder={mode==="register"?"Minimal 8 karakter":"Masukkan password"} {...register("password")}/><button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-3 text-slate-400" aria-label="Tampilkan password">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div><FieldError message={errors.password?.message}/></div>
      <button className="btn-primary mt-2 w-full" disabled={isSubmitting}>{isSubmitting?<Spinner/>:mode==="login"?"Masuk":"Buat akun"}</button>
    </form>
    <p className="mt-6 text-center text-sm text-slate-500">{mode==="login"?"Belum punya akun?":"Sudah punya akun?"} <Link className="font-bold text-[#5f7c61]" href={mode==="login"?"/register":"/login"}>{mode==="login"?"Daftar gratis":"Masuk"}</Link></p>
  </AuthShell>;
}
export function AuthShell({title,subtitle,children}:{title:string;subtitle:string;children:React.ReactNode}) {
  return <main className="grid min-h-screen bg-[#f7faf4] lg:grid-cols-2"><aside className="relative hidden overflow-hidden bg-[#314734] p-12 text-white lg:flex lg:flex-col lg:justify-between"><img src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1100&q=80" alt="Pemilik usaha mengelola transaksi" className="absolute inset-0 size-full object-cover opacity-25"/><div className="absolute inset-0 bg-[#314734]/70"/><div className="relative"><Logo light/></div><div className="relative"><span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-[#dce8d7]">Operasional bisnis dalam satu tempat</span><h2 className="mt-6 max-w-xl text-4xl font-extrabold leading-tight">Lebih sedikit pekerjaan berulang. Lebih banyak waktu untuk mengembangkan usaha.</h2><div className="mt-10 grid max-w-lg grid-cols-2 gap-4">{["Kasir terintegrasi","Kontrol inventaris","Dashboard usaha","Insight berbasis AI"].map(x=><div key={x} className="flex items-center gap-2 text-sm text-slate-100"><ShieldCheck size={16} className="text-[#dce8d7]"/>{x}</div>)}</div></div><p className="relative text-xs text-slate-200">SmartBiz AI untuk UMKM Indonesia</p></aside><section className="flex items-center justify-center p-5 sm:p-10"><div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-xl shadow-[#314734]/10 sm:p-8"><Link href="/" className="mb-10 inline-flex lg:hidden"><Logo/></Link><h1 className="text-3xl font-extrabold">{title}</h1><p className="mb-8 mt-2 text-sm leading-6 text-slate-500">{subtitle}</p>{children}</div></section></main>;
}
