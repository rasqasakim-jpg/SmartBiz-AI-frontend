"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { customerService, type CustomerInput } from "@/services/customers";
import type { Customer } from "@/lib/types";
import { errorMessage, tanggal } from "@/lib/utils";
import { EmptyState, FieldError, PageHeader, Skeleton, Spinner } from "./ui";
import { Modal } from "./products-page";

const schema=z.object({name:z.string().min(2,"Nama wajib diisi"),phone:z.string().optional(),email:z.union([z.email("Email tidak valid"),z.literal("")]).optional(),address:z.string().optional(),notes:z.string().optional()});
export function CustomersPage(){
 const qc=useQueryClient();const [search,setSearch]=useState("");const [editing,setEditing]=useState<Customer|null>(null);const [detail,setDetail]=useState<Customer|null>(null);const [open,setOpen]=useState(false);
 const query=useQuery({queryKey:["customers",search],queryFn:()=>customerService.list(search)});
 const remove=useMutation({mutationFn:customerService.remove,onSuccess:r=>{toast.success(r.message);qc.invalidateQueries({queryKey:["customers"]})},onError:e=>toast.error(errorMessage(e))});
 const del=(c:Customer)=>confirm(`Hapus pelanggan "${c.name}"?`)&&remove.mutate(c.id);
 return <><PageHeader title="Pelanggan" description="Simpan informasi pelanggan untuk layanan yang lebih personal." action={<button className="btn-primary" onClick={()=>{setEditing(null);setOpen(true)}}><Plus size={17}/>Tambah pelanggan</button>}/><div className="search-field mb-4 max-w-lg"><Search className="search-icon" size={18}/><input className="input search-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari nama, telepon, atau email..."/></div>
 {query.isLoading?<Skeleton className="h-80"/>:query.data?.data.length?<div className="table-wrap"><table><thead><tr><th>Nama</th><th>Kontak</th><th>Alamat</th><th>Terdaftar</th><th className="text-right">Aksi</th></tr></thead><tbody>{query.data.data.map(c=><tr key={c.id}><td className="font-bold">{c.name}</td><td><p>{c.phone||"-"}</p><p className="text-xs text-slate-400">{c.email}</p></td><td className="max-w-52 truncate">{c.address||"-"}</td><td className="text-slate-500">{tanggal(c.createdAt)}</td><td><div className="flex justify-end gap-1"><button onClick={()=>setDetail(c)} className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"><Eye size={16}/></button><button onClick={()=>{setEditing(c);setOpen(true)}} className="grid size-9 place-items-center rounded-lg hover:bg-indigo-50 hover:text-indigo-600"><Pencil size={16}/></button><button onClick={()=>del(c)} className="grid size-9 place-items-center rounded-lg hover:bg-red-50 hover:text-red-600"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>:<div className="card"><EmptyState title="Belum ada pelanggan"/></div>}
 {open&&<CustomerModal customer={editing} close={()=>setOpen(false)}/>}
 {detail&&<Modal title="Detail pelanggan" close={()=>setDetail(null)}><dl className="grid gap-5 sm:grid-cols-2">{[["Nama",detail.name],["Telepon",detail.phone],["Email",detail.email],["Alamat",detail.address],["Catatan",detail.notes],["Terdaftar",tanggal(detail.createdAt)]].map(([k,v])=><div key={k}><dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{k}</dt><dd className="mt-1 text-sm font-semibold">{v||"-"}</dd></div>)}</dl></Modal>}</>
}
function CustomerModal({customer,close}:{customer:Customer|null;close:()=>void}){
 const qc=useQueryClient();const {register,handleSubmit,formState:{errors}}=useForm<CustomerInput>({resolver:zodResolver(schema),defaultValues:customer||{}});
 const save=useMutation({mutationFn:(v:CustomerInput)=>customer?customerService.update(customer.id,v):customerService.create(v),onSuccess:r=>{toast.success(r.message);qc.invalidateQueries({queryKey:["customers"]});close()},onError:e=>toast.error(errorMessage(e))});
 return <Modal title={customer?"Edit pelanggan":"Tambah pelanggan"} close={close}><form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(v=>save.mutate(v))}><div className="sm:col-span-2"><label className="label">Nama</label><input className="input" {...register("name")}/><FieldError message={errors.name?.message}/></div><div><label className="label">Telepon</label><input className="input" {...register("phone")}/></div><div><label className="label">Email</label><input type="email" className="input" {...register("email")}/><FieldError message={errors.email?.message}/></div><div className="sm:col-span-2"><label className="label">Alamat</label><textarea className="textarea" {...register("address")}/></div><div className="sm:col-span-2"><label className="label">Catatan</label><textarea className="textarea" {...register("notes")}/></div><div className="sm:col-span-2 flex justify-end gap-2"><button type="button" className="btn-secondary" onClick={close}>Batal</button><button className="btn-primary" disabled={save.isPending}>{save.isPending?<Spinner/>:"Simpan pelanggan"}</button></div></form></Modal>
}
