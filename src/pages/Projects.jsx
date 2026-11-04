import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, TrendingUp } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { projectCategories, projects } from '../data/projects';

const inCategory = (project, category) =>
  project.category === category || project.alsoIn?.includes(category);

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => inCategory(project, filter))),
    [filter]
  );

  return (
    <section className="section-pad pt-20 sm:pt-24">
      <div className="max-w-site">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work."
        />

        <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2">
          {projectCategories.map((category) => {
            const count =
              category === 'All'
                ? projects.length
                : projects.filter((p) => inCategory(p, category)).length;
            return (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  filter === category
                    ? 'bg-grad-brand text-white shadow-glow'
                    : 'glass glass-hover text-ink-muted hover:text-white'
                }`}
              >
                {category}{' '}
                <span className="ml-1 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 sm:mt-5 flex items-center gap-3 text-xs sm:text-sm font-mono text-ink-muted"
        >
          <span className="text-gradient font-display text-lg sm:text-xl font-bold">{filtered.length}</span>
          <span>
            {filter === 'All' ? 'major projects, from 50+ across 5 years' : `${filter} projects`} — showing{' '}
            {filtered.length} of {projects.length} total
          </span>
        </motion.div>

        <motion.div layout className="mt-8 sm:mt-10 grid sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group relative glass glass-hover rounded-2xl p-4 sm:p-6 flex flex-col"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(124,92,255,0.08), transparent 40%)',
                  }}
                />

                <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="chip text-[10px] sm:text-xs">{project.category}</span>
                  {project.confidential && (
                    <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-ink-dim shrink-0">
                      <Lock size={9} /> Sanitized
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-ink-muted leading-relaxed">{project.overview}</p>

                {project.highlights?.length > 0 && (
                  <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span className="text-brand-violet mt-1 sm:mt-1.5 shrink-0">+</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.metric && (
                  <div className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono text-brand-lime">
                    <TrendingUp size={11} /> {project.metric}
                  </div>
                )}

                <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t hairline flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span key={item} className="chip text-[10px] sm:text-xs">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-3 sm:mt-4 text-[10px] sm:text-xs font-mono text-ink-dim uppercase tracking-wider">
                  Role | {project.role}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
