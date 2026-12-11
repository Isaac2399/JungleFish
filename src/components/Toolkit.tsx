import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export const Toolkit = () => {
  const { t } = useLanguage();
  const grants = [
    { name: t.toolkit.scf_name, amount: t.toolkit.scf_amount, unit: t.toolkit.scf_unit, note: t.toolkit.scf_note },
    { name: t.toolkit.sh_name, amount: t.toolkit.sh_amount, unit: t.toolkit.sh_unit, note: t.toolkit.sh_note },
  ];

  return (
    <section id="toolkit" className="py-32 bg-[#0A110D] border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-[20%] right-[-10%] w-[420px] h-[420px] bg-brand-green/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-16"
        >
          <span className="text-brand-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
            {t.toolkit.subtitle}
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white uppercase tracking-tighter leading-none mb-6">
            {t.toolkit.title_1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-accent">
              {t.toolkit.title_2}
            </span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-4">
            {t.toolkit.lead}
          </p>
          <p className="text-white/50 text-base leading-relaxed">{t.toolkit.law}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
              {t.toolkit.asset_label}
            </span>
            <h3 className="text-3xl font-display font-bold text-white mt-3 mb-4">
              {t.toolkit.asset_title}
            </h3>
            <p className="text-white/70 leading-relaxed">{t.toolkit.asset_desc}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
              {t.toolkit.pieces_label}
            </span>
            <ul className="mt-4 space-y-3">
              {t.toolkit.pieces.map((piece) => (
                <li key={piece} className="text-white/70 text-sm leading-relaxed flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                  <span>{piece}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-brand-accent text-xs font-bold uppercase tracking-[0.3em] mb-4">
          {t.toolkit.grants_label}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {grants.map((grant) => (
            <div key={grant.name} className="rounded-[2rem] border border-white/10 p-8">
              <p className="text-white/50 text-sm tracking-wide">{grant.name}</p>
              <p className="text-4xl md:text-5xl font-display font-bold text-white mt-2">
                {grant.amount}
              </p>
              <p className="text-brand-accent text-sm font-bold uppercase tracking-widest mt-1">
                {grant.unit}
              </p>
              <p className="text-white/60 text-sm leading-relaxed mt-4">{grant.note}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-white/10 p-8">
          <p className="text-brand-accent text-xs font-bold uppercase tracking-[0.3em] mb-6">
            {t.toolkit.time_label}
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.toolkit.steps.map((step, i) => (
              <li key={step.when}>
                <span className="text-white/30 font-display text-2xl font-bold">0{i + 1}</span>
                <p className="text-white font-bold mt-2">{step.when}</p>
                <p className="text-white/60 text-sm leading-relaxed mt-2">{step.what}</p>
              </li>
            ))}
          </ol>
          <p className="text-white/40 text-sm mt-8 leading-relaxed">{t.toolkit.who}</p>
        </div>
      </div>
    </section>
  );
};
