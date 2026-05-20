'use client'

import { motion } from 'framer-motion'

interface PhilosophySlide {
  id: string
  note: string
  tagline: string
  noteAlign: 'left' | 'right'
  taglineAlign: 'left' | 'right'
}

const SLIDES: PhilosophySlide[] = [
  {
    id: 'phil1',
    note: 'Asking the right questions is the hardest part. Building isn\'t hard — knowing what and how to build is.',
    tagline: 'Perceive. Design. Develop.',
    noteAlign: 'left',
    taglineAlign: 'right',
  },
  {
    id: 'phil2',
    note: 'AI can generate code. But only humans can define direction, intent, and accountability.',
    tagline: 'Think in systems, not scripts.',
    noteAlign: 'right',
    taglineAlign: 'left',
  },
  {
    id: 'phil3',
    note: '50% latency reduction, zero data-integrity incidents — not luck. It\'s composite indexing, sharding, and deliberate architecture.',
    tagline: 'Performance is intentional.',
    noteAlign: 'left',
    taglineAlign: 'right',
  },
  {
    id: 'phil4',
    note: 'Mentoring engineers, writing ADRs, building code review culture — these are the real force multipliers.',
    tagline: 'Lead to elevate.',
    noteAlign: 'right',
    taglineAlign: 'left',
  },
]

function Slide({ id, note, tagline, noteAlign, taglineAlign }: PhilosophySlide) {
  const noteClasses =
    noteAlign === 'left'
      ? 'top-[12%] left-4 md:left-10 text-left max-w-[46%]'
      : 'top-[12%] right-4 md:right-10 text-right max-w-[46%]'
  const taglineClasses =
    taglineAlign === 'right'
      ? 'bottom-[7%] right-4 md:right-10 text-right'
      : 'bottom-[7%] left-4 md:left-10 text-left'

  return (
    <section
      id={id}
      className="relative h-screen flex items-center overflow-hidden"
      style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
    >
      <div className="absolute inset-0 flex items-center pointer-events-none">
        <div className="w-full border-t border-white/[0.04]" />
      </div>

      <motion.div
        className={`absolute ${noteClasses} z-10`}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9 }}
      >
        <p className="text-white/45 text-xs md:text-sm font-light leading-relaxed">{note}</p>
      </motion.div>

      <motion.div
        className={`absolute ${taglineClasses} z-10`}
        initial={{ opacity: 0, x: taglineAlign === 'right' ? 60 : -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1, delay: 0.15 }}
      >
        <h2 className="font-medium text-[7vw] md:text-[5vw] leading-tight">{tagline}</h2>
      </motion.div>
    </section>
  )
}

export default function Philosophy() {
  return (
    <>
      {SLIDES.map(s => (
        <Slide key={s.id} {...s} />
      ))}
    </>
  )
}
