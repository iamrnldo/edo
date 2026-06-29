import Link from 'next/link';
import { ArrowRight, Zap, Code, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] text-center px-4 relative">
      
      {/* Badge / Pill */}
      <div className="inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800/50 mb-10 shadow-sm backdrop-blur-sm">
        <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400 mr-2.5 animate-pulse"></span>
        Startup Teknologi MVP V2.0
      </div>
      
      {/* Headline */}
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white leading-[1.1] transition-colors">
        Bangun Bisnis Digital <br className="hidden md:block"/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-amber-500 dark:from-indigo-400 dark:to-amber-400">Lebih Cepat & Pintar</span>
      </h1>
      
      {/* Sub-headline */}
      <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl leading-relaxed transition-colors">
        TechNova membantu perusahaan bertransformasi melalui solusi web dan mobile yang dirancang dengan presisi, aman, dan berkinerja tinggi.
      </p>
      
      {/* Call to Actions */}
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-20">
        <Link href="/services" className="group bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-indigo-500/20 hover:-translate-y-1 flex items-center justify-center gap-2">
          Jelajahi Layanan <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link href="/contact" className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-700 dark:text-slate-300 px-8 py-4 rounded-2xl font-semibold border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 flex items-center justify-center">
          Konsultasi Gratis
        </Link>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl border-t border-slate-200 dark:border-slate-800 pt-12">
        <div className="flex flex-col items-center p-4">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-500 rounded-xl flex items-center justify-center mb-4">
            <Zap size={24} strokeWidth={2.5} />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-2">Performa Cepat</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Arsitektur modern yang memastikan kecepatan loading seketika.</p>
        </div>
        <div className="flex flex-col items-center p-4">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-4">
            <Code size={24} strokeWidth={2.5} />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-2">Kode Bersih</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Pengembangan berbasis standar industri untuk skalabilitas jangka panjang.</p>
        </div>
        <div className="flex flex-col items-center p-4">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center mb-4">
            <ShieldCheck size={24} strokeWidth={2.5} />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-2">Keamanan Terjamin</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Proteksi data level enterprise dengan dukungan Supabase Auth.</p>
        </div>
      </div>
    </div>
  );
}
