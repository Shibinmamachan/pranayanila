import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { photos, story } from '../data'

export default function StoryTimeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  return (
    <section id="story">
      <h2>Our Story</h2>
      <div className="timeline" ref={ref}>
        <motion.div className="line" style={{ scaleY: scrollYProgress }} />
        {story.map(([title, text, p], i) => (
          <motion.article key={title} initial={{ opacity: 0, x: i % 2 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }}>
            <b />
            <div className="glass">
              <img src={photos[p - 1]} alt="" loading="lazy" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
