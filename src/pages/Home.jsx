import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import Terminal from '../components/Terminal';
import { profile } from '../data/profile';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  return (
    <section className="relative section-pad pt-20 sm:pt-24">
      <div className="max-w-site grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-ink-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-lime opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-lime" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="heading-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-6 leading-[1.05]"
          >
            Building <span className="text-gradient bg-[length:200%_200%] animate-gradient-x">intelligent</span>
            <br />
            systems.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 text-base sm:text-lg md:text-xl text-ink-muted max-w-xl leading-relaxed"
          >
            <span className="text-ink font-medium">{profile.name}</span> — {profile.title}. {profile.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="btn-primary group">
              View Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a href={profile.resumeUrl} download className="btn-ghost">
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-6 text-xs font-mono text-ink-muted"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-brand-cyan" />
              <span>AI | Java | Voice AI | Trading</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-brand-violet">o</span> {profile.location}
            </div>
          </motion.div>
        </motion.div>

        <div className="relative w-full min-w-0">
          <div className="absolute -inset-8 bg-grad-radial blur-3xl -z-10" />
          <Terminal />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-16 md:mt-24 flex items-center justify-center gap-3 text-xs font-mono text-ink-dim uppercase tracking-[0.2em]"
      >
        <span className="h-px w-12 bg-white/10" />
        scroll to explore
        <span className="h-px w-12 bg-white/10" />
      </motion.div>
    </section>
  );
}
