'use client'

import { motion } from 'framer-motion'
import { skillGroups, personal } from '@/lib/data'

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, delay },
})

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-black/85 px-6 md:px-12 py-24"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div className="mb-16" {...inView()}>
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Profile</span>
          <h2 className="mt-3 text-[2.4rem] md:text-[3.5rem] font-light leading-tight">About</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div {...inView(0.1)}>
            <p className="text-white/60 text-sm md:text-base font-light leading-[1.9]">
              {personal.summary}
            </p>
            <div className="mt-8 space-y-3">
              {[
                { k: 'Experience', v: '5+ years' },
                { k: 'Domains',    v: 'FinTech · InsurTech · EdTech' },
                { k: 'Location',   v: 'Iran 🇮🇷' },
                { k: 'Email',      v: personal.email, link: `mailto:${personal.email}` },
              ].map(({ k, v, link }) => (
                <div key={k} className="flex gap-4 text-sm">
                  <span className="text-white/30 w-28 shrink-0">{k}</span>
                  {link
                    ? <a href={link} className="text-white/80 hover:text-white underline underline-offset-2">{v}</a>
                    : <span className="text-white/80">{v}</span>
                  }
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...inView(0.2)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillGroups.map((g, i) => (
                <motion.div key={g.label} {...inView(0.1 + i * 0.04)}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs opacity-60">{g.icon}</span>
                    <span className="text-white/40 text-[10px] uppercase tracking-[0.2em]">{g.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.slice(0, 4).map(item => (
                      <span
                        key={item}
                        className="px-2 py-0.5 border border-white/10 text-white/60 text-[10px] rounded hover:border-white/25 hover:text-white/80 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                    {g.items.length > 4 && (
                      <span className="px-2 py-0.5 text-white/25 text-[10px]">+{g.items.length - 4}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
