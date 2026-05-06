import { motion } from 'framer-motion';
import {
  RiHtml5Line, RiCss3Line, RiJavascriptLine, RiReactjsLine,
  RiGitBranchLine, RiCodeSSlashLine, RiTerminalLine, RiSmartphoneLine,
} from 'react-icons/ri';
import { SiTypescript, SiTailwindcss, SiGithub, SiVite, SiNpm, SiFigma } from 'react-icons/si';
import { useLanguage } from '../context/LanguageContext';
import SectionHeader from '../components/ui/SectionHeader';

const skillGroups = [
  {
    category: 'Core',
    emoji: '🏗️',
    skills: [
      { name: 'HTML5', icon: <RiHtml5Line />, level: 95, color: '#E34F26' },
      { name: 'CSS3', icon: <RiCss3Line />, level: 90, color: '#1572B6' },
      { name: 'JavaScript', icon: <RiJavascriptLine />, level: 85, color: '#F7DF1E' },
      { name: 'TypeScript', icon: <SiTypescript />, level: 65, color: '#3178C6' },
    ],
  },
  {
    category: 'Frameworks',
    emoji: '⚛️',
    skills: [
      { name: 'React.js', icon: <RiReactjsLine />, level: 80, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 88, color: '#06B6D4' },
      { name: 'Vite', icon: <SiVite />, level: 75, color: '#646CFF' },
    ],
  },
  {
    category: 'Tools',
    emoji: '🛠️',
    skills: [
      { name: 'Git', icon: <RiGitBranchLine />, level: 78, color: '#F05032' },
      { name: 'GitHub', icon: <SiGithub />, level: 80, color: '#181717' },
      { name: 'npm', icon: <SiNpm />, level: 82, color: '#CB3837' },
      { name: 'VS Code', icon: <RiTerminalLine />, level: 90, color: '#007ACC' },
      { name: 'Figma', icon: <SiFigma />, level: 60, color: '#F24E1E' },
    ],
  },
  {
    category: 'Concepts',
    emoji: '💡',
    skills: [
      { name: 'Responsive Design', icon: <RiSmartphoneLine />, level: 90, color: '#EF9F27' },
      { name: 'Component Architecture', icon: <RiCodeSSlashLine />, level: 80, color: '#EF9F27' },
      { name: 'REST API', icon: <RiCodeSSlashLine />, level: 72, color: '#EF9F27' },
    ],
  },
];

function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4, borderColor: '#EF9F27' }}
      className="bg-surface border-2 border-border rounded-2xl p-5 transition-all duration-300 hover:shadow-card-hover group"
    >
      {/* Icon + Name */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${skill.color}15`, color: skill.color }}
        >
          {skill.icon}
        </div>
        <div>
          <p className="font-semibold text-ink text-sm">{skill.name}</p>
          <p className="text-xs text-ink-muted">{skill.level}%</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-bg-alt rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: skill.color }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen bg-bg pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader subtitle={t.skills.subtitle} title={t.skills.title} />

        <div className="space-y-12">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.emoji}</span>
                <h3 className="font-display font-bold text-xl text-ink">{group.category}</h3>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Skills grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {group.skills.map((skill, si) => (
                  <SkillCard key={skill.name} skill={skill} index={si} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center bg-surface border border-border rounded-3xl p-10"
        >
          <p className="text-4xl mb-4">🌱</p>
          <h3 className="font-display font-bold text-2xl text-ink mb-3">
            {t.skills.learning || 'Always Learning'}
          </h3>
          <p className="text-ink-muted max-w-md mx-auto">
            {t.skills.learningDesc || "Har kuni yangi narsa o'rganaman. Next.js, Node.js va boshqa texnologiyalar keyingi maqsadlarim."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
