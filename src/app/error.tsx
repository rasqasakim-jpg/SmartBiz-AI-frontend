"use client";
import { AlertCircle } from "lucide-react";
export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){return <main className="grid min-h-screen place-items-center p-5 text-center"><div><AlertCircle className="mx-auto text-red-500" size={55}/><h1 className="mt-5 text-2xl font-extrabold">Terjadi kesalahan</h1><p className="mt-2 text-sm text-slate-500">Halaman tidak dapat dimuat. Silakan coba kembali.</p><button className="btn-primary mt-6" onClick={reset}>Coba lagi</button></div></main>}
