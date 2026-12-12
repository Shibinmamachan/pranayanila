import { motion, useScroll } from 'framer-motion'
export default function Navbar({ onLetter }) {
  const { scrollYProgress } = useScroll()
  return (
    <nav>
      <a href="#home" className="brand">Pranayanila</a>
      <div>
        <a href="#story">Our Story</a>
        <a href="#gallery">Gallery</a>
        <a href="#music">Music</a>
        <button onClick={onLetter}>Letter</button>
      </div>
      <motion.i style={{ scaleX: scrollYProgress }} />
    </nav>
  )
}
