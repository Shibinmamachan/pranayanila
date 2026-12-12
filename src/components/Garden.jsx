// A row of glowing, swaying flowers.
export default function Garden() {
  return (
    <div className="garden" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} className="flower" style={{ height: 70 + ((i * 41) % 70), animationDelay: `-${i * 0.6}s`, '--c': i % 2 ? '#ff4d6d' : '#ff8fc8' }}>
          <span>{[0, 72, 144, 216, 288].map(r => <i key={r} style={{ rotate: `${r}deg` }} />)}</span>
        </div>
      ))}
    </div>
  )
}
