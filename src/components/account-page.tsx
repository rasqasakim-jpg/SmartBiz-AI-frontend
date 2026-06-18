"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Camera, ShieldAlert } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { userService } from "@/services/user";
import { useAuthStore } from "@/stores/auth-store";
import { errorMessage } from "@/lib/utils";
import { PageHeader, Skeleton, Spinner } from "./ui";

export function AccountPage(){
 const qc=useQueryClient(); const updateUser=useAuthStore(s=>s.updateUser);
 const query=useQuery({queryKey:["user"],queryFn:userService.me}); const {register,handleSubmit}=useForm<{fullName:string;phone?:string}>({values:query.data?.data});
 const save=useMutation({mutationFn:userService.update,onSuccess:r=>{toast.success(r.message);updateUser(r.data);qc.invalidateQueries({queryKey:["user"]})},onError:e=>toast.error(errorMessage(e))});
 const avatar=useMutation({mutationFn:userService.avatar,onSuccess:r=>{toast.success(r.message);updateUser(r.data);qc.invalidateQueries({queryKey:["user"]})},onError:e=>toast.error(errorMessage(e))});
 if(query.isLoading)return <Skeleton className="h-96"/>;
 return <><PageHeader title="Pengaturan Akun" description="Kelola informasi pribadi dan foto profil Anda."/><div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]"><div className="card overflow-hidden"><div className="h-32 bg-[#eef4ea]"><img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=900&q=80" alt="Meja kerja bisnis" className="size-full object-cover opacity-80"/></div><div className="p-6"><div className="-mt-14 mb-7 flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end"><span className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-full border-4 border-white bg-[#eef4ea] text-2xl font-extrabold text-[#5f7c61] shadow-lg shadow-[#314734]/10">{query.data?.data.avatarUrl?<img src={query.data.data.avatarUrl} alt="Avatar" className="size-full object-cover"/>:query.data?.data.fullName?.[0]}</span><div><label className="btn-secondary cursor-pointer"><Camera size={17}/>{avatar.isPending?"Mengunggah...":"Ganti avatar"}<input type="file" accept="image/*" className="hidden" onChange={e=>e.target.files?.[0]&&avatar.mutate(e.target.files[0])}/></label><p className="mt-2 text-xs text-slate-500">Maksimal sesuai batas backend.</p></div></div><form className="space-y-5" onSubmit={handleSubmit(v=>save.mutate(v))}><div><label className="label">Nama lengkap</label><input className="input" {...register("fullName",{required:true})}/></div><div><label className="label">Email</label><input className="input bg-slate-50" disabled value={query.data?.data.email||""}/></div><div><label className="label">Nomor telepon</label><input className="input" {...register("phone")} placeholder="08xxxxxxxxxx"/></div><button className="btn-primary" disabled={save.isPending}>{save.isPending?<Spinner/>:"Simpan perubahan"}</button></form></div></div><aside className="card h-fit p-6"><div className="flex gap-3"><ShieldAlert className="shrink-0 text-amber-500"/><div><h2 className="font-extrabold">Keamanan sesi</h2><p className="mt-2 text-sm leading-6 text-slate-500">Token sesi disimpan di penyimpanan browser karena backend belum menyediakan cookie HttpOnly. Hindari menjalankan skrip yang tidak tepercaya pada browser ini.</p></div></div></aside></div></>
}
