import teamData from '../../../data/team.json';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function TeamDetail({ params }) {
  const { id } = await params;
  const member = teamData.find((m) => m.id === id);

  if (!member) {
    notFound();
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center pt-8">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-900 p-10 md:p-14 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 text-center relative overflow-hidden transition-colors">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-500 to-violet-600 dark:from-indigo-600/80 dark:to-violet-700/80"></div>
        
        <div className="relative z-10 w-32 h-32 bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center text-4xl font-extrabold mx-auto mb-6 shadow-xl border-4 border-white dark:border-slate-950 transition-colors">
          {member.name.charAt(0)}
        </div>
        
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight transition-colors">{member.name}</h1>
        <div className="inline-block bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-1 rounded-full text-sm font-semibold mb-8 transition-colors">
          {member.role}
        </div>
        
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-lg mx-auto transition-colors">
          "{member.bio}"
        </p>
        
        <Link href="/about" className="inline-flex items-center justify-center px-6 py-3 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
          <span className="mr-2">←</span> Kembali ke Tim
        </Link>
      </div>
    </div>
  );
}
