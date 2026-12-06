import React from 'react';
import { ArrowUpRight, Instagram, MoveUpRight } from 'lucide-react';
import FrameLogo from './FrameLogo.jsx';

export default function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-topline section-pad"><span className="eyebrow">08 / YOUR TURN</span><span className="mono">HAVE A STORY IN MIND?</span></div>
      <div className="contact-main section-pad">
        <p className="contact-kicker">GOOD THINGS START WITH A CONVERSATION.</p>
        <a className="contact-title" href="mailto:hello@frame.studio">Let's make<br /><em>something</em><br />matter<span className="contact-period">.</span><ArrowUpRight className="contact-arrow" /></a>
        <div className="contact-bottom">
          <div><span className="mono">START A CONVERSATION</span><a href="mailto:hello@frame.studio">hello@frame.studio <MoveUpRight size={15} /></a></div>
          <div><span className="mono">FOLLOW THE PROCESS</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM <Instagram size={15} /></a></div>
          <p className="contact-note">We’re always interested in good people<br />and thoughtful projects.</p>
        </div>
      </div>
      <div className="footer-base section-pad"><FrameLogo className="footer-logo" subtitle="" /><span className="mono">INDEPENDENT FILM STUDIO · INDIA</span><span className="mono">© {new Date().getFullYear()} FRAME STUDIO</span><a className="back-top mono" href="#top">BACK TO TOP ↑</a></div>
    </footer>
  );
}