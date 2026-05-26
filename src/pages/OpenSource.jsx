import { motion } from 'framer-motion';
import { Github, ExternalLink, Package } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { openSource } from '../data/openSource';

export default function OpenSource() {
  return (
    <section className="section-pad pt-20 sm:pt-24">
      <div className="max-w-site">
        <SectionHeading
          eyebrow="Open Source"
          title="Public work & side projects."
          subtitle="The stuff I build in the open — experiments, tools, and small projects I ship on GitHub."
        />

        {openSource.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 sm:mt-8 glass rounded-3xl p-10 md:p-14 text-center"
          >
            <div className="mx-auto h-14 w-14 rounded-2xl bg-grad-brand flex items-center justify-center shadow-glow">
              <Package className="text-white" size={24} />
            </div>
            <h3 className="mt-6 font-display text-2xl">Coming soon</h3>
            <p className="mt-3 text-ink-muted max-w-md mx-auto">
              Open-source projects will land here. Populate{' '}
              <code className="font-mono text-brand-cyan">src/data/openSource.js</code> with your
              repos to see them appear.
            </p>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost mt-6"
            >
              <Github size={16} /> Visit GitHub
            </a>
          </motion.div>
        ) : (
          <div className="mt-6 sm:mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {openSource.map((r, i) => (
              <motion.a
                key={r.name}
                href={r.repo}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group glass glass-hover rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-start justify-between">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                    <Github size={18} />
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-ink-dim group-hover:text-brand-cyan transition-colors"
                  />
                </div>
                <h3 className="mt-5 font-display text-lg text-white">{r.name}</h3>
                <p className="mt-2 text-sm text-ink-muted flex-1">{r.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {r.tech?.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                {r.demo && (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-brand-cyan">
                    <ExternalLink size={12} /> Live demo
                  </span>
                )}
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
