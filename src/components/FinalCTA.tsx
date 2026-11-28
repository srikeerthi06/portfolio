import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

const WHATSAPP_URL = 'https://wa.me/919347065366';

export default function FinalCTA({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.6em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(16px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const ctas = [
    { label: "Let's Build", href: `mailto:${profile.email}?subject=${encodeURIComponent("Let's build something")}`, primary: true, cursor: 'play' },
    { label: 'WhatsApp', href: WHATSAPP_URL, cursor: 'link' },
    { label: 'LinkedIn', href: profile.links.linkedin, cursor: 'link' },
    { label: 'GitHub', href: profile.links.github, cursor: 'link' },
    { label: 'Email', href: `mailto:${profile.email}`, cursor: 'link' },
  ];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Portfolio enquiry from ${name.trim() || 'website visitor'}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" ref={ref} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),transparent_70%)]" />
      <Particles count={36} />

      <motion.p className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        The Next Episode
      </motion.p>
      <motion.h2 className="relative font-display leading-[0.85] text-bone" style={{ fontSize: 'clamp(3.4rem, 13vw, 12rem)', letterSpacing: spacing, filter: blur, opacity }}>
        TO BE CONTINUED…
      </motion.h2>

      <motion.div className="relative mt-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>
        <p className="font-sans text-2xl font-semibold tracking-[0.2em] text-bone sm:text-3xl">{profile.displayName.toUpperCase()}</p>
        <p className="mt-2 text-xs font-semibold tracking-[0.4em] text-mist sm:text-sm">{profile.role.toUpperCase()}</p>
      </motion.div>

      <motion.div className="relative mt-10 flex flex-wrap justify-center gap-3" initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.08, delayChildren: 0.35 }}>
        {ctas.map((c) => (
          <motion.div key={c.label} variants={{ hidden: { opacity: 0, y: 20, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}>
            <Magnetic>
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noreferrer' : undefined} data-cursor={c.cursor}
                className={`flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-bold tracking-[0.12em] transition ${c.primary ? 'bg-crimson text-white shadow-[0_0_50px_rgba(229,19,43,0.5)] hover:bg-crimson-2' : 'border border-white/25 text-bone hover:border-bone hover:bg-white/10'}`}>
                {c.primary && <span>▶</span>}{c.label.toUpperCase()}{!c.primary && <span className="text-mist">↗</span>}
              </a>
            </Magnetic>
          </motion.div>
        ))}
      </motion.div>

      <motion.form onSubmit={handleSubmit} className="relative mt-14 w-full max-w-xl rounded-2xl border border-white/10 bg-black/35 p-5 text-left backdrop-blur-md sm:p-7" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
        <h3 className="font-sans text-xl font-semibold text-bone">Have a project in mind?</h3>
        <p className="mt-1 text-sm text-mist">Send a message and your email app will open with the details filled in.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-mist">Your name
            <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-1.5 min-h-11 w-full rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-bone outline-none transition placeholder:text-smoke focus:border-crimson-2" placeholder="Your name" />
          </label>
          <label className="text-xs font-semibold text-mist">Your email
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="mt-1.5 min-h-11 w-full rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-bone outline-none transition placeholder:text-smoke focus:border-crimson-2" placeholder="you@example.com" />
          </label>
        </div>
        <label className="mt-3 block text-xs font-semibold text-mist">Message
          <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1.5 w-full resize-y rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-bone outline-none transition placeholder:text-smoke focus:border-crimson-2" placeholder="Tell me a little about your idea..." />
        </label>
        <button type="submit" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-crimson px-6 text-sm font-bold tracking-wide text-white transition hover:bg-crimson-2">PREPARE EMAIL ↗</button>
      </motion.form>

      <div className="relative mt-12 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
        <button type="button" onClick={() => scrollTo(0, { offset: 0 })} className="hover:text-bone">↺ WATCH AGAIN</button>
        <button type="button" onClick={onReplay} className="hover:text-bone">▶ REPLAY OPENING</button>
      </div>

      <footer className="relative mt-16 w-full px-4 text-center sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="mb-2 text-base"><SeriesMark /></div>
        <p className="text-[11px] leading-relaxed text-smoke">© {new Date().getFullYear()} {profile.displayName}. A personal, streaming-inspired portfolio — not affiliated with any streaming service.</p>
      </footer>
    </section>
  );
}
