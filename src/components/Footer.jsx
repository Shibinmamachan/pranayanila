import { motion } from 'framer-motion'
import Garden from './Garden'
export default function Footer() {
  return (
    <footer>
      <motion.p className="script" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4 }}>
        Some moments become memories, and some memories become forever. ❤️
      </motion.p>
      <button className="glow" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>Replay Our Memories</button>
      <Garden />
    </footer>
  )
}
