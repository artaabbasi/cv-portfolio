import Navbar from '@/components/Navbar'
import BorderFrame from '@/components/BorderFrame'
import ClientCanvas from '@/components/ClientCanvas'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <ClientCanvas />
      <Navbar />
      <BorderFrame />
      <main
        id="main-scroll"
        className="relative h-screen overflow-y-scroll"
        style={{ scrollSnapType: 'y mandatory', zIndex: 1 }}
      >
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  )
}
