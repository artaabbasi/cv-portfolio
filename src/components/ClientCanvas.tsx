'use client'

import dynamic from 'next/dynamic'

const Canvas3D = dynamic(() => import('./Canvas3D'), { ssr: false })

export default function ClientCanvas() {
  return <Canvas3D />
}
