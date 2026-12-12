import { useState } from 'react'
import { Music, Pause, Play, Volume2, X } from 'lucide-react'

export const Wave = ({ playing, bars = 12 }) => (
  <div className={`wave ${playing ? 'on' : ''}`} aria-hidden="true">
    {Array.from({ length: bars }, (_, i) => <i key={i} style={{ animationDelay: `-${(i * 7) % 11 / 10}s` }} />)}
  </div>
)

export function Controls({ ready, playing, toggle, volume, setVolume }) {
  return (
    <>
      <div className="controls">
        <button className="round" onClick={toggle} disabled={!ready} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause /> : <Play />}
        </button>
        <Volume2 size={18} />
        <input type="range" min="0" max="1" step="0.01" value={volume} aria-label="Volume"
          onChange={e => setVolume(+e.target.value)} />
      </div>
      {!ready && <p className="note">Song file not found. Add your own copy at <code>public/music/pranayanila.mp3</code>, then reload.</p>}
    </>
  )
}

export default function MusicPlayer(props) {
  const [show, setShow] = useState(false)
  return (
    <aside className="player">
      {show && (
        <div className="glass panel">
          <strong>Pranayanila</strong>
          <small>Teja Bhai & Family</small>
          <Wave playing={props.playing} />
          <Controls {...props} />
        </div>
      )}
      <button className={`round ${props.playing ? 'pulse' : ''}`} onClick={() => setShow(!show)}
        aria-label="Music player" aria-expanded={show}>{show ? <X /> : <Music />}</button>
    </aside>
  )
}
