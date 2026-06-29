import { supabase } from '@/lib/supabase'

// Memastikan halaman dirender dinamis untuk selalu mendapat data terbaru
export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const { data: contacts, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <div className="pt-8 text-center text-red-500">
        <h1 className="text-2xl font-bold mb-4">Error fetching data</h1>
        <p>Pastikan Anda telah mengisi .env.local dengan kredensial Supabase yang valid.</p>
        <p className="text-sm mt-2 font-mono bg-red-100 p-2 rounded max-w-lg mx-auto">{error.message}</p>
      </div>
    )
  }

  return (
    <div className="pt-8 max-w-6xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-slate-900 dark:text-white tracking-tight">Admin Dashboard</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Pesan Masuk dari Pengunjung</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                <th className="py-4 px-6 font-semibold text-slate-700 dark:text-slate-300">Waktu</th>
                <th className="py-4 px-6 font-semibold text-slate-700 dark:text-slate-300">Nama</th>
                <th className="py-4 px-6 font-semibold text-slate-700 dark:text-slate-300">Email</th>
                <th className="py-4 px-6 font-semibold text-slate-700 dark:text-slate-300">Pesan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {contacts && contacts.length > 0 ? (
                contacts.map((contact) => (
                  <tr key={contact.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 px-6 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {new Date(contact.created_at).toLocaleString('id-ID')}
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-900 dark:text-slate-200">
                      {contact.name}
                    </td>
                    <td className="py-4 px-6 text-indigo-600 dark:text-indigo-400">
                      <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400 max-w-md truncate" title={contact.message}>
                      {contact.message}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-slate-500 dark:text-slate-400">
                    Belum ada pesan yang masuk.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
