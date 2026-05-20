'use client'

import { motion } from 'framer-motion'
import { personal, education, honours } from '@/lib/data'
import MiniTerminal from '../MiniTerminal'

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.85, delay },
})

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#050505]/85 px-6 md:px-12 py-24"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div className="mb-16" {...inView()}>
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Get in touch</span>
          <h2 className="mt-3 text-[2.4rem] md:text-[3.5rem] font-light leading-tight">Contact</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-10">
            <motion.div {...inView(0.08)}>
              <p className="text-white/50 text-sm font-light leading-relaxed max-w-md mb-8">
                Open to remote opportunities worldwide. Let&rsquo;s build something meaningful together.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'Email',    value: personal.email,    href: `mailto:${personal.email}` },
                  { label: 'GitHub',   value: personal.github,   href: personal.githubUrl },
                  { label: 'LinkedIn', value: personal.linkedin, href: personal.linkedinUrl },
                  { label: 'Phone',    value: personal.phone,    href: null },
                ].map(({ label, value, href }) => (
                  <div key={label} className="flex gap-4 items-baseline">
                    <span className="text-white/25 text-xs w-20 shrink-0 uppercase tracking-wider">{label}</span>
                    {href
                      ? <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer"
                           className="text-white/70 text-sm hover:text-white underline underline-offset-2 transition-colors">{value}</a>
                      : <span className="text-white/70 text-sm">{value}</span>
                    }
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...inView(0.15)}>
              <div className="border-t border-white/8 pt-8">
                <span className="text-white/25 text-[10px] uppercase tracking-[0.25em]">Education</span>
                <div className="mt-4">
                  <div className="flex flex-wrap gap-2 items-baseline">
                    <span className="text-white/80 text-sm font-medium">{education[0].degree}</span>
                    <span className="text-white/30 text-xs">@ {education[0].institution}</span>
                  </div>
                  <div className="text-white/40 text-xs mt-1">{education[0].period} · GPA {education[0].gpa}</div>
                  <div className="text-white/30 text-xs mt-2 italic">{education[0].extra}</div>
                </div>
              </div>
            </motion.div>

            <motion.div {...inView(0.2)}>
              <div className="border-t border-white/8 pt-8">
                <span className="text-white/25 text-[10px] uppercase tracking-[0.25em]">Honours</span>
                <div className="mt-4 space-y-2">
                  {honours.map((h, i) => (
                    <div key={i} className="flex gap-3 text-xs text-white/40">
                      <span className="text-white/20 shrink-0">★</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div {...inView(0.12)}>
            <div className="mb-3 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
              <span className="text-white/30 text-xs tracking-wider uppercase">Interactive terminal</span>
            </div>
            <MiniTerminal />
            <p className="mt-3 text-white/20 text-[10px]">
              Try: <span className="text-white/40">contact</span> · <span className="text-white/40">projects</span> · <span className="text-white/40">experience</span> · <span className="text-white/40">sudo hire-me</span>
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-24 pt-8 border-t border-white/8 flex flex-wrap justify-between gap-4 text-white/20 text-xs"
          {...inView(0.25)}
        >
          <span>© 2026 Arta Abbasi Zanjani</span>
          <span>Built with Next.js · Tailwind · Framer Motion</span>
        </motion.div>
      </div>
    </section>
  )
}
