'use client'

import { useEffect, useRef } from 'react'

const SECTION_IDS = ['hero', 'about', 'projects', 'experience', 'contact']
const N = 24

interface Node3D { x: number; y: number; z: number; size: number }
interface Config { nodes: Node3D[]; maxDist: number; lineAlpha: number }
interface Packet { a: number; b: number; progress: number; speed: number }

/* ── node generators ── */

function ring(n: number, r: number, zA: number, size: number, a0 = 0): Node3D[] {
  return Array.from({ length: n }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2
    return { x: r * Math.cos(a), y: r * Math.sin(a), z: zA * Math.sin(a + 0.5), size }
  })
}

function fib(n: number, r: number, size: number): Node3D[] {
  const phi = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const rad = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = phi * i
    return { x: Math.cos(theta) * rad * r, y: y * r, z: Math.sin(theta) * rad * r, size }
  })
}

function helix(n: number, strand: 0 | 1): Node3D[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / (n - 1)) * 3 * Math.PI + strand * Math.PI
    const y = (i / (n - 1)) * 1.7 - 0.85
    return { x: 0.52 * Math.cos(a), y, z: 0.52 * Math.sin(a), size: 2.4 + (1 - i / n) }
  })
}

function converge(n: number): Node3D[] {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    const a = t * 4.5 * Math.PI
    const r = 0.85 * (1 - t * 0.72)
    return { x: r * Math.cos(a), y: 0.65 - t * 1.2, z: r * Math.sin(a), size: 1.8 + t * 4 }
  })
}

/* ── 5 section configs (24 nodes each) ── */

const CONFIGS: Config[] = [
  // 0: hero – concentric orbital rings
  {
    nodes: [
      { x: 0, y: 0, z: 0, size: 9 },
      ...ring(6, 0.32, 0.18, 3.5),
      ...ring(9, 0.62, 0.36, 2.5, 0.4),
      ...ring(8, 0.90, 0.42, 1.8, 0.8),
    ], // 1+6+9+8 = 24
    maxDist: 0.44, lineAlpha: 0.22,
  },
  // 1: about – Fibonacci sphere (knowledge web)
  {
    nodes: fib(24, 0.78, 2.4),
    maxDist: 0.52, lineAlpha: 0.14,
  },
  // 2: projects – 5-cluster constellation
  {
    nodes: [
      ...ring(5, 0.58, 0.22, 4.5, -Math.PI / 2),
      ...ring(5, 0.78, 0.30, 2.2, -Math.PI / 2 + 0.32),
      ...ring(5, 0.42, 0.28, 2.2, -Math.PI / 2 - 0.32),
      ...ring(5, 0.66, 0.36, 1.9, -Math.PI / 2 + 0.64),
      { x: 0,    y: 0,    z:  0.15, size: 3.0 },
      { x: 0,    y: 0,    z: -0.15, size: 2.5 },
      { x: 0.12, y: 0.12, z:  0.40, size: 2.0 },
      { x: -0.12, y: -0.12, z: -0.40, size: 2.0 },
    ], // 5+5+5+5+4 = 24
    maxDist: 0.30, lineAlpha: 0.12,
  },
  // 3: experience – double helix
  {
    nodes: [...helix(12, 0), ...helix(12, 1)], // 24
    maxDist: 0.36, lineAlpha: 0.20,
  },
  // 4: contact – converging spiral + apex hub
  {
    nodes: [
      ...converge(20),
      { x: 0,    y:  0.65, z:  0.00, size: 8.5 },
      { x: 0.05, y:  0.52, z:  0.08, size: 3.0 },
      { x: -0.05, y: 0.58, z: -0.06, size: 2.5 },
      { x: 0.08, y:  0.60, z: -0.04, size: 2.0 },
    ], // 20+4 = 24
    maxDist: 0.34, lineAlpha: 0.20,
  },
]

