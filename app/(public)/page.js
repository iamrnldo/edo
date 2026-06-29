import Link from 'next/link';
import { ArrowRight, Zap, Code, ShieldCheck } from 'lucide-react';
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] text-center px-4 relative">
      <div className="inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800/50 mb-10 shadow-sm backdrop-blur-sm">
        <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400 mr-2.5 animate-pulse"></span> Startup MVP V2.0
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white leading-[1.1]">Bangun Bisnis Digital <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-amber-500 dark:from-indigo-400 dark:to-amber-400">Lebih Cepat & Pintar</span></h1>
      <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl leading-relaxed">Solusi web dan mobile yang dirancang dengan presisi, aman, dan berkinerja tinggi.</p>
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-20">
        <Link href="/services" className="group bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-semibold shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2">Jelajahi Layanan <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></Link>
        <Link href="/contact" className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-700 dark:text-slate-300 px-8 py-4 rounded-2xl font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">Konsultasi Gratis</Link>
      </div>
    </div>
  );
}
