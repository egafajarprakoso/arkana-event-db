"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, LockKeyhole, Mail } from "lucide-react";

export default function LoginPage() {
  const [email,setEmail] = useState("admin@arkanaevent.local");
  const [password,setPassword] = useState("ArkanaDev!2026");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password})
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login gagal");
      sessionStorage.setItem("arkana_token",data.accessToken);
      sessionStorage.setItem("arkana_user",JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (err) { setError(err instanceof Error ? err.message : "Tidak dapat terhubung ke server"); }
    finally { setLoading(false); }
  }

  return <main className="min-h-screen grid lg:grid-cols-2 bg-white">
    <section className="hidden lg:flex bg-black text-white flex-col justify-between p-14">
      <div className="text-3xl font-semibold tracking-[.32em]">ARKANA</div>
      <div><div className="text-5xl font-light leading-tight max-w-lg">Beautiful For Your Special Moment</div><p className="mt-5 text-white/50">Enterprise Event Resource Planning</p></div>
      <p className="text-xs text-white/40">© {new Date().getFullYear()} ARKANA EVENT</p>
    </section>
    <section className="flex items-center justify-center p-6">
      <form onSubmit={submit} className="w-full max-w-md">
        <div className="lg:hidden mb-12 text-3xl font-semibold tracking-[.3em]">ARKANA</div>
        <div className="mb-9"><div className="text-xs uppercase tracking-[.22em] text-neutral-400">Enterprise Resource Planning</div><h1 className="mt-3 text-3xl font-semibold">Selamat datang</h1><p className="mt-2 text-sm text-neutral-500">Masuk ke workspace ARKANA EVENT Anda.</p></div>
        <label className="text-sm font-medium">Email</label>
        <div className="mt-2 mb-5 flex items-center gap-3 rounded-lg border px-3 py-3"><Mail size={17} className="text-neutral-400"/><input className="w-full outline-none text-sm" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
        <label className="text-sm font-medium">Kata sandi</label>
        <div className="mt-2 mb-4 flex items-center gap-3 rounded-lg border px-3 py-3"><LockKeyhole size={17} className="text-neutral-400"/><input className="w-full outline-none text-sm" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
        {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-black py-3 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50">{loading?"Memproses...":"Masuk ke aplikasi"}</button>
        <div className="mt-6 rounded-lg bg-neutral-50 p-3 text-xs text-neutral-500"><b>Akun development:</b><br/>admin@arkanaevent.local / ArkanaDev!2026</div>
        <p className="mt-8 text-center text-xs text-neutral-400">ARKANA EVENT · Beautiful For Your Special Moment</p>
      </form>
    </section>
  </main>;
}
