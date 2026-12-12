import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import Backdrop from './components/Backdrop'
import Effects from './components/Effects'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StoryTimeline from './components/StoryTimeline'
import PhotoGallery from './components/PhotoGallery'
import MusicSection from './components/MusicSection'
import MusicPlayer from './components/MusicPlayer'
import Letter from './components/Letter'
import Footer from './components/Footer'

const SRC = '/music/pranayanila.mp3'

export default function App() {
  const audio = useRef(null)
  const [ready, setReady] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)

  const [letterOpen, setLetterOpen] = useState(true)
  const start = () => audio.current.play().catch(() => {})

  // Try to play as soon as the site opens. If the browser blocks it, opening the letter starts it.
  useEffect(() => { start() }, [])
  useEffect(() => { if (audio.current) audio.current.volume = volume }, [volume])

  const toggle = () => {
    const a = audio.current
    if (!ready) return
    if (a.paused) a.play().catch(() => setPlaying(false))
    else a.pause()
  }
  const music = { ready, playing, toggle, volume, setVolume }

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audio} src={SRC} loop preload="auto" onError={() => setReady(false)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <motion.div className="veil" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 1.6 }} />
      <Backdrop />
      <Effects />
      <Navbar onLetter={() => setLetterOpen(true)} />
      <Letter open={letterOpen} onOpen={start} onClose={() => setLetterOpen(false)} />
      <main>
        <Hero />
        <StoryTimeline />
        <PhotoGallery />
        <MusicSection {...music} />
      </main>
      <Footer />
      <MusicPlayer {...music} />
    </MotionConfig>
  )
}
