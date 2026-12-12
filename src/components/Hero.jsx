import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Garden from './Garden'
const go = id => document.getElementById(id).scrollIntoView({ behavior: 'smooth' })
const rise = delay => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 1.2 } })

export default function Hero() {
  const { scrollY } = useScroll()
  const moonY = useTransform(scrollY, [0, 900], [0, 260])
  const cloudY = useTransform(scrollY, [0, 900], [0, 110])
  return (
    <header id="home" className="hero">
      <motion.div className="moon" style={{ y: moonY }} />
      <motion.div className="clouds" style={{ y: cloudY }}><span /><span /><span /></motion.div>
      <h1 aria-label="Pranayanila">
        {[...'PRANAYANILA'].map((c, i) => (
          <motion.span key={i} className="letter" aria-hidden="true" {...rise(0.3 + i * 0.09)}>{c}</motion.span>
        ))}
        <span className="beat" aria-hidden="true">❤️</span>
      </h1>
      <motion.p className="script" {...rise(1.1)}>Bexa, a little story written in moonlight...</motion.p>
      <motion.button className="glow" onClick={() => go('story')} {...rise(1.7)} whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}>
        Enter Our World
      </motion.button>
      <Garden />
      <button className="down" onClick={() => go('story')} aria-label="Scroll down"><ChevronDown /></button>
    </header>
  )
}
