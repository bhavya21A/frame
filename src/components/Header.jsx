import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, Clapperboard, Eye, EyeOff } from 'lucide-react';
import FrameLogo from './FrameLogo.jsx';
const links = [['Work','#work'],['Studio','#studio'],['Services','#services'],['Process','#process'],['Notes','#notes'],['Credits','#credits'],['Contact','#contact']];

function SignInModal({ onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    const key = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', key);
    document.body.classList.add('signin-open');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('signin-open'); };
  }, [onClose]);
  return <div className="signin-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="signin-modal" role="dialog" aria-modal="true" aria-labelledby="signin-title">
      <button className="signin-close" onClick={onClose} aria-label="Close sign in"><X size={19}/></button>
      <div className="signin-film-mark"><Clapperboard size={18}/><span>FRAME / PRIVATE SCREENING ROOM</span></div>
      <div className="signin-heading"><span className="signin-eyebrow">YOUR CREATIVE SPACE</span><h2 id="signin-title">Good to have<br/><em>you back.</em></h2><p>Sign in to pick up where the next frame begins.</p></div>
      {notice ? <div className="signin-confirmation"><span className="signin-confirm-icon">✓</span><h3>Interface preview</h3><p>The sign-in design is ready. Account authentication will be connected in a later step.</p><button onClick={onClose}>BACK TO THE FILM <ArrowUpRight size={14}/></button></div> :
      <form className="signin-form" onSubmit={(e) => { e.preventDefault(); window.location.href = '/dashboard'; }}>
        <label>Username<input type="text" placeholder="Enter any username" autoComplete="username" required/></label>
        <label>Password<span className="signin-password"><input type={showPassword?'text':'password'} placeholder="Enter your password" autoComplete="current-password" required minLength="6"/><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></span></label>
        <button className="signin-submit" type="submit"><span>SIGN IN</span><ArrowUpRight size={16}/></button>
        <div className="signin-form-foot"><span>NEW TO FRAME?</span><button type="button" onClick={() => { window.location.href = '/dashboard'; }}>ENTER DEMO WORKSPACE</button></div>
      </form>}
      <div className="signin-bottomline"><span>FRAME PICTURES</span><span>EST. 2021 · INDIA</span></div>
    </section>
  </div>;
}
export default function Header() {
  const [open,setOpen] = useState(false);
  const [signInOpen,setSignInOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <header className="site-header">
      <FrameLogo className="wordmark" onClick={close}/>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label,href]) => <a key={label} href={href}>{label}</a>)}</nav>
      <div className="header-actions"><button className="header-signin" onClick={() => setSignInOpen(true)}>SIGN IN <span>↗</span></button><a className="header-contact" href="#contact">LET'S TALK <ArrowUpRight size={14}/></a></div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    </header>
    <div className={`mobile-menu ${open?'is-open':''}`} aria-hidden={!open}><div className="mobile-menu-inner"><span className="eyebrow">FIND YOUR FRAME</span>{links.map(([label,href],i)=><a key={label} href={href} onClick={close}><span>0{i+1}</span>{label}<ArrowUpRight/></a>)}<button className="mobile-signin" onClick={() => {close();setSignInOpen(true);}}>SIGN IN <ArrowUpRight size={17}/></button><p>Independent thinking.<br/>Moving images with meaning.</p></div></div>
    {signInOpen && <SignInModal onClose={() => setSignInOpen(false)}/>}
  </>;
}