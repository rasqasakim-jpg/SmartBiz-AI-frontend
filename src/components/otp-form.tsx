"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "./auth-form";
import { Spinner } from "./ui";
import { authService } from "@/services/auth";
import { useAuthStore } from "@/stores/auth-store";
import { errorMessage } from "@/lib/utils";

export function OtpForm({resendOnly=false}:{resendOnly?:boolean}) {
  const router=useRouter(); const email=useAuthStore(s=>s.pendingEmail); const setEmail=useAuthStore(s=>s.setPendingEmail);
  const [code,setCode]=useState(""); const [seconds,setSeconds]=useState(60); const [loading,setLoading]=useState(false);
  useEffect(()=>{ if(seconds<=0)return; const id=setInterval(()=>setSeconds(s=>s-1),1000); return()=>clearInterval(id); },[seconds]);
  const resend=async()=>{if(!email)return toast.error("Masukkan email terlebih dahulu.");setLoading(true);try{const r=await authService.resendOtp(email);toast.success(r.message);setSeconds(60);if(resendOnly)router.push("/verify-otp")}catch(e){toast.error(errorMessage(e))}finally{setLoading(false)}};
  const verify=async()=>{if(code.length!==6)return toast.error("OTP harus 6 digit.");setLoading(true);try{const r=await authService.verifyOtp({email,code});toast.success(r.message);router.replace("/login")}catch(e){toast.error(errorMessage(e))}finally{setLoading(false)}};
  return <AuthShell title={resendOnly?"Kirim ulang kode OTP":"Verifikasi email Anda"} subtitle={resendOnly?"Masukkan email akun untuk menerima kode verifikasi baru.":`Masukkan 6 digit kode yang dikirim ke ${email||"email Anda"}.`}>
    {resendOnly?<div><label className="label">Email</label><input type="email" className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@email.com"/><button className="btn-primary mt-4 w-full" onClick={resend} disabled={loading}>{loading?<Spinner/>:"Kirim kode OTP"}</button></div>:<div><label className="label">Kode OTP</label><input inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="input h-14 text-center text-2xl font-extrabold tracking-[0.45em]" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,""))}/><button className="btn-primary mt-4 w-full" onClick={verify} disabled={loading}>{loading?<Spinner/>:"Verifikasi akun"}</button><div className="mt-5 text-center text-sm text-slate-500">{seconds>0?`Kirim ulang dalam ${seconds} detik`:<button onClick={resend} disabled={loading} className="font-bold text-indigo-600">Kirim ulang OTP</button>}</div></div>}
  </AuthShell>
}
