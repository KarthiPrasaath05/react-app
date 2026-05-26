import { motion } from 'framer-motion';
import { MapPin, Download } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

const phoneClean = profile.phone.replace(/\s/g, '');

const quickActions = [
  {
    label: 'WhatsApp',
    sub: 'Chat instantly',
    href: `https://wa.me/${phoneClean.replace('+', '')}?text=Hi%20Karthi%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect.`,
    iconSrc: '/icons/flaticon-whatsapp.png',
  },
  {
    label: 'Gmail',
    sub: 'Send an email',
    href: `mailto:${profile.email}`,
    iconSrc: '/icons/flaticon-gmail.png',
  },
  {
    label: 'LinkedIn',
    sub: 'Connect with me',
    href: profile.socials.linkedin,
    iconSrc: '/icons/flaticon-linkedin.png',
  },
  {
    label: 'Call',
    sub: profile.phone,
    href: `tel:${phoneClean}`,
    iconSrc: '/icons/flaticon-phone.png',
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Contact() {
  return (
    <section className="section-pad pt-20 sm:pt-24">
      <div className="max-w-site">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something intelligent."
          subtitle="Available for full-time roles, freelance projects, and AI collaborations."
        />

        {/* Quick action cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {quickActions.map((action) => (
            <motion.a
              key={action.label}
              variants={fadeUp}
              href={action.href}
              target={action.href.startsWith('http') ? '_blank' : undefined}
              rel={action.href.startsWith('http') ? 'noreferrer' : undefined}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative glass rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center gap-3 overflow-hidden transition-all duration-300 hover:border-white/20"
            >
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center">
                <img
                  src={action.iconSrc}
                  alt={action.label}
                  className="h-12 w-12 sm:h-14 sm:w-14 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="relative">
                <div className="font-display font-semibold text-sm sm:text-base" style={{ color: '#ffffff' }}>
                  {action.label}
                </div>
                <div className="text-[11px] sm:text-xs mt-0.5" style={{ color: '#c0c5d0' }}>{action.sub}</div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Location + Resume row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm" style={{ color: '#e6e8ef' }}>
            <MapPin size={14} className="text-brand-cyan" />
            {profile.location}
          </div>
          <a
            href={profile.resumeUrl}
            download
            className="glass glass-hover rounded-full px-4 py-2 flex items-center gap-2 text-sm hover:text-white transition-colors"
            style={{ color: '#e6e8ef' }}
          >
            <Download size={14} className="text-brand-violet" />
            Download Resume
          </a>
        </motion.div>

        {/* Availability banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 sm:mt-14 rounded-2xl p-6 sm:p-8 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(163,230,53,0.08), rgba(34,211,238,0.05))', border: '1px solid rgba(163,230,53,0.25)' }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-lime opacity-60 animate-ping" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-lime" />
            </span>
            <span className="text-sm sm:text-base font-mono uppercase tracking-wider font-semibold" style={{ color: '#a3e635' }}>
              {profile.availability}
            </span>
          </div>
          <p className="text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-medium" style={{ color: '#ffffff' }}>
            Whether it's a senior engineering role, an AI platform build, or a trading systems challenge —
            I'd love to hear about it. Pick any channel above and let's talk.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
