'use client'

import { motion } from 'framer-motion'
import { projects } from '@/lib/data'

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.85, delay },
})

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-black/85 px-6 md:px-12 py-24"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div className="mb-16" {...inView()}>
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Portfolio</span>
          <h2 className="mt-3 text-[2.4rem] md:text-[3.5rem] font-light leading-tight">Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.name}
              className="bg-black/60 p-6 md:p-8 flex flex-col group cursor-default hover:bg-black/80 transition-colors"
              {...inView(i * 0.06)}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="text-white/90 font-medium text-sm md:text-base leading-snug">{proj.name}</h3>
                {proj.url && (
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/25 hover:text-white/60 text-xs shrink-0 mt-0.5 transition-colors"
                    onClick={e => e.stopPropagation()}
                  >
                    ↗
                  </a>
                )}
              </div>

              <span className="text-white/30 text-[10px] tracking-wider uppercase mb-3">{proj.type}</span>

              <p className="text-white/45 text-xs font-light leading-relaxed flex-1 mb-4">{proj.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {proj.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 border border-white/8 text-white/35 text-[10px] rounded group-hover:border-white/15 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
