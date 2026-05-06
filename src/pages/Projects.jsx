import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiGithubLine, RiExternalLinkLine, RiFilterLine } from 'react-icons/ri';
import { useLanguage } from '../context/LanguageContext';
import { projects, categories } from '../data/projects';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';

function ProjectCard({ project, index }) {
  const { lang } = useLanguage();
  const description = project.description[lang] || project.description.en;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group bg-surface border-2 border-border rounded-2xl overflow-hidden card-hover"
    >
      {/* Header with icon */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-2xl">
            {project.icon}
          </div>
          <div className="flex gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center
                text-ink-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all"
              aria-label="GitHub"
            >
              <RiGithubLine size={16} />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center
                  text-ink-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all"
                aria-label="Live Demo"
              >
                <RiExternalLinkLine size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg text-ink mb-2 group-hover:text-accent transition-colors">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-ink-muted text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-bg-alt border-t border-border flex items-center justify-between">
        <span className="text-xs text-ink-light font-medium uppercase tracking-wider">{project.category}</span>
        {project.featured && (
          <Badge variant="solid">Featured</Badge>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const categoryLabels = {
    all: t.projects.all || 'All',
    web: t.projects.web || 'Web',
    react: t.projects.react || 'React',
    ecommerce: t.projects.ecommerce || 'E-Commerce',
    api: t.projects.api || 'API',
    game: t.projects.game || 'Game',
  };

  return (
    <section className="min-h-screen bg-bg pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader subtitle={t.projects.subtitle} title={t.projects.title} />

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3 mb-10 overflow-x-auto pb-2"
        >
          <RiFilterLine className="text-ink-muted flex-shrink-0" size={18} />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                filter === cat
                  ? 'bg-accent text-white shadow-accent'
                  : 'bg-surface border border-border text-ink-muted hover:border-accent hover:text-accent'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-ink-muted">No projects found in this category.</p>
          </motion.div>
        )}

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center bg-surface border border-border rounded-3xl p-10"
        >
          <RiGithubLine className="mx-auto text-5xl text-accent mb-4" />
          <h3 className="font-display font-bold text-2xl text-ink mb-3">
            {t.projects.moreOnGithub || 'More on GitHub'}
          </h3>
          <p className="text-ink-muted mb-6 max-w-md mx-auto">
            {t.projects.githubDesc || "Barcha loyihalarimni GitHub'da ko'rishingiz mumkin. Open source va shaxsiy loyihalar."}
          </p>
          <a
            href="https://github.com/Javohirbek-011"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-xl
              hover:bg-accent-dark transition-all duration-300 shadow-accent hover:shadow-lg"
          >
            <RiGithubLine size={20} />
            {t.projects.visitGithub || 'Visit GitHub Profile'}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
