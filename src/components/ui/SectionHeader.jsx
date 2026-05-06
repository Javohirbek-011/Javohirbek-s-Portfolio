import { motion } from 'framer-motion';

export default function SectionHeader({ subtitle, title, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-14 ${center ? 'text-center' : ''}`}
    >
      <span className="inline-block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">
        {subtitle}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
        {title}
      </h2>
      <div className={`mt-4 h-1 w-12 bg-accent rounded-full ${center ? 'mx-auto' : ''}`} />
    </motion.div>
  );
}
