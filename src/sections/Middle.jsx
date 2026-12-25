import { useEffect, useState } from 'react'
import { Search, CalendarClock, ShieldCheck, Smile, MousePointerClick, ChevronDown, X, MapPin } from 'lucide-react'
import Img from '../components/Img'
import { P, suburbs } from '../data/content'

const why = [[Search,'Attention to Detail','Edges, handles and corners get proper care.'],[CalendarClock,'Reliable & Flexible Scheduling','Request a day that suits your routine.'],[ShieldCheck,'Professional Cleaning Approach','A clear checklist for every visit.'],[Smile,'Customer-Focused Service','Tell us your priorities and we plan around them.'],[MousePointerClick,'Convenient Booking','Send your request in a couple of minutes.']]
const steps = [['Request a Quote','Tell us about your cleaning requirements.'],['Schedule Your Cleaning','Choose a convenient date and time.'],['Enjoy a Fresh Space','Experience a beautifully cleaned environment.']]
const gallery = [[P.kitchen,'Modern spotless kitchen'],[P.bathroom,'Clean bathroom'],[P.cleaner,'Cleaner at work'],[P.office,'Professional office space'],[P.carpet,'Carpet vacuuming'],[P.living,'Fresh residential living room'],[P.supplies,'Cleaning in progress'],[P.interior,'Tidy home interior']]
const quotes = [['The kitchen looked wonderful and booking was simple.','Sample customer, New Farm'],['Our office felt fresh on Monday morning.','Sample customer, Brisbane CBD'],['Clear communication and careful work before our move.','Sample customer, Toowong']]
const faqs = [['What cleaning services do you offer?','Residential, commercial, deep, end of lease, carpet, window, bathroom and kitchen, and move cleaning.'],['Do you provide residential and commercial cleaning?','Yes, both homes and workplaces.'],['Can I request a one-time deep clean?','Yes. Choose Deep Cleaning in the quote form.'],['Do you offer end-of-lease cleaning?','Yes. Share your inspection date and any agent checklist.'],['How can I request a cleaning quote?','Use the form below. This demo does not send real requests.'],['Which areas of Brisbane do you serve?','See the illustrative service areas above.'],['Can I customise my cleaning requirements?','Yes. Add details under Additional Requirements.']]

export function Why() {
  return (
    <section id="about" className="sec bg-forest text-white"><div className="wrap">
      <h2 className="!text-white">Why Choose PureSpace Cleaning?</h2>
      <p className="mt-4 max-w-2xl text-white/85">PureSpace Cleaning is a fictional Brisbane business offering thorough, convenient cleaning for homes, offices and commercial properties.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {why.map(([I, t, d]) => <div key={t} className="rounded-2xl bg-white/10 p-5 transition hover:bg-white/20"><I /><h3 className="mt-4 text-lg font-semibold">{t}</h3><p className="mt-2 text-sm text-white/80">{d}</p></div>)}
      </div>
    </div></section>
  )
}
export function Steps() {
  return (
    <section className="sec"><div className="wrap">
      <h2>How It Works</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map(([t, d], i) => <li key={t} className="border-l-2 border-brand pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pt-6"><span className="font-display text-4xl text-brand">{i + 1}</span><h3 className="mt-2 text-xl font-semibold">{t}</h3><p className="text-muted">{d}</p></li>)}
      </ol>
    </div></section>
  )
}
export function Gallery() {
  const [n, setN] = useState(null)
  useEffect(() => {
    if (n === null) return
    const key = e => {
      if (e.key === 'Escape') setN(null)
      if (e.key === 'ArrowRight') setN(x => (x + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setN(x => (x + gallery.length - 1) % gallery.length)
    }
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [n])
  return (
    <section className="sec bg-mint"><div className="wrap">
      <h2>Our Gallery</h2>
      <div className="mt-10 columns-2 gap-4 lg:columns-4">
        {gallery.map(([id, alt], i) => <button key={id} onClick={() => setN(i)} className="mb-4 block w-full overflow-hidden rounded-2xl" aria-label={`Open: ${alt}`}><Img id={id} alt={alt} className={`w-full transition duration-500 hover:scale-105 ${i % 3 ? 'h-48' : 'h-72'}`} /></button>)}
      </div>
    </div>
      {n !== null && <div role="dialog" aria-modal="true" onClick={() => setN(null)} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/95 p-4">
        <button autoFocus className="absolute right-4 top-4 text-white" aria-label="Close"><X size={32} /></button>
        <Img id={gallery[n][0]} alt={gallery[n][1]} w={1600} className="max-h-[75vh] max-w-full rounded-xl" />
        <p className="mt-4 text-white">{gallery[n][1]}</p>
        <button className="btn mt-4" onClick={e => { e.stopPropagation(); setN((n + 1) % gallery.length) }}>Next photo</button>
      </div>}
    </section>
  )
}
export function Trust() {
  const [open, setOpen] = useState(0)
  return (<>
    <section className="sec"><div className="wrap">
      <h2>What Our Customers Say</h2>
      <p className="mt-3 text-muted">Sample testimonials for this demo. These are not real customer reviews.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {quotes.map(([q, a]) => <figure key={a} className="rounded-2xl border border-forest/10 p-7 shadow-sm"><blockquote className="font-display text-xl">“{q}”</blockquote><figcaption className="mt-4 text-sm font-bold text-brand">{a}</figcaption></figure>)}
      </div>
    </div></section>
    <section className="sec bg-mint"><div className="wrap">
      <h2>Serving Brisbane and Surrounding Suburbs</h2>
      <p className="mt-3 text-muted">Illustrative demo areas, not verified operational coverage.</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
        {suburbs.map(s => <li key={s} className="flex items-center gap-2 rounded-xl bg-white p-4 font-bold"><MapPin size={18} className="shrink-0 text-brand" />{s}</li>)}
      </ul>
    </div></section>
    <section className="sec"><div className="wrap !max-w-3xl">
      <h2>Frequently asked questions</h2>
      <div className="mt-8 divide-y divide-forest/15">
        {faqs.map(([q, a], i) => <div key={q}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-4 text-left font-bold">{q}<ChevronDown className={`shrink-0 text-brand transition ${open === i ? 'rotate-180' : ''}`} /></button>
          <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="pb-4 text-muted">{a}</p></div></div>
        </div>)}
      </div>
    </div></section>
  </>)
}
