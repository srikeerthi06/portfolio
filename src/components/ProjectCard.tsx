import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px -10% 0px 0px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title}`}
          className="focus-ring relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/15 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/30 sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]"
        >
          <motion.div
            layoutId={`art-${project.id}`}
            className="absolute inset-0 overflow-hidden rounded-2xl"
          >
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.06]">
              <ProjectArt project={project} />
            </div>
          </motion.div>

          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/20 to-black/95" />

          <div className="absolute left-5 top-5 z-10 flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="font-display text-xl leading-none text-crimson-2">S</span>
            <span className="text-[10px] font-bold tracking-[0.34em] text-white/90">ORIGINAL</span>
          </div>

          <span className="absolute right-5 top-5 z-10 rounded border border-white/40 bg-black/40 px-2 py-1 text-[10px] font-bold text-white backdrop-blur sm:right-7 sm:top-7">
            {project.year}
          </span>

          <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 [transform:translateZ(40px)]">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2 sm:text-[11px]">
                {project.genre}
              </p>
              {project.category && (
                <span className="rounded-full border border-crimson-2/50 bg-crimson-2/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/90">
                  {project.category}
                </span>
              )}
            </div>

            <motion.h3
              layoutId={`title-${project.id}`}
              className="max-w-[95%] font-display text-[clamp(1.8rem,3.4vw,3.4rem)] leading-[0.98] tracking-wide text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.8)]"
            >
              {project.title}
            </motion.h3>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-[15px]">
              {project.logline}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 7).map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-black/55 px-2.5 py-1 text-[10px] font-medium text-white/95 backdrop-blur-md sm:text-[11px]"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="flex min-h-11 items-center gap-2 rounded-md bg-white px-5 text-sm font-bold text-black transition group-hover:bg-crimson-2 group-hover:text-white">
                ▶ View Project
              </span>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={`Open ${project.title} demo or showcase in a new tab`}
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                  className="flex min-h-11 items-center gap-2 rounded-md border border-crimson-2/70 bg-crimson-2/15 px-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-crimson-2 hover:bg-crimson-2/30"
                >
                  Demo ↗
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={`Open ${project.title} GitHub repository in a new tab`}
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                  className="flex min-h-11 items-center gap-2 rounded-md border border-white/40 bg-black/55 px-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white hover:bg-black/80"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
