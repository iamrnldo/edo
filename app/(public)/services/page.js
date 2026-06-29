import servicesData from '../../data/services.json';

export default function Services() {
  return (
    <div className="pt-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white tracking-tight transition-colors">Layanan Kami</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 transition-colors">
          Dari konsep hingga peluncuran, kami menyediakan end-to-end service untuk memastikan produk digital Anda sukses di pasaran.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <div key={service.id} className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-100 dark:hover:border-slate-700 transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20 rounded-full group-hover:scale-150 transition-transform duration-500 -z-10"></div>
            
            <div className="w-14 h-14 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-sm border border-indigo-100 dark:border-slate-700 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
              0{index + 1}
            </div>
            <h2 className="text-xl font-bold mb-3 text-slate-900 dark:text-white transition-colors">{service.title}</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
