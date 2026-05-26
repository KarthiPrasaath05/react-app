import { useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Globe, MapPin, Award, GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import profilePic from '../assets/profile.jpeg';
import { profile, education } from '../data/profile';
import { skillCategories, certifications } from '../data/skills';

export default function About() {
  const [active, setActive] = useState(skillCategories[0].id);
  const current = skillCategories.find((c) => c.id === active);

  return (
    <section className="section-pad pt-20 sm:pt-24">
      <div className="max-w-site">
        <SectionHeading
          eyebrow="About"
          title="Engineer. Builder. Lifelong tinkerer."
        />

        {/* Profile card */}
        <div className="mt-6 sm:mt-8 grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto lg:mx-0"
          >
            <div className="absolute -inset-4 bg-grad-brand rounded-full blur-2xl opacity-40" />
            <div className="relative h-36 w-36 sm:h-48 sm:w-48 rounded-full overflow-hidden border border-white/10 shadow-glow">
              <img src={profilePic} alt={profile.name} className="h-full w-full object-cover" />
            </div>
          </motion.div>

          <div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="chip hover:text-brand-violet hover:border-brand-violet/40"
              >
                <Linkedin size={12} /> LinkedIn
              </a>
              <a
                href={profile.socials.website}
                target="_blank"
                rel="noreferrer"
                className="chip"
              >
                <Globe size={12} /> Website
              </a>
              <span className="chip">
                <MapPin size={12} /> {profile.location}
              </span>
            </div>

            {/* Stats row */}
            <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {profile.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="glass rounded-2xl p-3.5 sm:p-4 text-center lg:text-left"
                >
                  <div className="font-display text-2xl sm:text-3xl text-gradient">{s.value}</div>
                  <div className="mt-1 text-[10px] sm:text-xs font-mono text-ink-muted uppercase tracking-wider">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-12 sm:mt-16">
          <h3 className="heading-display text-2xl md:text-3xl">Tech Stack</h3>
          <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
            {skillCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active === c.id
                    ? 'bg-grad-brand text-white shadow-glow'
                    : 'glass glass-hover text-ink-muted hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-6 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4"
          >
            {current.skills.map((s) => (
              <motion.div
                key={s.name}
                whileHover={{ y: -4, scale: 1.05 }}
                className="glass glass-hover rounded-xl p-3 sm:p-4 flex flex-col items-center gap-2 sm:gap-2.5 text-center group cursor-default"
              >
                <div className="h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center">
                  <img
                    src={s.icon}
                    alt={s.name}
                    className={`h-full w-full object-contain opacity-75 group-hover:opacity-100 transition-opacity ${
                      s.lobe ? '' : 'brightness-0 invert'
                    }`}
                    loading="lazy"
                  />
                </div>
                <span className="text-[10px] sm:text-xs font-mono text-ink-muted group-hover:text-white transition-colors leading-tight">
                  {s.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education */}
        <div className="mt-16 sm:mt-20">
          <h3 className="heading-display text-2xl md:text-3xl flex items-center gap-3">
            <GraduationCap className="text-brand-cyan" size={22} /> Education
          </h3>
          <div className="mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3 max-w-2xl">
            {education.map((e, i) => (
              <motion.div
                key={e.school + i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass glass-hover rounded-2xl p-5"
              >
                <div className="font-display text-base text-white leading-tight">
                  {e.degree}
                </div>
                <div className="mt-2 text-sm text-ink-muted">{e.school}</div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-ink-dim uppercase tracking-wider">
                  <span>{e.period}</span>
                  <span className="text-brand-cyan">{e.grade}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 sm:mt-20">
          <h3 className="heading-display text-2xl md:text-3xl flex items-center gap-3">
            <Award className="text-brand-cyan" size={22} /> Certifications
          </h3>
          <div className="mt-5 sm:mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certifications.map((c) => (
              <motion.div
                key={c}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass glass-hover rounded-xl p-4 text-sm text-ink-muted"
              >
                {c}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
