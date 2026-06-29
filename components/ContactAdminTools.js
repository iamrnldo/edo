"use client"
import { useOptimistic, useState, useEffect } from 'react'
import { deleteContact } from '@/app/actions/contactAction'
import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import { Search, Trash2, LogOut } from 'lucide-react'
import { createBrowserClient } from '@supabase/ssr'

export function SearchBar() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const [term, setTerm] = useState(searchParams.get('q') || '')

  useEffect(() => {
    const delay = setTimeout(() => {
      const params = new URLSearchParams(searchParams)
      term ? params.set('q', term) : params.delete('q')
      router.replace(`${pathname}?${params.toString()}`)
    }, 300)
    return () => clearTimeout(delay)
  }, [term, pathname, router, searchParams])

  return (
    <div className="relative w-full sm:max-w-md">
      <Search size={18} className="absolute left-4 top-3.5 text-indigo-500" />
      <input type="text" placeholder="Cari pesan..." value={term} onChange={e => setTerm(e.target.value)} className="w-full pl-11 pr-4 py-3 border border-indigo-100 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
    </div>
  )
}

export function ContactList({ initialContacts }) {
  const [optContacts, removeOpt] = useOptimistic(initialContacts, (state, id) => state.filter(c => c.id !== id))
  return optContacts.length === 0 ? (
    <tr><td colSpan="5" className="py-16 text-center text-slate-500">Tidak ada pesan.</td></tr>
  ) : optContacts.map(c => (
    <tr key={c.id} className="group border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30">
      <td className="py-4 px-6 text-sm text-slate-500">{new Date(c.created_at).toLocaleDateString('id-ID')}</td>
      <td className="py-4 px-6 font-semibold dark:text-white">{c.name}</td>
      <td className="py-4 px-6 text-indigo-500">{c.email}</td>
      <td className="py-4 px-6 text-slate-600 dark:text-slate-400 truncate max-w-xs">{c.message}</td>
      <td className="py-4 px-6 text-right">
        <button onClick={() => { removeOpt(c.id); deleteContact(c.id); }} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={18} /></button>
      </td>
    </tr>
  ))
}

export function LogoutBtn() {
  const router = useRouter()
  const handleLogout = async () => {
    const sb = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    await sb.auth.signOut()
    router.push('/login'); router.refresh()
  }
  return <button onClick={handleLogout} className="flex gap-2 items-center px-4 py-2 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 hover:text-red-500 font-medium text-sm"><LogOut size={16}/> Logout</button>
}
