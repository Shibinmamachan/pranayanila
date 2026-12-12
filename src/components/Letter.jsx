import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { letter } from '../data'

export default function Letter({ open, onOpen, onClose }) {
  const [stage, setStage] = useState('sealed')

  useEffect(() => {
    if (!open) return setStage('sealed')
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [open])
  useEffect(() => {
    if (stage !== 'opening') return
    const t = setTimeout(() => setStage('reading'), 2000)
    return () => clearTimeout(t)
  }, [stage])

  const unseal = () => { onOpen(); setStage('opening') }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="letterbox" role="dialog" aria-modal="true" aria-label="A letter for Bexa"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          {stage !== 'reading' ? (
            <motion.button className={`envelope ${stage}`} onClick={unseal} disabled={stage === 'opening'}
              initial={{ y: 60, scale: 0.8 }} animate={{ y: 0, scale: 1 }}>
              <span className="paper">For my Bexa ❤️</span>
              <span className="pocket" />
              <span className="flap" />
              <span className="seal">❤</span>
              <span className="hint">{stage === 'sealed' ? 'Bexa, tap to open your letter' : ''}</span>
            </motion.button>
          ) : (
            <motion.article className="sheet" initial={{ opacity: 0, scale: 0.6, rotateX: -70 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ duration: 1.1 }}>
              {letter.map((line, i) => (
                <motion.p key={line} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.7 }}>{line}</motion.p>
              ))}
              <button className="glow" onClick={onClose}>Step into our world</button>
            </motion.article>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
