"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Camera, Trash2 } from "lucide-react";
import { businessService, type BusinessInput } from "@/services/business";
import { errorMessage } from "@/lib/utils";
import { FieldError, PageHeader, Skeleton, Spinner } from "./ui";

const schema=z.object({name:z.string().min(2,"Nama bisnis wajib diisi"),type:z.enum(["RETAIL","CLINIC","LAUNDRY","BARBERSHOP","RESTAURANT","OTHER"]),phone:z.string().optional(),address:z.string().optional(),description:z.string().optional()});
const types={RETAIL:"Retail",CLINIC:"Klinik",LAUNDRY:"Laundry",BARBERSHOP:"Barbershop",RESTAURANT:"Restoran",OTHER:"Lainnya"};
export function BusinessForm({onboarding=false}:{onboarding?:boolean}){
 const query=useQuery({queryKey:["business"],queryFn:businessService.me,enabled:!onboarding,retry:false}); const qc=useQueryClient();
 const {register,handleSubmit,formState:{errors}}=useForm<BusinessInput>({resolver:zodResolver(schema),values:query.data?.data});
 const save=useMutation({mutationFn:(v:BusinessInput)=>onboarding?businessService.create(v):businessService.update(v),onSuccess:r=>{toast.success(r.message);qc.invalidateQueries({queryKey:["business"]});if(onboarding)window.location.assign("/dashboard")},onError:e=>toast.error(errorMessage(e))});
 const logo=useMutation({mutationFn:businessService.logo,onSuccess:r=>{toast.success(r.message);qc.invalidateQueries({queryKey:["business"]})},onError:e=>toast.error(errorMessage(e))});
 const remove=useMutation({mutationFn:businessService.remove,onSuccess:r=>{toast.success(r.message);qc.clear();window.location.assign("/onboarding/business")},onError:e=>toast.error(errorMessage(e))});
 const deleteBusiness=()=>{if(confirm("Hapus bisnis ini? Data bisnis yang terhubung bisa ikut terhapus sesuai aturan backend."))remove.mutate()};
 if(query.isLoading&&!onboarding)return <Skeleton className="h-96"/>;
 return <><PageHeader title={onboarding?"Ceritakan bisnis Anda":"Profil Bisnis"} description={onboarding?"Lengkapi profil singkat untuk menyiapkan ruang kerja SmartBiz AI.":"Perbarui identitas dan informasi bisnis."}/>
 <div className="card mx-auto max-w-3xl p-5 sm:p-7">{!onboarding&&<div className="mb-7 flex items-center gap-4 border-b pb-6"><span className="grid size-20 place-items-center overflow-hidden rounded-2xl bg-indigo-100 text-2xl font-extrabold text-indigo-700">{query.data?.data.logoUrl?<img src={query.data.data.logoUrl} className="size-full object-cover" alt="Logo bisnis"/>:query.data?.data.name?.[0]}</span><div><label className="btn-secondary cursor-pointer"><Camera size={17}/>{logo.isPending?"Mengunggah...":"Ganti logo"}<input type="file" accept="image/*" className="hidden" onChange={e=>e.target.files?.[0]&&logo.mutate(e.target.files[0])}/></label><p className="mt-2 text-xs text-slate-500">JPG, PNG, atau WebP.</p></div></div>}
 <form onSubmit={handleSubmit(v=>save.mutate(v))} className="grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2"><label className="label">Nama bisnis</label><input className="input" {...register("name")}/><FieldError message={errors.name?.message}/></div><div><label className="label">Jenis bisnis</label><select className="input" {...register("type")}>{Object.entries(types).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div><div><label className="label">Nomor telepon</label><input className="input" {...register("phone")} placeholder="08xxxxxxxxxx"/></div><div className="sm:col-span-2"><label className="label">Alamat</label><textarea className="textarea" {...register("address")}/></div><div className="sm:col-span-2"><label className="label">Deskripsi singkat</label><textarea className="textarea" {...register("description")}/></div><div className="sm:col-span-2 flex justify-end"><button className="btn-primary" disabled={save.isPending}>{save.isPending?<Spinner/>:onboarding?"Buat ruang bisnis":"Simpan perubahan"}</button></div></form></div>{!onboarding&&<div className="card mx-auto mt-5 max-w-3xl border-red-100 bg-red-50/40 p-5 sm:p-6"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-extrabold text-red-700">Hapus bisnis</h2><p className="mt-1 text-sm leading-6 text-red-600">Gunakan ini kalau ingin menghapus ruang bisnis saat ini dan membuat bisnis baru dari awal.</p></div><button type="button" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60" onClick={deleteBusiness} disabled={remove.isPending}>{remove.isPending?<Spinner/>:<><Trash2 size={17}/>Hapus bisnis</>}</button></div></div>}</>
}
