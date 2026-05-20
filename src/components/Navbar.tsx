'use client'

import { useEffect, useState, useRef } from 'react'

const NAV_ITEMS = [
  { label: 'Home',    href: 'hero' },
  { label: 'About',   href: 'about' },
  { label: 'Work',    href: 'projects' },
  { label: 'Contact', href: 'contact' },
]

export default function Navbar() {
  const [active, setActive] = useState(0)
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 })
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const scrollEl = document.getElementById('main-scroll')
    if (!scrollEl) return

    function detectActive() {
      // midpoint 35% from top of the visible scroll area
      const midpoint = scrollEl!.scrollTop + scrollEl!.clientHeight * 0.35
      let best = 0
      for (let i = 0; i < NAV_ITEMS.length; i++) {
        const el = document.getElementById(NAV_ITEMS[i].href)
        if (el && el.offsetTop <= midpoint) best = i
      }
      setActive(best)
    }

    detectActive()
    scrollEl.addEventListener('scroll', detectActive, { passive: true })
    return () => scrollEl.removeEventListener('scroll', detectActive)
  }, [])

  useEffect(() => {
    const el = itemRefs.current[active]
    if (!el) return
    const parent = el.parentElement?.parentElement
    if (!parent) return
    const pRect = parent.getBoundingClientRect()
    const eRect = el.getBoundingClientRect()
    setIndicatorStyle({ width: eRect.width, left: eRect.left - pRect.left })
  }, [active])

  function scrollTo(id: string) {
    const scrollEl = document.getElementById('main-scroll')
    const target   = document.getElementById(id)
    if (scrollEl && target) {
      scrollEl.scrollTo({ top: target.offsetTop, behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 left-0 p-3 xl:p-0 xl:top-6 xl:left-auto xl:right-8 z-50">
      <div className="relative flex items-center bg-black/50 backdrop-blur-md border border-white/10 rounded-full p-2 shadow-2xl">
        <div
          className="absolute bg-white rounded-full h-[calc(100%-16px)] top-2 transition-all duration-300 ease-in-out"
          style={{ width: indicatorStyle.width, left: indicatorStyle.left, zIndex: 0 }}
        />
        {NAV_ITEMS.map((item, i) => (
          <a
            key={item.href}
            ref={el => { itemRefs.current[i] = el }}
            href={`#${item.href}`}
            onClick={e => { e.preventDefault(); scrollTo(item.href); setActive(i) }}
            className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 z-10 ${
              active === i ? 'text-black' : 'text-white/60 hover:text-white'
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
