export default function Footer() {
  return (
    <footer className="bg-slate-950 dark:bg-black text-slate-400 py-12 mt-20 border-t border-slate-800 dark:border-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold text-white tracking-tighter mb-4">TechNova.</h3>
        <p className="max-w-md mx-auto text-slate-500 mb-8">
          Membangun masa depan digital dengan solusi perangkat lunak yang inovatif, aman, dan dapat diskalakan.
        </p>
        <div className="border-t border-slate-800 pt-8 text-sm">
          <p>&copy; {new Date().getFullYear()} TechNova Startup. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
