import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { photos } from '../data'

export default function PhotoGallery() {
  const [open, setOpen] = useState(null)
  const step = d => setOpen(i => (i + d + photos.length) % photos.length)
  const isOpen = open !== null

  useEffect(() => {
    if (!isOpen) return
    const key = e => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <section id="gallery">
      <h2>Moments in Moonlight</h2>
      <div className="gallery">
        {photos.map((src, i) => (
          <motion.button key={src} className="card" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}`}
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <span><img src={src} alt={`Memory ${i + 1}`} loading="lazy" /></span>
            {i % 3 === 0 && <em>💗</em>}
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.img key={open} src={photos[open]} alt={`Memory ${open + 1}`} onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
              drag="x" dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, { offset }) => Math.abs(offset.x) > 60 && step(offset.x < 0 ? 1 : -1)} />
            <button className="close" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
            <button className="prev" aria-label="Previous photo" onClick={e => { e.stopPropagation(); step(-1) }}><ChevronLeft /></button>
            <button className="next" aria-label="Next photo" onClick={e => { e.stopPropagation(); step(1) }}><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
