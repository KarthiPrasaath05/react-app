import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const lines = [
  { cmd: 'whoami', out: 'karthi — senior software engineer · full stack & AI' },
  { cmd: 'stack --list', out: 'java21 · spring · python · fastapi · react · rust · grpc' },
  { cmd: 'ai --providers', out: 'openai · claude · gemini · grok · google adk · crewai · mcp' },
  { cmd: 'cat stats.txt', out: '5 yrs · 50+ projects · trading · voice AI · fintech' },
  { cmd: 'deploy --env=prod', out: '✓ jenkins · ✓ argo cd · ✓ kubernetes 🚀' },
];

export default function Terminal() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState('typing'); // typing | output | pause

  useEffect(() => {
    const current = lines[step];
    if (phase === 'typing') {
      if (typed.length < current.cmd.length) {
        const t = setTimeout(() => setTyped(current.cmd.slice(0, typed.length + 1)), 55);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase('output'), 400);
      return () => clearTimeout(t);
    }
    if (phase === 'output') {
      const t = setTimeout(() => setPhase('pause'), 1200);
      return () => clearTimeout(t);
    }
    if (phase === 'pause') {
      const t = setTimeout(() => {
        setStep((s) => (s + 1) % lines.length);
        setTyped('');
        setPhase('typing');
      }, 800);
      return () => clearTimeout(t);
    }
  }, [typed, phase, step]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl overflow-hidden shadow-glow-cyan"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b hairline">
        <span className="h-3 w-3 rounded-full bg-brand-rose/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-brand-lime/70" />
        <span className="ml-3 text-xs font-mono text-ink-muted">~ / karthi</span>
      </div>
      <div className="p-4 sm:p-5 md:p-6 font-mono text-xs sm:text-sm leading-relaxed min-h-[200px] sm:min-h-[220px] overflow-hidden">
        {lines.slice(0, step).map((l, i) => (
          <div key={i} className="mb-3">
            <div className="text-brand-lime">
              <span className="text-ink-muted">$</span> {l.cmd}
            </div>
            <div className="text-ink-muted pl-3">{l.out}</div>
          </div>
        ))}
        <div>
          <div className="text-brand-lime">
            <span className="text-ink-muted">$</span> {typed}
            <span className="inline-block w-2 h-4 align-middle ml-0.5 bg-brand-cyan animate-blink" />
          </div>
          {phase !== 'typing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-ink-muted pl-3"
            >
              {lines[step].out}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
