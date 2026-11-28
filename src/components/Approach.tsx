
import { motion } from 'framer-motion';
import { EASE, SectionHeading, Tilt } from './fx';

const steps = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Understand the problem',
    description:
      'Understand the requirements, identify the real problem, research the users and define what success should look like.',
    tags: ['Research', 'Requirements', 'Problem Solving'],
  },
  {
    number: '02',
    title: 'Architect',
    subtitle: 'Plan before building',
    description:
      'Choose suitable technologies, design the system architecture, plan data flows and break the solution into manageable modules.',
    tags: ['System Design', 'Architecture', 'Planning'],
  },
  {
    number: '03',
    title: 'Develop',
    subtitle: 'Turn ideas into products',
    description:
      'Build responsive interfaces, implement backend services and integrate databases, APIs and intelligent features.',
    tags: ['Frontend', 'Backend', 'Integration'],
  },
  {
    number: '04',
    title: 'Validate',
    subtitle: 'Test and improve',
    description:
      'Test functionality, identify bugs, validate integrations and refine the user experience through continuous improvements.',
    tags: ['Testing', 'Debugging', 'Optimization'],
  },
  {
    number: '05',
    title: 'Deploy',
    subtitle: 'Deliver real-world value',
    description:
      'Prepare production builds, configure deployment, verify the live application and continue improving it based on feedback.',
    tags: ['Deployment', 'Git', 'Maintenance'],
  },
];

export default function Approach() {
  return (
    <>
      <SectionHeading
        kicker="My engineering process"
        title="How I Work"
      />

      <div className="gutter">
        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-mist sm:text-base">
          Every meaningful product starts with a problem. I follow
          a structured process to transform ideas into practical,
          reliable software.
        </p>

        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                margin: '-8% 0px',
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.09,
                ease: EASE,
              }}
            >
              <Tilt max={5} className="h-full rounded-2xl">
                <article className="group relative flex h-full min-h-[290px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-2 p-5 transition duration-500 hover:border-crimson-2/50 hover:bg-ink-3">
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-crimson/10 blur-3xl transition group-hover:bg-crimson/25" />

                  <div className="relative flex items-center justify-between">
                    <span className="font-display text-5xl leading-none text-crimson-2">
                      {step.number}
                    </span>

                    <span className="text-xs font-bold tracking-[0.2em] text-smoke">
                      PHASE {step.number}
                    </span>
                  </div>

                  <h3 className="relative mt-8 font-display text-3xl tracking-wide text-bone">
                    {step.title}
                  </h3>

                  <p className="relative mt-1 text-xs font-semibold uppercase tracking-wider text-crimson-2">
                    {step.subtitle}
                  </p>

                  <p className="relative mt-4 text-sm leading-relaxed text-mist">
                    {step.description}
                  </p>

                  <div className="relative mt-auto flex flex-wrap gap-1.5 pt-6">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[10px] text-bone/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-10 border-l-2 border-crimson-2 pl-5 font-serif text-xl italic leading-relaxed text-bone sm:text-2xl"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: EASE,
          }}
        >
          I don't just write code. I focus on understanding problems,
          building thoughtful solutions and delivering software
          that creates value.
        </motion.p>
      </div>
    </>
  );
}
