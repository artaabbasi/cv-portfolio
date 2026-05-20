'use client'

import { motion } from 'framer-motion'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay },
})

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen overflow-hidden"
      style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
    >
      {/* Name block – top left */}
      <div className="absolute top-[8%] left-0 px-6 md:px-10 z-10">
        <motion.h1
          className="text-[2rem] md:text-[3.8rem] lg:text-[5.2rem] leading-[1.05] font-light tracking-[0.04em] uppercase"
          {...fade(0.15)}
        >
          Arta Abbasi Zanjani
        </motion.h1>
        <motion.p
          className="mt-3 text-white/45 text-[0.65rem] md:text-xs lg:text-sm font-light tracking-[0.22em] uppercase"
          {...fade(0.35)}
        >
          Tech Lead · Software Architect · Distributed Systems
        </motion.p>
      </div>

      {/* Brief description – bottom left */}
      <motion.div
        className="absolute bottom-[12%] left-6 md:left-10 z-10 max-w-[42%]"
        {...fade(0.55)}
      >
        <p className="text-white/35 text-[0.65rem] md:text-xs font-light leading-relaxed tracking-wide">
          5+ years engineering high-performance distributed systems<br />
          across FinTech, InsurTech &amp; EdTech — from digital wallets<br />
          handling millions of transactions to AI-driven platforms.
        </p>
        <div className="mt-4 flex gap-6 text-white/20 text-[0.6rem] tracking-[0.15em] uppercase">
          <span>Python · FastAPI</span>
          <span>PostgreSQL · Redis</span>
          <span>Clean Architecture</span>
        </div>
      </motion.div>

      {/* Tagline – bottom right */}
      <motion.div
        className="absolute bottom-[8%] right-4 md:right-10 z-10 text-right"
        {...fade(0.65)}
      >
        <h2 className="font-medium text-[8vw] md:text-[5.8vw] leading-[1.1]">
          Architect.<br />Engineer.<br />Lead.
        </h2>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ delay: 1.3 }}
      >
        <div className="w-px h-8 bg-white/40" />
        <span className="text-[9px] tracking-widest text-white/40 uppercase">scroll</span>
      </motion.div>
    </section>
  )
}
