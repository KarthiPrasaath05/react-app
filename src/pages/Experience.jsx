import { motion } from 'framer-motion';
import { MapPin, Calendar, Briefcase, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/experience';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Experience() {
  const [expanded, setExpanded] = useState(0);

  return (
    <section className="section-pad pt-20 sm:pt-24">
      <div className="max-w-site">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of shipped systems."
        />

        {/* 3-column company cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-6 sm:mt-8 grid md:grid-cols-3 gap-3 sm:gap-4"
        >
          {experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              variants={fadeUp}
              onClick={() => setExpanded(i)}
              className={`glass rounded-2xl p-4 sm:p-5 cursor-pointer transition-all duration-300 border ${
                expanded === i
                  ? 'border-brand-violet/40 shadow-glow'
                  : 'border-white/[0.08] hover:border-white/20'
              }`}
            >
              <div className="flex flex-col items-center text-center mb-3">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-2 sm:p-2.5 mb-3">
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold leading-tight" style={{ color: '#ffffff' }}>
                  {exp.company}
                </h3>
                <p className="text-xs sm:text-sm mt-1" style={{ color: '#22d3ee' }}>{exp.role}</p>
              </div>

              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] sm:text-xs font-mono mb-3" style={{ color: '#8a93a6' }}>
                <span className="inline-flex items-center gap-1">
                  <Calendar size={10} /> {exp.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={10} /> {exp.location}
                </span>
              </div>

              <div className="text-xs sm:text-sm" style={{ color: '#a0a8b8' }}>
                {exp.projects.length} project{exp.projects.length > 1 ? 's' : ''}
                <span className="mx-1.5" style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
                {exp.projects.map((p) => p.name).join(', ')}
              </div>

              {expanded === i && (
                <div className="mt-2 flex items-center gap-1 text-xs font-mono" style={{ color: '#7c5cff' }}>
                  <ChevronRight size={12} /> Details below
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Expanded project details */}
        <motion.div
          key={expanded}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-5 glass rounded-2xl p-5 sm:p-6 md:p-8"
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6 pb-4 sm:pb-5 border-b border-white/[0.08]">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-2 shrink-0">
              <img
                src={experience[expanded].logo}
                alt={experience[expanded].company}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold" style={{ color: '#ffffff' }}>
                {experience[expanded].company}
              </h3>
              <p className="text-sm sm:text-base" style={{ color: '#22d3ee' }}>{experience[expanded].role}</p>
            </div>
            <div className="ml-auto flex flex-wrap gap-x-3 gap-y-1 text-xs sm:text-sm font-mono" style={{ color: '#8a93a6' }}>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={12} /> {experience[expanded].period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={12} /> {experience[expanded].location}
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {experience[expanded].projects.map((project, pIdx) => (
              <motion.div
                key={pIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: pIdx * 0.08 }}
                className="rounded-xl border border-white/[0.08] p-4 sm:p-5"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <div className="flex items-start gap-2 mb-3">
                  <Briefcase size={15} className="mt-0.5 shrink-0" style={{ color: '#7c5cff' }} />
                  <div className="min-w-0">
                    <div className="text-base sm:text-lg font-semibold leading-tight" style={{ color: '#ffffff' }}>
                      {project.name}
                    </div>
                    <div className="text-xs sm:text-sm font-mono mt-1" style={{ color: '#22d3ee' }}>
                      {project.client}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm sm:text-base leading-relaxed">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-1.5 shrink-0" style={{ color: '#7c5cff' }}>+</span>
                      <span style={{ color: '#c0c8d8' }}>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