export default function Canvas3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const ctx = canvas.getContext('2d')!

    let W = window.innerWidth
    let H = window.innerHeight
    let configIdx = 0
    let rafId = 0
    let t = 0
    let mouseX = -9999
    let mouseY = -9999

    /* node state */
    const curX = new Float32Array(N)
    const curY = new Float32Array(N)
    const curZ = new Float32Array(N)
    const tgtX = new Float32Array(N)
    const tgtY = new Float32Array(N)
    const tgtZ = new Float32Array(N)
    const curSz = new Float32Array(N)
    const tgtSz = new Float32Array(N)
    const phase = Array.from({ length: N }, () => Math.random() * Math.PI * 2)

    /* data packets */
    const packets: Packet[] = Array.from({ length: 5 }, (_, i) => ({
      a: (i * 5) % N,
      b: (i * 5 + 8) % N,
      progress: i * 0.2,
      speed: 0.005 + i * 0.0012,
    }))

    function applyConfig(idx: number) {
      configIdx = idx
      const cfg = CONFIGS[idx]
      for (let i = 0; i < N; i++) {
        tgtX[i] = cfg.nodes[i].x
        tgtY[i] = cfg.nodes[i].y
        tgtZ[i] = cfg.nodes[i].z
        tgtSz[i] = cfg.nodes[i].size
      }
    }

    function init() {
      const cfg = CONFIGS[0]
      for (let i = 0; i < N; i++) {
        curX[i] = cfg.nodes[i].x; tgtX[i] = curX[i]
        curY[i] = cfg.nodes[i].y; tgtY[i] = curY[i]
        curZ[i] = cfg.nodes[i].z; tgtZ[i] = curZ[i]
        curSz[i] = cfg.nodes[i].size; tgtSz[i] = curSz[i]
      }
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1
      W = window.innerWidth
      H = window.innerHeight
      canvas!.width  = W * dpr
      canvas!.height = H * dpr
      canvas!.style.width  = W + 'px'
      canvas!.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function frame() {
      ctx.clearRect(0, 0, W, H)
      t += 0.01

      /* lerp toward targets */
      for (let i = 0; i < N; i++) {
        curX[i]  += (tgtX[i]  - curX[i])  * 0.032
        curY[i]  += (tgtY[i]  - curY[i])  * 0.032
        curZ[i]  += (tgtZ[i]  - curZ[i])  * 0.032
        curSz[i] += (tgtSz[i] - curSz[i]) * 0.04
      }

      /* slow Y-axis rotation */
      const rotY = t * 0.004
      const cosR = Math.cos(rotY)
      const sinR = Math.sin(rotY)

      /* perspective projection */
      const foc   = 2.8
      const scale = Math.min(W, H) * 0.38

      const px  = new Float32Array(N)
      const py  = new Float32Array(N)
      const pz  = new Float32Array(N) // rotated Z → depth

      for (let i = 0; i < N; i++) {
        const amp = curSz[i] * 0.007
        const fx  = curX[i] + Math.sin(t * 0.80 + phase[i]) * amp
        const fy  = curY[i] + Math.cos(t * 0.60 + phase[i]) * amp

        // Y-axis rotation
        const rx = fx * cosR + curZ[i] * sinR
        const rz = -fx * sinR + curZ[i] * cosR

        const denom = Math.max(0.01, foc - rz)
        const d = foc / denom
        pz[i] = rz
        px[i] = W / 2 + rx * scale * d
        py[i] = H / 2 + fy * scale * d
      }

      /* mouse repulsion (screen space) */
      const vx = px.slice()
      const vy = py.slice()
      for (let i = 0; i < N; i++) {
        const mdx = vx[i] - mouseX
        const mdy = vy[i] - mouseY
        const md  = Math.sqrt(mdx * mdx + mdy * mdy)
        if (md < 110 && md > 0) {
          const f = ((110 - md) / 110) * 40
          vx[i] += (mdx / md) * f
          vy[i] += (mdy / md) * f
        }
      }

      /* depth sort: back → front */
      const order = Array.from({ length: N }, (_, i) => i)
      order.sort((a, b) => pz[a] - pz[b])

      const cfg  = CONFIGS[configIdx]
      const maxD = cfg.maxDist * Math.min(W, H)

      /* draw edges */
      for (let oi = 0; oi < N; oi++) {
        for (let oj = oi + 1; oj < N; oj++) {
          const i = order[oi], j = order[oj]
          const dx   = vx[i] - vx[j]
          const dy   = vy[i] - vy[j]
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxD) {
            const avgZ     = (pz[i] + pz[j]) * 0.5
            const depthMul = Math.max(0.05, 0.45 + avgZ * 0.45)
            const a        = (1 - dist / maxD) * cfg.lineAlpha * depthMul
            ctx.beginPath()
            ctx.strokeStyle = `rgba(255,255,255,${a.toFixed(3)})`
            ctx.lineWidth   = Math.max(0.3, 0.5 + avgZ * 0.5)
            ctx.moveTo(vx[i], vy[i])
            ctx.lineTo(vx[j], vy[j])
            ctx.stroke()
          }
        }
      }

      /* data packets */
      for (const pkt of packets) {
        pkt.progress += pkt.speed
        if (pkt.progress >= 1) {
          pkt.progress = 0
          pkt.a = Math.floor(Math.random() * N)
          pkt.b = Math.floor(Math.random() * N)
        }
        const xi  = vx[pkt.a], yi = vy[pkt.a]
        const xj  = vx[pkt.b], yj = vy[pkt.b]
        const ppx = xi + (xj - xi) * pkt.progress
        const ppy = yi + (yj - yi) * pkt.progress
        const pa  = Math.sin(pkt.progress * Math.PI) * 0.9
        if (pa > 0.08) {
          const packetR = Math.min(W, H) * 0.007
          const grd = ctx.createRadialGradient(ppx, ppy, 0, ppx, ppy, packetR)
          grd.addColorStop(0, `rgba(255,255,255,${pa.toFixed(2)})`)
          grd.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.beginPath()
          ctx.arc(ppx, ppy, packetR, 0, Math.PI * 2)
          ctx.fillStyle = grd
          ctx.fill()
        }
      }

      /* draw nodes (back → front) */
      for (const i of order) {
        const baseR = curSz[i]
        const depth = 0.75 + pz[i] * 0.35  // 0.40 → 1.10
        const r     = Math.max(0.5, baseR * depth)
        const alpha = Math.max(0.08, Math.min(0.92, 0.50 + pz[i] * 0.38))

        if (baseR >= 5) {
          /* outer glow */
          const g = ctx.createRadialGradient(vx[i], vy[i], 0, vx[i], vy[i], r * 7)
          g.addColorStop(0, `rgba(255,255,255,${(alpha * 0.13).toFixed(3)})`)
          g.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.beginPath()
          ctx.arc(vx[i], vy[i], r * 7, 0, Math.PI * 2)
          ctx.fillStyle = g
          ctx.fill()

          /* expanding pulse ring */
          const pulse  = ((t * 1.1 + phase[i]) % 1)
          const pulseR = r * (1.2 + pulse * 2.8)
          const pulseA = (1 - pulse) * 0.22 * alpha
          ctx.beginPath()
          ctx.arc(vx[i], vy[i], pulseR, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(255,255,255,${pulseA.toFixed(3)})`
          ctx.lineWidth   = 1.2
          ctx.stroke()
        } else if (baseR >= 3) {
          /* mid-size inner glow */
          const g = ctx.createRadialGradient(vx[i], vy[i], 0, vx[i], vy[i], r * 3.5)
          g.addColorStop(0, `rgba(255,255,255,${(alpha * 0.10).toFixed(3)})`)
          g.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.beginPath()
          ctx.arc(vx[i], vy[i], r * 3.5, 0, Math.PI * 2)
          ctx.fillStyle = g
          ctx.fill()
        }

        /* core dot */
        ctx.beginPath()
        ctx.arc(vx[i], vy[i], r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(frame)
    }

    function detectSection() {
      const scrollEl = document.getElementById('main-scroll')
      if (!scrollEl) return
      const containerRect = scrollEl.getBoundingClientRect()
      const threshold     = scrollEl.clientHeight * 0.4
      let best = 0
      for (let i = 0; i < SECTION_IDS.length; i++) {
        const el = document.getElementById(SECTION_IDS[i])
        if (!el) continue
        const elTop = el.getBoundingClientRect().top - containerRect.top
        if (elTop <= threshold) best = i
      }
      if (best !== configIdx) applyConfig(best)
    }

    const onMouseMove  = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY }
    const onMouseLeave = () => { mouseX = -9999; mouseY = -9999 }

    resize()
    init()
    frame()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)

    const timer = setTimeout(() => {
      document.getElementById('main-scroll')
        ?.addEventListener('scroll', detectSection, { passive: true })
    }, 100)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(timer)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.getElementById('main-scroll')?.removeEventListener('scroll', detectSection)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />
}
