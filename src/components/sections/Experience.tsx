'use client'

import { motion } from 'framer-motion'
import { experience } from '@/lib/data'

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.85, delay },
})

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen bg-[#050505]/85 px-6 md:px-12 py-24"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div className="mb-16" {...inView()}>
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Career</span>
          <h2 className="mt-3 text-[2.4rem] md:text-[3.5rem] font-light leading-tight">Experience</h2>
        </motion.div>

        {experience.map((job, ji) => (
          <div key={ji} className="mb-16">
            <motion.div
              className="flex flex-wrap items-baseline gap-3 mb-8 pb-4 border-b border-white/8"
              {...inView(0.05)}
            >
              <span className="text-xl md:text-2xl font-medium">{job.role}</span>
              <span className="text-white/40">@</span>
              <span className="text-white/70 text-lg">{job.company}</span>
              <span className="ml-auto text-white/30 text-sm">{job.period}</span>
            </motion.div>

            <div className="space-y-8 ml-2 md:ml-6">
              {job.subProjects.map((proj, pi) => (
                <motion.div key={pi} {...inView(0.1 + pi * 0.08)}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-1 h-1 rounded-full bg-white/40" />
                    <span className="text-white/80 font-medium text-sm md:text-base">{proj.name}</span>
                  </div>
                  <ul className="space-y-1.5 ml-4">
                    {proj.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-3 text-white/45 text-xs md:text-sm font-light leading-relaxed">
                        <span className="text-white/20 shrink-0 mt-1">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
