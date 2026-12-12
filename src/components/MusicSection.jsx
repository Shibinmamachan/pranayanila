import { motion } from 'framer-motion'
import { Controls, Wave } from './MusicPlayer'

export default function MusicSection(props) {
  return (
    <section id="music">
      <h2>Our Song</h2>
      <motion.div className="glass album" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className={`disc ${props.playing ? 'spin' : ''}`}><span>🌙</span></div>
        <div>
          <h3 className="script">Pranayanila</h3>
          <p>Movie: Teja Bhai & Family</p>
          <Wave playing={props.playing} bars={24} />
          <Controls {...props} />
        </div>
      </motion.div>
    </section>
  )
}
