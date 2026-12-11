import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export const Partners = () => {
  const { t } = useLanguage();

  return (
    <section id="partners" className="py-28 bg-[#0A110D] border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto px-6 text-center"
      >
        <span className="text-brand-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
          {t.partners.subtitle}
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 uppercase tracking-tighter">
          {t.partners.title}
        </h2>
        <p className="text-2xl md:text-4xl font-light text-white/80 mb-8">
          {t.partners.sentence}
        </p>
        <p className="text-white/60 text-base md:text-lg leading-relaxed">
          {t.partners.note}
        </p>
        <p className="text-white/60 text-base md:text-lg leading-relaxed mt-6">
          {t.partners.stake}
        </p>
        <p className="text-brand-accent text-xs font-bold uppercase tracking-[0.25em] mt-10 mb-4">
          {t.partners.exits_label}
        </p>
        <ul className="text-left space-y-3 max-w-xl mx-auto">
          {t.partners.exits.map((exit) => (
            <li key={exit} className="text-white/70 text-sm leading-relaxed flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
              <span>{exit}</span>
            </li>
          ))}
        </ul>
        <p className="text-white/50 text-base leading-relaxed mt-8">
          {t.partners.closer}
        </p>
      </motion.div>
    </section>
  );
};
