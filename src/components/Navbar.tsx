import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="nav-shell">
    <a className="brand" href="#home" onClick={() => setOpen(false)}>
      <span className="brand-mark">SS</span><span>Suraj <span className="brand-name-accent">Singh</span></span>
    </a>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
      {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
    </nav>
    <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's connect <ArrowUpRight size={15}/></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
  </header>
}
