import "../globals.css";
import { ThemeProvider } from '@/components/ThemeProvider';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
export const metadata = { title: 'Admin Workspace' };
export default function AdminLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3 px-6 flex justify-between items-center sticky top-0 z-50">
            <div className="font-extrabold text-xl flex items-center gap-2"><span className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-2 py-1 rounded-md text-xs tracking-wider">ADMIN</span> TechNova</div>
            <div className="flex gap-4 items-center">
              <ThemeToggle />
              <Link href="/" className="text-sm font-medium text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">&larr; Kembali ke Website</Link>
            </div>
          </header>
          <main className="flex-grow w-full relative z-0 p-4 sm:p-8">
            <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-amber-500/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
