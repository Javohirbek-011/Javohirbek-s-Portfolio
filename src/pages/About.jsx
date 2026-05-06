import { motion } from 'framer-motion';
import { RiUser3Line, RiMapPinLine, RiMailLine, RiPhoneLine, RiCodeSSlashLine, RiLightbulbLine } from 'react-icons/ri';
import { useLanguage } from '../context/LanguageContext';
import SectionHeader from '../components/ui/SectionHeader';

export default function About() {
  const { t } = useLanguage();

  const facts = [
    { icon: <RiUser3Line size={18} />, label: t.about.facts.age, value: '15' },
    { icon: <RiMapPinLine size={18} />, label: t.about.facts.location, value: "O'zbekiston, Farg'ona" },
    { icon: <RiMailLine size={18} />, label: t.about.facts.email, value: 'javohirtojaliyev15@gmail.com' },
    { icon: <RiPhoneLine size={18} />, label: t.about.facts.phone, value: '+998 50 100 30 59' },
  ];

  const highlights = [
    { icon: <RiCodeSSlashLine size={24} />, title: t.about.highlights?.coding || 'Clean Code', desc: t.about.highlights?.codingDesc || 'Writing maintainable and scalable code' },
    { icon: <RiLightbulbLine size={24} />, title: t.about.highlights?.learning || 'Fast Learner', desc: t.about.highlights?.learningDesc || 'Always exploring new technologies' },
  ];

  return (
    <section className="min-h-screen bg-bg pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader subtitle={t.about.subtitle} title={t.about.title} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* LEFT — Avatar + Facts */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Avatar */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-accent to-accent-dark rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
              <div className="relative w-full aspect-square max-w-sm mx-auto rounded-3xl overflow-hidden border-4 border-white shadow-2xl
                bg-gradient-to-br from-accent-light via-white to-bg-alt flex items-center justify-center">
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-accent-light to-accent/10">
                  <span className="font-mono text-8xl font-bold text-accent leading-none">JT</span>
                  <span className="text-accent-text text-sm font-semibold mt-3 tracking-widest uppercase">Frontend Developer</span>
                </div>
              </div>
            </div>

            {/* Facts grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {facts.map((fact, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 bg-surface border border-border rounded-xl p-4 hover:border-accent transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent-light flex items-center justify-center text-accent flex-shrink-0">
                    {fact.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-ink-muted font-medium mb-0.5">{fact.label}</p>
                    <p className="text-sm font-semibold text-ink break-all">{fact.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — Bio + Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 space-y-8"
          >
            {/* Bio */}
            <div className="prose prose-lg max-w-none">
              <p className="text-ink-muted leading-relaxed text-base">
                {t.about.description}
              </p>
              <p className="text-ink-muted leading-relaxed text-base mt-4">
                {t.about.description2 || "Men Al-Xorazmi IT Markazi va Codial IT Markazida o'qidim. Haqiqiy loyihalarda ishtirok etdim va ko'plab tajriba to'pladim. Har doim yangi texnologiyalarni o'rganishga qiziqaman."}
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-surface border border-border rounded-2xl p-6 hover:border-accent hover:shadow-card transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent mb-4">
                    {h.icon}
                  </div>
                  <h3 className="font-display font-bold text-ink text-lg mb-2">{h.title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed">{h.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Experience timeline */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <h3 className="font-display font-bold text-ink text-xl mb-6">💼 {t.about.experience || 'Experience'}</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center text-accent font-bold text-sm flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-ink">Frontend Developer (Intern)</h4>
                    <p className="text-sm text-accent font-medium">Codial IT Markazi, Farg'ona</p>
                    <p className="text-xs text-ink-muted mt-1">2025–2026</p>
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                      {t.about.exp1 || "Haqiqiy veb-loyihalarda ishtirok etdim. React.js va Tailwind CSS bilan responsive interfeys yaratdim."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center text-accent font-bold text-sm flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-ink">Frontend Development Course</h4>
                    <p className="text-sm text-accent font-medium">Al-Xorazmi IT Markazi</p>
                    <p className="text-xs text-ink-muted mt-1">2024</p>
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                      {t.about.exp2 || "HTML, CSS, JavaScript asoslarini o'rgandim va birinchi loyihalarimni yaratdim."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
