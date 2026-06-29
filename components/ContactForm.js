"use client";
import { useActionState, useRef, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { submitContact } from '@/app/actions/contactAction';
function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending} type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium py-3 rounded-xl hover:opacity-90 transition-all shadow-md disabled:opacity-50">{pending ? 'Mengirim...' : 'Kirim Pesan Sekarang'}</button>;
}
export default function ContactForm() {
  const [state, formAction] = useActionState(submitContact, null);
  const formRef = useRef(null);
  useEffect(() => { if (state?.success) formRef.current?.reset(); }, [state]);
  return (
    <form ref={formRef} action={formAction} className="max-w-lg mx-auto bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 text-left relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-violet-500"></div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Kirim Pesan</h2>
      {state?.success && <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 rounded-xl text-sm border border-emerald-100">✅ {state.message}</div>}
      {state?.serverError && <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">❌ {state.serverError}</div>}
      <div className="mb-5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nama Lengkap</label>
        <input type="text" name="name" className={`w-full px-4 py-3 rounded-xl outline-none border ${state?.errors?.name ? 'border-red-500 bg-red-50' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 dark:text-white focus:ring-2 focus:ring-indigo-500'}`} placeholder="John Doe" />
        {state?.errors?.name && <p className="text-red-500 text-sm mt-1">{state.errors.name[0]}</p>}
      </div>
      <div className="mb-5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
        <input type="text" name="email" className={`w-full px-4 py-3 rounded-xl outline-none border ${state?.errors?.email ? 'border-red-500 bg-red-50' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 dark:text-white focus:ring-2 focus:ring-indigo-500'}`} placeholder="john@example.com" />
        {state?.errors?.email && <p className="text-red-500 text-sm mt-1">{state.errors.email[0]}</p>}
      </div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Pesan</label>
        <textarea name="message" rows="4" className={`w-full px-4 py-3 rounded-xl outline-none resize-none border ${state?.errors?.message ? 'border-red-500 bg-red-50' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 dark:text-white focus:ring-2 focus:ring-indigo-500'}`} placeholder="Pesan anda..."></textarea>
        {state?.errors?.message && <p className="text-red-500 text-sm mt-1">{state.errors.message[0]}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
