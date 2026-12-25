import { useRef, useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import Img from './Img'

// "Before" is the same photo with a simulated grime effect, so alignment is exact.
// For real jobs, pass a separate beforeId taken from the same camera angle.
export default function BeforeAfterSlider({ afterId, beforeId, label }) {
  const [pos, setPos] = useState(50)
  const box = useRef(null)
  const move = e => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
  }
  const key = e => {
    const next = { ArrowLeft: pos - 5, ArrowRight: pos + 5, Home: 0, End: 100 }[e.key]
    if (next === undefined) return
    e.preventDefault(); setPos(Math.min(100, Math.max(0, next)))
  }
  return (
    <div ref={box} role="slider" tabIndex={0} aria-label={`${label} before and after comparison`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
      onKeyDown={key} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e) }}
      onPointerMove={e => e.currentTarget.hasPointerCapture(e.pointerId) && move(e)}
      className="relative aspect-[4/3] md:aspect-[16/9] touch-none select-none cursor-ew-resize overflow-hidden rounded-3xl shadow-2xl">
      <Img id={afterId} alt={`${label} after cleaning (illustration)`} w={1400} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Img id={beforeId || afterId} alt={`${label} before cleaning (simulated)`} w={1400} className="absolute inset-0 h-full w-full"
          style={beforeId ? undefined : { filter: 'sepia(.55) brightness(.68) contrast(.85) saturate(.8)' }} />
        {!beforeId && <div className="absolute inset-0 mix-blend-multiply opacity-70" style={{ background: 'radial-gradient(ellipse at 20% 75%,#6b5530 0,transparent 24%),radial-gradient(ellipse at 45% 40%,#7a6a45 0,transparent 13%),radial-gradient(ellipse at 72% 82%,#54452a 0,transparent 28%),radial-gradient(circle at 85% 30%,#76683f 0,transparent 11%)' }} />}
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-4 py-1 text-sm font-bold text-white">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-brand px-4 py-1 text-sm font-bold text-white">After</span>
      <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-xl"><ChevronsLeftRight /></span>
      </div>
    </div>
  )
}
