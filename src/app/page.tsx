import Link from "next/link";
import { ArrowRight, BarChart3, Bot, Boxes, Check, ChevronDown, CircleDollarSign, Clock3, Globe2, LayoutDashboard, Mail, Menu, PackageCheck, ReceiptText, ShieldCheck, ShoppingBag, Sparkles, Store, Users, Utensils, WashingMachine, Scissors, Stethoscope, Zap } from "lucide-react";
import { Logo } from "@/components/logo";

const features = [
  [ReceiptText, "Kasir & transaksi", "Proses penjualan, diskon, metode pembayaran, dan invoice dalam satu alur."],
  [ShoppingBag, "Manajemen produk", "Kelola katalog, harga, SKU, gambar produk, dan detail barang dengan rapi."],
  [Boxes, "Inventaris real-time", "Pantau stok masuk, keluar, penyesuaian, dan peringatan stok minimum."],
  [Users, "CRM pelanggan", "Simpan data pelanggan untuk layanan yang lebih personal dan terorganisir."],
  [LayoutDashboard, "Dashboard bisnis", "Lihat omzet, transaksi, produk terlaris, dan tren pendapatan."],
  [Bot, "Insight SmartBiz AI", "Dapatkan saran restock, ringkasan usaha, dan ide konten promosi."],
];
const businessTypes = [[Store, "Retail"], [Utensils, "Restoran"], [Stethoscope, "Klinik"], [WashingMachine, "Laundry"], [Scissors, "Barbershop"], [Sparkles, "Bisnis lainnya"]];
const faqs = [
  ["Apakah SmartBiz AI cocok untuk usaha yang baru mulai?", "Ya. Alurnya dirancang sederhana agar pemilik usaha dapat mulai dari pencatatan produk, stok, pelanggan, hingga transaksi secara bertahap."],
  ["Apakah semua fitur terhubung?", "Ya. Transaksi kasir otomatis mengurangi stok, memperbarui dashboard, dan menjadi dasar insight bisnis."],
  ["Apa fungsi fitur AI?", "AI membantu membaca data yang sudah ada untuk memberi saran restock, ringkasan kondisi bisnis, dan draf promosi. Hasilnya tetap perlu ditinjau pemilik usaha."],
  ["Apakah bisa digunakan di ponsel?", "Bisa. Antarmuka SmartBiz AI responsif untuk desktop, tablet, dan ponsel."],
];

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-[#f7faf4]">
      <div className="bg-[#314734] px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">Kelola operasional harian dan pahami bisnis dalam satu aplikasi.</div>
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#fitur" className="hover:text-[#5f7c61]">Fitur</a><a href="#solusi" className="hover:text-[#5f7c61]">Solusi</a><a href="#keunggulan" className="hover:text-[#5f7c61]">Keunggulan</a><a href="#faq" className="hover:text-[#5f7c61]">FAQ</a>
          </div>
          <div className="hidden items-center gap-3 sm:flex"><Link href="/login" className="btn-secondary">Masuk</Link><Link href="/register" className="btn-primary">Mulai sekarang <ArrowRight size={16} /></Link></div>
          <Link href="/login" aria-label="Buka menu" className="sm:hidden"><Menu /></Link>
        </nav>
      </header>

      <section className="relative px-5 pb-20 pt-16 sm:pt-24">
        <div className="absolute inset-x-0 top-0 h-[34rem] bg-[linear-gradient(180deg,#eef4ea,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_.9fr] lg:items-center">
          <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce8d7] bg-white/80 px-4 py-2 text-xs font-bold text-[#5f7c61]"><Sparkles size={14} /> Platform bisnis terpadu untuk UMKM Indonesia</div>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-slate-950 sm:text-6xl">Kelola Bisnis Lebih Cerdas dengan Bantuan <span className="text-[#6f8f72]">AI</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">Dari transaksi kasir sampai keputusan stok, SmartBiz AI membantu operasional usaha Anda menjadi lebih rapi, cepat, dan mudah dipahami.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/register" className="btn-primary h-13 px-7">Mulai sekarang <ArrowRight size={17} /></Link><a href="#fitur" className="btn-secondary h-13 px-7">Lihat fitur</a></div>
          </div>
          <div className="relative min-h-[430px]">
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&q=80" alt="Pemilik usaha menggunakan aplikasi kasir" className="h-[430px] w-full rounded-[32px] object-cover shadow-2xl shadow-[#314734]/15" />
            <div className="absolute -bottom-8 left-5 right-5 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur sm:left-auto sm:w-80">
              <p className="text-xs font-bold uppercase text-[#6f8f72]">Hari ini</p>
              <p className="mt-1 text-2xl font-extrabold">48 transaksi selesai</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">Stok, pelanggan, dan invoice langsung rapi dalam satu alur kerja.</p>
            </div>
          </div>
        </div>
        <div className="relative mx-auto mt-24 max-w-5xl rounded-[28px] border border-slate-200 bg-[#314734] p-2 shadow-2xl shadow-[#314734]/15 sm:p-4">
            <div className="overflow-hidden rounded-2xl bg-slate-50 text-left">
              <div className="flex items-center justify-between border-b bg-white px-5 py-4"><Logo /><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">Bisnis aktif</span></div>
              <div className="grid gap-4 p-5 sm:grid-cols-4">
                {[["Omzet hari ini", "Rp3.450.000", CircleDollarSign], ["Transaksi", "48", ReceiptText], ["Produk aktif", "126", PackageCheck], ["Pelanggan", "284", Users]].map(([label, value, Icon]) => <div key={String(label)} className="rounded-2xl border bg-white p-4"><Icon className="mb-5 text-[#6f8f72]" size={20} /><p className="text-xs text-slate-500">{label as string}</p><p className="mt-1 text-lg font-extrabold">{value as string}</p></div>)}
              </div>
              <div className="grid gap-4 px-5 pb-5 md:grid-cols-[1.5fr_1fr]"><div className="rounded-2xl border bg-white p-5"><div className="mb-8 flex items-center justify-between"><b>Tren omzet</b><span className="text-xs text-slate-400">7 hari terakhir</span></div><div className="flex h-36 items-end gap-3">{[35,55,42,70,62,88,76,96,82,100].map((h,i)=><div key={i} className="flex-1 rounded-t-md bg-[#6f8f72]/90" style={{height:`${h}%`}} />)}</div></div><div className="rounded-2xl border bg-white p-5"><b>Prioritas hari ini</b><div className="mt-5 space-y-4">{["Restock Kopi Arabika", "Tinjau stok Susu 1L", "8 pelanggan baru"].map((x,i)=><div key={x} className="flex items-center gap-3"><span className={`grid size-8 place-items-center rounded-lg ${i===2?"bg-[#eef4ea] text-[#5f7c61]":"bg-amber-50 text-amber-600"}`}><Zap size={15}/></span><span className="text-sm font-semibold">{x}</span></div>)}</div></div></div>
            </div>
          </div>
      </section>

      <section id="fitur" className="bg-white px-5 py-24"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow="Fitur utama" title="Satu tempat untuk pekerjaan yang paling penting" description="Kurangi pencatatan terpisah dan lihat hubungan antara penjualan, pelanggan, stok, serta performa bisnis." /><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{features.map(([Icon,title,text])=><article key={String(title)} className="card p-6"><span className="grid size-12 place-items-center rounded-2xl bg-[#eef4ea] text-[#5f7c61]"><Icon size={22}/></span><h3 className="mt-5 text-lg font-extrabold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text as string}</p></article>)}</div></div></section>

      <section className="px-5 py-24"><div className="mx-auto max-w-7xl space-y-24"><Showcase icon={<ReceiptText />} eyebrow="Kasir praktis" title="Transaksi lebih cepat, stok langsung terbarui" text="Cari produk, pilih pelanggan, atur diskon, dan selesaikan pembayaran dengan alur yang jelas. Invoice siap dicetak setelah transaksi berhasil." points={["Validasi stok otomatis","Beragam metode pembayaran","Riwayat transaksi terpusat"]} /><Showcase reverse icon={<Bot />} eyebrow="Insight yang relevan" title="Ubah data harian menjadi langkah berikutnya" text="SmartBiz AI membaca data usaha Anda untuk menyusun saran operasional yang ringkas dan dapat ditindaklanjuti." points={["Saran restock berbasis data","Ringkasan kondisi bisnis","Generator konten promosi"]} /></div></section>

      <section id="solusi" className="bg-[#314734] px-5 py-24 text-white"><div className="mx-auto max-w-7xl"><SectionTitle dark eyebrow="Solusi fleksibel" title="Dirancang untuk berbagai jenis usaha" description="Atur produk, layanan, transaksi, dan pelanggan sesuai ritme bisnis Anda." /><div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">{businessTypes.map(([Icon,name])=><div key={String(name)} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center hover:bg-white/10"><Icon className="mx-auto text-[#dce8d7]" size={26}/><p className="mt-4 text-sm font-bold">{name as string}</p></div>)}</div></div></section>

      <section id="keunggulan" className="px-5 py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center"><div><span className="text-sm font-extrabold uppercase tracking-widest text-[#6f8f72]">Kenapa SmartBiz AI</span><h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Kontrol bisnis tanpa menambah kerumitan</h2><p className="mt-5 leading-7 text-slate-600">Antarmuka yang ringan, data yang saling terhubung, dan insight yang transparan membantu Anda mengambil keputusan dengan konteks yang lebih baik.</p><img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80" alt="Tim kecil memantau bisnis" className="mt-8 h-64 w-full rounded-[28px] object-cover shadow-xl shadow-[#314734]/10"/></div><div className="grid gap-4 sm:grid-cols-2">{[[Clock3,"Hemat waktu","Alur kerja ringkas untuk kegiatan harian."],[ShieldCheck,"Data terkendali","Akses bisnis dilindungi autentikasi."],[BarChart3,"Mudah dipahami","Metrik penting tampil tanpa laporan rumit."],[Zap,"Siap bertindak","Quick action membawa Anda langsung bekerja."]].map(([Icon,title,text])=><div key={String(title)} className="card p-5"><Icon className="text-[#6f8f72]"/><h3 className="mt-4 font-extrabold">{title as string}</h3><p className="mt-1 text-sm text-slate-500">{text as string}</p></div>)}</div></div></section>

      <section id="faq" className="bg-white px-5 py-24"><div className="mx-auto max-w-3xl"><SectionTitle eyebrow="FAQ" title="Pertanyaan yang sering ditanyakan" description="Jawaban singkat sebelum Anda mulai." /> <div className="mt-10 space-y-3">{faqs.map(([q,a])=><details key={q} className="card group p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">{q}<ChevronDown className="shrink-0 transition group-open:rotate-180" size={18}/></summary><p className="mt-4 pr-8 text-sm leading-6 text-slate-600">{a}</p></details>)}</div></div></section>

      <section className="px-5 py-24"><div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#6f8f72] text-white shadow-2xl shadow-[#6f8f72]/20 md:grid md:grid-cols-[1fr_.8fr]"><div className="px-6 py-16 text-center md:text-left lg:px-12"><h2 className="text-3xl font-extrabold sm:text-4xl">Mulai rapikan bisnis Anda hari ini</h2><p className="mt-4 max-w-xl text-[#eef4ea]">Buat akun, lengkapi profil usaha, lalu kelola produk dan transaksi dari satu dashboard.</p><Link href="/register" className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-extrabold text-[#5f7c61] hover:bg-[#eef4ea]">Buat akun SmartBiz AI <ArrowRight size={17}/></Link></div><img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80" alt="Pemilik usaha melayani pelanggan" className="hidden h-full min-h-72 w-full object-cover md:block"/></div></section>

      <footer className="border-t bg-[#314734] px-5 py-14 text-slate-200"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4"><div className="md:col-span-2"><Logo light/><p className="mt-5 max-w-sm text-sm leading-6 text-slate-300">Platform manajemen bisnis dan POS untuk membantu UMKM Indonesia bekerja lebih teratur dan memahami datanya.</p><div className="mt-5 flex gap-3"><Globe2 size={19}/><Mail size={19}/></div></div><div><b className="text-white">Produk</b><div className="mt-4 space-y-3 text-sm"><a className="block" href="#fitur">Fitur</a><a className="block" href="#solusi">Solusi bisnis</a><Link className="block" href="/login">Masuk</Link></div></div><div><b className="text-white">Informasi</b><div className="mt-4 space-y-3 text-sm"><a className="block" href="#faq">FAQ</a><span className="block">Kebijakan privasi</span><span className="block">Syarat penggunaan</span></div></div></div><div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-slate-300">© 2026 SmartBiz AI. Dibuat untuk membantu bisnis bertumbuh dengan lebih terarah.</div></footer>
    </main>
  );
}

function SectionTitle({ eyebrow, title, description, dark=false }: { eyebrow:string; title:string; description:string; dark?:boolean }) {
  return <div className="mx-auto max-w-2xl text-center"><span className="text-sm font-extrabold uppercase tracking-widest text-[#6f8f72]">{eyebrow}</span><h2 className={`mt-4 text-3xl font-extrabold sm:text-4xl ${dark?"text-white":"text-slate-950"}`}>{title}</h2><p className={`mt-4 leading-7 ${dark?"text-slate-300":"text-slate-600"}`}>{description}</p></div>;
}
function Showcase({ icon, eyebrow, title, text, points, reverse=false }: { icon:React.ReactNode; eyebrow:string; title:string; text:string; points:string[]; reverse?:boolean }) {
  return <div className={`grid gap-10 lg:grid-cols-2 lg:items-center ${reverse?"lg:[&>*:first-child]:order-2":""}`}><div className="overflow-hidden rounded-[28px] border bg-[#eef4ea]"><img src={reverse?"https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80":"https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?auto=format&fit=crop&w=900&q=80"} alt={title} className="h-60 w-full object-cover"/><div className="p-6 sm:p-8"><div className="card p-6"><div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-[#6f8f72] text-white">{icon}</span><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">Terhubung</span></div><div className="mt-7 h-3 w-2/3 rounded-full bg-slate-200"/><div className="mt-3 h-3 w-1/2 rounded-full bg-slate-100"/><div className="mt-8 grid grid-cols-3 gap-3">{[70,95,82].map((h,i)=><div key={i} className="flex h-32 items-end rounded-xl bg-slate-50 p-2"><div className="w-full rounded-lg bg-[#6f8f72]" style={{height:`${h}%`}}/></div>)}</div></div></div></div><div><span className="text-sm font-extrabold uppercase tracking-widest text-[#6f8f72]">{eyebrow}</span><h2 className="mt-4 text-3xl font-extrabold">{title}</h2><p className="mt-5 leading-7 text-slate-600">{text}</p><div className="mt-6 space-y-3">{points.map(p=><div key={p} className="flex items-center gap-3 font-semibold"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#eef4ea] text-[#5f7c61]"><Check size={14}/></span>{p}</div>)}</div></div></div>;
}
