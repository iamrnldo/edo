"use client";

import { useActionState, useRef, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { submitContact } from '@/app/actions/contactAction';

function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button 
      disabled={pending} 
      type="submit" 
      className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium py-3 rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-300 shadow-md flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {pending ? (
         <><svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Mengirim...</>
      ) : 'Kirim Pesan Sekarang'}
    </button>
  );
}

export default function ContactForm() {
  // Gunakan useActionState (di Next.js 15 / React 19)
  const [state, formAction] = useActionState(submitContact, null);
  const formRef = useRef(null);
  
  // Reset form secara otomatis ketika berhasil
  useEffect(() => {
    if (state?.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="max-w-lg mx-auto bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 text-left relative overflow-hidden transition-colors">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-violet-500"></div>
      
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Kirim Pesan</h2>
      
      {state?.success && <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-900/50 text-sm flex items-center gap-2">✅ {state.message}</div>}
      {state?.error && <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/50 text-sm flex items-center gap-2">❌ {state.error}</div>}
      
      <div className="mb-5">
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nama Lengkap</label>
        <input required type="text" id="name" name="name" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-600" 
               placeholder="John Doe" />
      </div>
      
      <div className="mb-5">
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Alamat Email</label>
        <input required type="email" id="email" name="email" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all duration-200 placeholder-slate-400 dark:placeholder-slate-600" 
               placeholder="john@example.com" />
      </div>
      
      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Pesan Anda</label>
        <textarea required id="message" name="message" rows="4" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all duration-200 resize-none placeholder-slate-400 dark:placeholder-slate-600" 
                  placeholder="Ceritakan tentang proyek Anda..."></textarea>
      </div>
      
      <SubmitButton />
    </form>
  );
}
