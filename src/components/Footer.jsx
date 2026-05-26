import { Linkedin, Globe, Mail, Github } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t hairline">
      <div className="max-w-site px-5 sm:px-6 md:px-10 lg:px-16 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
        <div className="text-xs sm:text-sm text-ink-muted text-center md:text-left">
          <span className="font-display text-ink">{profile.name}</span>
          <span className="mx-1.5 sm:mx-2 text-white/20">·</span>
          React + Vite + Tailwind
          <span className="mx-1.5 sm:mx-2 text-white/20">·</span>
          © {new Date().getFullYear()}
        </div>
        <div className="flex items-center gap-3">
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full glass glass-hover"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full glass glass-hover"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.socials.website}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full glass glass-hover"
            aria-label="Website"
          >
            <Globe size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="p-2 rounded-full glass glass-hover"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
