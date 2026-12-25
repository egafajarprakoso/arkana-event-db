"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, Handshake, CalendarDays, Wallet, Store, Package, ShoppingCart, FolderKanban, BriefcaseBusiness, Megaphone, Headset, Files, BrainCircuit, Settings, ChevronDown, Search, Bell, LogOut, Menu } from "lucide-react";

const groups = [
  {name:"Dashboard",icon:LayoutDashboard,path:"/dashboard",items:[]},
  {name:"CRM",icon:Users,path:"#",items:["Leads","Opportunities","Pipeline","Customers"]},
  {name:"Sales",icon:Handshake,path:"#",items:["Quotations","Sales Orders","Contracts","Subscriptions"]},
  {name:"Events",icon:CalendarDays,path:"#",items:["Semua Event","Kalender Event","Registrasi","Tiket","Venue","Rundown","Tamu & VIP","Check-in"]},
  {name:"Finance",icon:Wallet,path:"#",items:["Ringkasan","Invoice","Pembayaran","Pengeluaran","Anggaran","Akuntansi","Laporan"]},
  {name:"POS",icon:Store,path:"#",items:["Kasir","Pesanan","Produk","Refund"]},
  {name:"Inventory",icon:Package,path:"#",items:["Produk","Gudang","Peralatan","Aset","Rental"]},
  {name:"Purchase",icon:ShoppingCart,path:"#",items:["Permintaan Pembelian","RFQ","Purchase Order","Vendor"]},
  {name:"Project",icon:FolderKanban,path:"#",items:["Proyek","Task","Timeline","Approval"]},
  {name:"Human Resources",icon:BriefcaseBusiness,path:"#",items:["Karyawan","Rekrutmen","Absensi","Cuti","Payroll","Crew"]},
  {name:"Marketing",icon:Megaphone,path:"#",items:["Campaign","Email","WhatsApp","Social Media","Survei"]},
  {name:"Customer Service",icon:Headset,path:"#",items:["Helpdesk","Tiket Bantuan","Keluhan"]},
  {name:"Documents",icon:Files,path:"#",items:["Dokumen","Kontrak","Tanda Tangan"]},
  {name:"AI & Analytics",icon:BrainCircuit,path:"#",items:["AI Assistant","Business Intelligence","Forecast"]},
  {name:"Settings",icon:Settings,path:"#",items:["Pengguna","Role & Permission","Perusahaan","Cabang","Audit Log"]}
];

export function ErpShell({children}:{children:React.ReactNode}) {
  const [user,setUser] = useState<any>(null);
  const [expanded,setExpanded] = useState("Dashboard");
  const [mobile,setMobile] = useState(false);
  const router = useRouter(); const pathname = usePathname();
  useEffect(()=>{const raw=sessionStorage.getItem("arkana_user"); const token=sessionStorage.getItem("arkana_token"); if(!token){router.replace("/");return;} if(raw)setUser(JSON.parse(raw));},[router]);
  function logout(){sessionStorage.removeItem("arkana_token");sessionStorage.removeItem("arkana_user");router.replace("/");}
  return <div className="min-h-screen">
    <aside className={`${mobile?"block":"hidden"} lg:block fixed inset-y-0 left-0 z-30 w-64 overflow-y-auto border-r bg-white`}>
      <div className="flex h-16 items-center gap-3 border-b px-5"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-white"><CalendarDays size={19}/></div><div><div className="font-semibold tracking-[.18em]">ARKANA</div><div className="text-[10px] text-neutral-400">EVENT ERP</div></div></div>
      <div className="p-3"><div className="mb-3 rounded-lg bg-neutral-50 p-3"><div className="text-[10px] uppercase tracking-wider text-neutral-400">Workspace</div><div className="mt-1 text-sm font-semibold">ARKANA EVENT</div><div className="text-xs text-neutral-500">Kantor Pusat</div></div>
      <nav className="space-y-1">{groups.map(g=>{const Icon=g.icon;const active=pathname===g.path;return <div key={g.name}><button onClick={()=>{setExpanded(expanded===g.name?"":g.name);if(g.path!== "#")router.push(g.path);}} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${active?"bg-neutral-100 font-semibold":"text-neutral-600 hover:bg-neutral-50"}`}><Icon size={17}/><span className="flex-1">{g.name}</span>{g.items.length>0&&<ChevronDown size={14} className={expanded===g.name?"rotate-180 transition":"transition"}/>}</button>{expanded===g.name&&g.items.length>0&&<div className="ml-9 mt-1 space-y-1 border-l pl-3">{g.items.map(item=><button key={item} onClick={()=>{}} className="block w-full py-1.5 text-left text-xs text-neutral-500 hover:text-black">{item}</button>)}</div>}</div>})}</nav></div>
      <div className="m-3 rounded-lg bg-black p-3 text-white"><div className="text-xs font-semibold">ARKANA EVENT</div><p className="mt-1 text-[10px] text-white/60">Beautiful For Your Special Moment</p></div>
    </aside>
    <div className="lg:pl-64"><header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-white/95 px-4 backdrop-blur md:px-8"><div className="flex items-center gap-3"><button className="lg:hidden" onClick={()=>setMobile(!mobile)}><Menu size={20}/></button><div className="hidden items-center gap-2 rounded-lg bg-neutral-50 px-3 py-2 text-sm text-neutral-400 md:flex"><Search size={15}/>Cari menu, event, pelanggan...</div></div><div className="flex items-center gap-4"><button className="text-neutral-500"><Bell size={18}/></button><div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 text-xs font-semibold">{user?.name?.slice(0,1)||"A"}</div><div className="hidden md:block"><div className="text-xs font-semibold">{user?.name||"Administrator"}</div><div className="text-[10px] text-neutral-400">{user?.roles?.[0]||"Administrator"}</div></div></div><button onClick={logout} title="Keluar" className="text-neutral-500 hover:text-black"><LogOut size={17}/></button></div></header>
    <main className="p-4 md:p-8">{children}</main></div>
  </div>;
}
