import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../context/LanguageContext';

function Counter({ target }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}</span>;
}

export default function StatsBar() {
  const { t } = useLanguage();

  const stats = [
    { value: 1, suffix: '+', label: t.stats.experience, icon: '📅' },
    { value: 6, suffix: '+', label: t.stats.projects, icon: '🚀' },
    { value: 7, suffix: '+', label: t.stats.technologies, icon: '⚡' },
    { value: 100, suffix: '+', label: t.stats.commits, icon: '💻' },
  ];

  return (
    <section className="bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-bg transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-2xl flex-shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-ink leading-none">
                  <Counter target={stat.value} />
                  <span className="text-accent">{stat.suffix}</span>
                </div>
                <p className="text-ink-muted text-xs mt-1 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
