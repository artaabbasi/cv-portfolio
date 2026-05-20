'use client'

import { useEffect, useRef } from 'react'

interface Node { x: number; y: number; vx: number; vy: number; size: number; phase: number }
interface Packet { from: number; to: number; t: number; speed: number }

export default function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let animId = 0

    function resize() {
      if (!canvas || !ctx) return
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const N = 10
    const nodes: Node[] = []

    function init() {
      if (!canvas) return
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      const cx = W / 2, cy = H / 2
      nodes.length = 0
      // Central node
      nodes.push({ x: cx, y: cy, vx: 0, vy: 0, size: 6, phase: 0 })
      // Ring nodes
      for (let i = 0; i < N - 1; i++) {
        const a = (i / (N - 1)) * Math.PI * 2 + 0.4
        const r = Math.min(W, H) * 0.28 + (Math.random() - 0.5) * 30
        nodes.push({
          x: cx + Math.cos(a) * r,
          y: cy + Math.sin(a) * r,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          size: 2.5 + Math.random() * 2,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }
    init()

    const packets: Packet[] = []
    for (let i = 0; i < 7; i++) {
      packets.push({ from: 0, to: 1 + (i % (N - 1)), t: Math.random(), speed: 0.004 + Math.random() * 0.004 })
    }

    function draw() {
      if (!canvas || !ctx) return
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      ctx.clearRect(0, 0, W, H)

      // Move nodes
      nodes.forEach((n, i) => {
        if (i === 0) { n.x = W / 2; n.y = H / 2; return }
        n.x += n.vx
        n.y += n.vy
        n.phase += 0.018
        const m = 70
        if (n.x < m || n.x > W - m) n.vx *= -1
        if (n.y < m || n.y > H - m) n.vy *= -1
      })

      // Draw connections
      const maxD = Math.min(W, H) * 0.42
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x
          const dy = nodes[j].y - nodes[i].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < maxD) {
            const a = (1 - d / maxD) * 0.22
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(255,255,255,${a})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Packets
      packets.forEach(p => {
        p.t += p.speed
        if (p.t >= 1) {
          p.t = 0
          p.from = p.to
          const choices = nodes.map((_, i) => i).filter(i => i !== p.to)
          p.to = choices[Math.floor(Math.random() * choices.length)]
        }
        const f = nodes[p.from], t = nodes[p.to]
        const x = f.x + (t.x - f.x) * p.t
        const y = f.y + (t.y - f.y) * p.t
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255,255,255,0.9)'
        ctx.fill()
      })

      // Nodes
      nodes.forEach((n, i) => {
        const s = n.size + Math.sin(n.phase) * (i === 0 ? 2.5 : 1.2)
        if (i === 0) {
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 36)
          g.addColorStop(0, 'rgba(255,255,255,0.18)')
          g.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.beginPath()
          ctx.arc(n.x, n.y, 36, 0, Math.PI * 2)
          ctx.fillStyle = g
          ctx.fill()
        }
        ctx.beginPath()
        ctx.arc(n.x, n.y, s, 0, Math.PI * 2)
        ctx.fillStyle = i === 0 ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.8)'
        ctx.fill()
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="w-full h-full" />
}
