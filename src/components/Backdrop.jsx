import { useEffect, useState } from 'react'
import { photos } from '../data'

const list = (n, f) => Array.from({ length: n }, (_, i) => f(i))

// Scenery behind the page: photo slideshow, aurora, shooting stars, sky lanterns and fireflies.
export default function Backdrop() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setN(v => (v + 1) % photos.length), 7000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="backdrop" aria-hidden="true">
      {photos.map((src, i) => (
        <div key={src} className={`slide ${i === n ? 'show' : ''}`} style={{ backgroundImage: `url(${src})` }} />
      ))}
      <div className="aurora" />
      {list(3, i => <b key={i} className="shoot" style={{ top: `${8 + i * 17}%`, animationDelay: `${i * 3.3}s` }} />)}
      {list(9, i => <b key={i} className="lantern" style={{ left: `${(i * 37) % 95}%`, animationDelay: `-${i * 4.3}s`, scale: `${0.6 + (i % 3) * 0.25}` }} />)}
      {list(18, i => <b key={i} className="firefly" style={{ left: `${(i * 53) % 97}%`, top: `${(i * 29) % 93}%`, animationDelay: `-${i * 0.9}s` }} />)}
    </div>
  )
}
