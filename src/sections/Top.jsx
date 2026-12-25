import { useState } from 'react'
import { MapPin, Home, Building2, Sparkles, KeyRound, Wind, AppWindow, Bath, Truck } from 'lucide-react'
import Img from '../components/Img'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import { P, services, transforms } from '../data/content'
const icons = { Home, Building2, Sparkles, KeyRound, Wind, AppWindow, Bath, Truck }

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[78vh] items-center">
      <Img id={P.home} alt="Modern, spotless Australian home" w={1800} eager fetchpriority="high" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-forest/70 md:bg-transparent md:bg-gradient-to-r md:from-forest/95 md:via-forest/70 md:to-transparent" />
      <div className="wrap rise relative w-full py-20 text-white">
        <p className="flex items-center gap-2 font-bold"><MapPin size={18} />Proudly serving Brisbane, Queensland.</p>
        <h1 className="mt-4 max-w-2xl text-5xl font-semibold leading-[1.05] md:text-7xl">A Cleaner Space. A Better Feeling.</h1>
        <p className="mt-5 max-w-xl text-lg">Experience professional cleaning services designed to make your home and workplace feel fresh, spotless and welcoming.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="btn">Get a Free Quote</a>
          <a href="#services" className="btn !bg-white !text-forest">Explore Our Services</a>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="services" className="sec bg-mint"><div className="wrap">
      <h2>Cleaning Solutions for Every Space</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(([title, text, photo, icon]) => { const I = icons[icon]; return (
          <article key={title} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <Img id={photo} alt={title} className="h-44 w-full" />
            <div className="flex flex-1 flex-col p-5">
              <I className="text-brand" />
              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted">{text}</p>
              <a href="#contact" onClick={() => window.dispatchEvent(new CustomEvent('pick', { detail: title }))} className="mt-4 text-sm font-bold text-brand group-hover:underline">Get a Quote</a>
            </div>
          </article>) })}
      </div>
    </div></section>
  )
}

export function Results() {
  const [i, setI] = useState(0)
  return (
    <section id="results" className="sec"><div className="wrap">
      <h2>See the PureSpace Difference</h2>
      <p className="mt-3 text-muted">Real transformations start with the right care and attention to detail.</p>
      <div className="my-6 flex flex-wrap gap-2">
        {transforms.map(([n], x) => <button key={n} aria-pressed={i === x} onClick={() => setI(x)} className={`rounded-full px-5 py-2 font-bold ${i === x ? 'bg-forest text-white' : 'bg-mint text-forest'}`}>{n}</button>)}
      </div>
      <BeforeAfterSlider key={i} label={transforms[i][0]} afterId={transforms[i][1]} />
      <p className="mt-3 text-sm text-muted">Illustrative demo: the “before” view is digitally simulated and is not a customer result.</p>
    </div></section>
  )
}
