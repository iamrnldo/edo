import teamData from '../../data/team.json';
import Link from 'next/link';

export default function About() {
  return (
    <div className="pt-8">
      <div className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight transition-colors">Membangun Solusi,<br/>Bukan Sekadar Kode.</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
          Didirikan pada tahun 2024, TechNova lahir dari keyakinan bahwa teknologi harus menyederhanakan kompleksitas. Kami adalah kumpulan pemikir kritis, desainer kreatif, dan insinyur handal yang bersemangat mendigitalkan bisnis Anda.
        </p>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">Meet the Minds</h2>
        <div className="h-px bg-slate-200 dark:bg-slate-800 flex-grow ml-6 transition-colors"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
        {teamData.map((member) => (
          <div key={member.id} className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-100 dark:hover:border-slate-700 transition-all duration-300 hover:-translate-y-2">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/50 dark:to-violet-900/50 text-indigo-700 dark:text-indigo-300 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              {member.name.charAt(0)}
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white transition-colors">{member.name}</h3>
            <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mb-4 transition-colors">{member.role}</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 line-clamp-2 transition-colors">{member.bio}</p>
            <Link href={`/team/${member.id}`} className="inline-flex items-center text-sm font-semibold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group/link">
              Lihat Profil lengkap 
              <span className="ml-1 group-hover/link:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
