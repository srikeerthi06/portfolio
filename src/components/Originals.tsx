import { useRef } from 'react';
import { motion } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import { useAutoScrollRail } from '../hooks/useAutoScrollRail';
import { EASE, RevealText } from './fx';
import ProjectCard from './ProjectCard';

export default function Originals({
  onOpen,
}: {
  onOpen: (p: Project) => void;
}) {
  const rail = useRef<HTMLDivElement>(null);

  useAutoScrollRail(rail, 80);

  return (
    <div className="py-6">
      <div className="gutter mb-6">
        <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
          <span className="h-px w-8 bg-crimson-2" />
          {projects.length} Originals · {projects[0].year}
        </p>

        <RevealText
          as="h2"
          text="ORIGINALS"
          className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] text-bone"
        />

        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">
          Explore my projects across AI, emergency response, healthcare,
          robotics and full-stack development. Open any title for the full story.
        </p>

        <p className="mt-6 text-xs tracking-[0.24em] text-smoke">
          AUTO-SCROLLING · HOVER OR TOUCH TO PAUSE
        </p>
      </div>

      <motion.div
        ref={rail}
        className="rail gutter flex gap-4 overflow-x-auto pb-6"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
        aria-label="Projects automatically scrolling horizontally"
      >
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            onOpen={() => onOpen(p)}
          />
        ))}

        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          data-cursor="link"
          className="group flex aspect-[3/4] w-[70vw] shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">
            ↗
          </span>

          <span className="font-display text-3xl tracking-wide text-bone">
            More on GitHub
          </span>

          <span className="text-xs text-mist">
            github.com/srikeerthi06
          </span>
        </a>
      </motion.div>
    </div>
  );
}