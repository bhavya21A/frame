import React from 'react';

export function FrameMark({ className = '' }) {
  return (
    <svg className={`frame-mark ${className}`} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path className="frame-mark-corners" d="M5 16V5H16 M32 5H43V16 M43 32V43H32 M16 43H5V32" />
      <path className="frame-mark-core" d="M17 35V13H35 M17 23H30" />
      <circle className="frame-mark-eye" cx="34.5" cy="34.5" r="3.5" />
    </svg>
  );
}

export default function FrameLogo({ href = '#top', className = '', subtitle = 'INDEPENDENT FILM STUDIO', onClick }) {
  return (
    <a className={`frame-identity ${className}`} href={href} aria-label="FRAME home" onClick={onClick}>
      <FrameMark />
      <span className="frame-identity-type">
        <span className="frame-identity-name">FRAME<span>.</span></span>
        {subtitle && <span className="frame-identity-sub">{subtitle}</span>}
      </span>
    </a>
  );
}
