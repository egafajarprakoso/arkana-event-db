"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
export default function UsersPage(){
 const [users,setUsers]=useState<any[]>([]);const [error,setError]=useState("");
 useEffect(()=>{const token=sessionStorage.getItem("arkana_token");if(token)api("/users",token).then(setUsers).catch(e=>setError(e.message));},[]);
 return <div><h1 className="text-2xl font-semibold">Pengguna</h1><p className="mt-1 text-sm text-neutral-500">Daftar pengguna perusahaan ARKANA EVENT.</p>{error&&<p className="mt-4 text-sm text-red-600">{error}</p>}<div className="mt-6 overflow-hidden rounded-xl border bg-white"><table className="w-full text-left text-sm"><thead className="bg-neutral-50 text-xs text-neutral-500"><tr><th className="p-4">Nama</th><th className="p-4">Email</th><th className="p-4">Cabang</th><th className="p-4">Status</th></tr></thead><tbody>{users.map(u=><tr key={u.id} className="border-t"><td className="p-4 font-medium">{u.name}</td><td className="p-4">{u.email}</td><td className="p-4">{u.branch?.name||"-"}</td><td className="p-4">{u.status}</td></tr>)}</tbody></table>{users.length===0&&!error&&<p className="p-8 text-center text-sm text-neutral-400">Memuat data pengguna...</p>}</div></div>
}
