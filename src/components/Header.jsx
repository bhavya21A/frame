import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Work', '#work'],
  ['Studio', '#studio'],
  ['Services', '#services'],
  ['Process', '#process'],
  ['Notes', '#notes'],
  ['Credits', '#credits'],
  ['Contact', '#contact']
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="FRAME home" onClick={close}>
          FRAME<span className="wordmark-dot">.</span>
          <span className="wordmark-sub">INDEPENDENT FILM STUDIO</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">LET'S TALK <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-inner">
          <span className="eyebrow">FIND YOUR FRAME</span>
          {links.map(([label, href], i) => (
            <a key={label} href={href} onClick={close}><span>0{i + 1}</span>{label}<ArrowUpRight /></a>
          ))}
          <p>Independent thinking.<br />Moving images with meaning.</p>
        </div>
      </div>
    </>
  );
}