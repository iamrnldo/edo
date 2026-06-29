import ContactForm from '../../components/ContactForm';

export default function Contact() {
  return (
    <div className="pt-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white tracking-tight transition-colors">Mari Berkolaborasi</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 transition-colors">
          Punya ide besar? Kami siap mendengarkan. Kirimkan pesan dan tim kami akan merespons dalam waktu 1x24 jam.
        </p>
      </div>
      
      <ContactForm />
    </div>
  );
}
