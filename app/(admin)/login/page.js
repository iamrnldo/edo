"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createBrowserClient } from '@supabase/ssr'
import { ShieldCheck, ArrowRight } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

  const handleLogin = async (e) => {
    e.preventDefault(); setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); setLoading(false); } 
    else { router.push('/admin'); router.refresh(); }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <form onSubmit={handleLogin} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-10 rounded-[2rem] shadow-xl border border-slate-100 dark:border-slate-800 w-full max-w-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 to-orange-500"></div>
        <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-2xl flex items-center justify-center mb-6"><ShieldCheck size={28} /></div>
        <h1 className="text-3xl font-extrabold mb-2 text-slate-900 dark:text-white">Admin Login</h1>
        <p className="text-slate-500 mb-8 text-sm">Masuk untuk mengelola data perusahaan.</p>
        {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">❌ {error}</div>}
        <input type="email" placeholder="Email address" className="w-full mb-5 px-4 py-3.5 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 dark:text-white rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full mb-8 px-4 py-3.5 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 dark:text-white rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit" disabled={loading} className="group w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold py-3.5 rounded-xl hover:opacity-90 transition-all flex justify-center items-center gap-2">{loading ? 'Memproses...' : <>Masuk <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/></>}</button>
      </form>
    </div>
  )
}
