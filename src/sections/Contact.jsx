import { useEffect, useState } from 'react'
import { Phone, Mail, MessageCircle, Facebook, Instagram, Linkedin } from 'lucide-react'
import { Logo } from '../components/Navbar'
import { services, suburbs, nav, PHONE, EMAIL } from '../data/content'
const tel = '+61491570006'
const blank = { name: '', email: '', phone: '', service: '', property: '', date: '', suburb: '', notes: '' }
const fields = [['name','Full Name','text','name'],['email','Email Address','email','email'],['phone','Phone Number','tel','tel'],['service','Cleaning Service',services.map(s => s[0])],['property','Property Type',['House','Apartment / Unit','Townhouse','Office','Commercial premises']],['date','Preferred Date','date'],['suburb','Suburb','text','address-level2']]

export function Contact() {
  const [data, setData] = useState(blank)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  useEffect(() => {
    const pick = e => setData(d => ({ ...d, service: e.detail }))
    addEventListener('pick', pick); return () => removeEventListener('pick', pick)
  }, [])
  const now = new Date()
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  const submit = e => {
    e.preventDefault()
    const err = {}
    fields.forEach(([k, l]) => { if (!data[k].trim()) err[k] = `Enter your ${l.toLowerCase()}.` })
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) err.email = 'Enter an email like name@example.com.'
    if (data.phone && !/^((\+?61|0)[23478]\d{8}|1[38]00\d{6})$/.test(data.phone.replace(/[\s()-]/g, ''))) err.phone = 'Enter an Australian number, such as 0400 000 000.'
    if (data.date && data.date < today) err.date = 'Choose today or a later date.'
    setErrors(err)
    const ok = Object.keys(err).length === 0
    setSent(ok)
    if (ok) setData(blank) // Connect a backend or form service here (send `data`).
  }
  const change = k => e => { setData({ ...data, [k]: e.target.value }); setSent(false) }
  return (
    <section id="contact" className="sec bg-mint"><div className="wrap grid gap-10 lg:grid-cols-3">
      <div>
        <h2>Let’s Make Your Space Shine</h2>
        <p className="mt-4 text-muted">Demo site: contact details are placeholders and the form sends nothing.</p>
        <div className="mt-6 grid gap-3 font-bold text-forest">
          <a href={`tel:${tel}`} className="flex gap-3"><Phone />{PHONE} (demo)</a>
          <a href={`mailto:${EMAIL}`} className="flex gap-3 break-all"><Mail />{EMAIL}</a>
          <a href={`https://wa.me/${tel.slice(1)}`} target="_blank" rel="noreferrer" className="btn mt-2"><MessageCircle />WhatsApp (demo only)</a>
        </div>
      </div>
      <form noValidate onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-5 shadow-xl sm:grid-cols-2 md:p-8 lg:col-span-2">
        {fields.map(([k, label, type, auto]) => {
          const p = { id: k, value: data[k], onChange: change(k), className: 'field', 'aria-invalid': !!errors[k], required: true }
          return <div key={k} className="min-w-0"><label htmlFor={k} className="text-sm font-bold">{label}</label>
            {Array.isArray(type) ? <select {...p}><option value="">Select one</option>{type.map(o => <option key={o}>{o}</option>)}</select> : <input {...p} type={type} autoComplete={auto} min={type === 'date' ? today : undefined} />}
            {errors[k] && <p className="mt-1 text-sm text-red-700">{errors[k]}</p>}</div>
        })}
        <div className="sm:col-span-2"><label htmlFor="notes" className="text-sm font-bold">Additional Requirements (optional)</label><textarea id="notes" rows="4" className="field" value={data.notes} onChange={change('notes')} /></div>
        <button className="btn sm:col-span-2">Request My Free Quote</button>
        <p role="status" className="sm:col-span-2 font-bold">
          {sent && <span className="text-brand">Demo success: your details passed validation. No email was sent and no booking was made.</span>}
          {Object.keys(errors).length > 0 && <span className="text-red-700">Please fix the highlighted fields.</span>}
        </p>
      </form>
    </div></section>
  )
}
export function Footer() {
  const col = (title, items) => <div><h3 className="mb-3 font-semibold">{title}</h3><ul className="grid gap-1 text-sm text-white/80">{items}</ul></div>
  return (
    <footer className="bg-forest pt-14 pb-8 text-white"><div className="wrap">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        <div><Logo light /><p className="mt-3 text-sm text-white/80">Home and commercial cleaning across Brisbane. A fictional business for demonstration.</p>
          <div className="mt-4 flex gap-3" aria-label="Social media (demo icons, not linked)"><Facebook /><Instagram /><Linkedin /></div></div>
        {col('Quick links', nav.map(([n, id]) => <li key={id}><a href={`#${id}`}>{n}</a></li>))}
        {col('Services', services.map(s => <li key={s[0]}><a href="#services">{s[0]}</a></li>))}
        {col('Service areas', suburbs.map(s => <li key={s}>{s}</li>))}
        {col('Contact', [<li key="p">{PHONE} (demo)</li>, <li key="e" className="break-all">{EMAIL}</li>, <li key="l">Brisbane, Queensland</li>])}
      </div>
      <p className="mt-10 border-t border-white/20 pt-5 text-sm text-white/70">© {new Date().getFullYear()} PureSpace Cleaning. Demonstration website.</p>
    </div></footer>
  )
}
