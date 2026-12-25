import { useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'
import { nav } from '../data/content'
export const Logo = ({ light }) => (
  <a href="#home" className={`flex items-center gap-2 font-display text-xl font-semibold ${light ? 'text-white' : 'text-forest'}`}>
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white"><Sparkles size={20} /></span>PureSpace Cleaning
  </a>
)
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-bold lg:flex">
          {nav.map(([n, id]) => <a key={id} href={`#${id}`} className="hover:text-brand">{n}</a>)}
          <a href="#contact" className="btn">Get a Free Quote</a>
        </nav>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      <nav className={`absolute inset-x-0 top-full grid bg-white shadow-lg transition-all duration-300 lg:hidden ${open ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'}`}>
        {nav.map(([n, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-t border-forest/10 px-6 py-3 font-bold">{n}</a>)}
        <a href="#contact" onClick={() => setOpen(false)} className="btn m-4">Get a Free Quote</a>
      </nav>
    </header>
  )
}
