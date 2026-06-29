import { supabase } from '@/lib/supabase'
import { SearchBar, ContactList, LogoutBtn } from '@/components/ContactAdminTools'
import { LayoutDashboard } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const q = resolvedParams?.q || ''
  
  let db = supabase.from('contacts').select('*').order('created_at', { ascending: false })
  if (q) db = db.or(`name.ilike.%${q}%,email.ilike.%${q}%`)
  const { data } = await db

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex gap-4 items-center">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center text-white"><LayoutDashboard size={28}/></div>
          <div><h1 className="text-3xl font-extrabold dark:text-white">Admin Workspace</h1><p className="text-slate-500 font-medium">Manajemen Pesan</p></div>
        </div>
        <LogoutBtn />
      </div>
      <div className="mb-6"><SearchBar /></div>
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-200 dark:border-slate-800">
              <tr><th className="py-4 px-6 text-sm text-slate-500">Tanggal</th><th className="py-4 px-6 text-sm text-slate-500">Nama</th><th className="py-4 px-6 text-sm text-slate-500">Email</th><th className="py-4 px-6 text-sm text-slate-500">Pesan</th><th className="py-4 px-6 text-sm text-slate-500 text-right">Aksi</th></tr>
            </thead>
            <tbody><ContactList initialContacts={data || []} /></tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
