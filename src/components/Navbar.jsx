import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import clsx from 'clsx';
import { profile } from '../data/profile';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/open-source', label: 'Open Source' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-site px-3 sm:px-4 md:px-6 pt-3 sm:pt-4 md:pt-6">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(
            'pointer-events-auto flex items-center justify-between gap-3 sm:gap-4',
            'rounded-full px-3 sm:px-4 md:px-6 py-2.5 sm:py-3',
            'glass transition-all duration-300',
            scrolled && 'shadow-glow'
          )}
        >
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-grad-brand font-display font-bold text-white text-xs sm:text-sm shadow-glow">
              KP
            </span>
            <span className="hidden sm:block font-display font-semibold tracking-tight text-sm md:text-base text-white">
              {profile.name}
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    clsx(
                      'relative px-3 py-1.5 rounded-full text-sm transition-colors',
                      isActive
                        ? 'text-white'
                        : 'text-ink-muted hover:text-white'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.1]"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{l.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              download
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-grad-brand text-white shadow-glow hover:-translate-y-0.5 transition-transform"
            >
              <Download size={15} />
              Resume
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 rounded-full glass glass-hover"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </motion.nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto lg:hidden max-w-site px-3 sm:px-4 mt-2 sm:mt-3"
          >
            <div className="glass rounded-3xl p-4 flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    clsx(
                      'px-4 py-3 rounded-xl text-sm transition-colors',
                      isActive
                        ? 'bg-white/[0.06] text-white'
                        : 'text-ink-muted hover:bg-white/[0.04] hover:text-white'
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <a
                href={profile.resumeUrl}
                download
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-grad-brand text-white"
              >
                <Download size={15} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
