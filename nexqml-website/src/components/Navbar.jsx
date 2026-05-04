import { useState } from 'react'
import BrandLogo from './BrandLogo'

const links = ['Research', 'Focus Areas', 'Publications', 'Stack', 'Collaborate', 'Contact']
const anchors = ['#research', '#focus', '#publications', '#stack', '#collaborate', '#contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav-shell" style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 64, zIndex: 100,
      background: 'rgba(6,12,23,0.85)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(78,205,196,0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 6%'
    }}>
      <BrandLogo compact height={44} maxHeight={44} href="#" />

      <ul className="nav-links nav-links-shell" style={{ display: 'flex', gap: 32, listStyle: 'none' }}>
        {links.map((l, i) => (
          <li key={l}>
            <a className="nav-link" href={anchors[i]} style={{
              fontFamily: "'DM Mono'", fontSize: '0.7rem', color: '#7a92a8',
              textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em',
              transition: 'color 0.2s'
            }}
              onMouseEnter={e => e.target.style.color = '#4ecdc4'}
              onMouseLeave={e => e.target.style.color = '#7a92a8'}
            >{l}</a>
          </li>
        ))}
      </ul>

      <a className="nav-cta" href="#contact" style={{
        fontFamily: "'DM Mono'", fontSize: '0.7rem', textTransform: 'uppercase',
        letterSpacing: '0.1em', padding: '9px 20px', border: '1px solid #4ecdc4',
        color: '#4ecdc4', background: 'transparent', borderRadius: 4, textDecoration: 'none',
        transition: 'all 0.25s'
      }}
        onMouseEnter={e => { e.target.style.background = '#4ecdc4'; e.target.style.color = '#060c17' }}
        onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#4ecdc4' }}
      >Collaborate →</a>

      <button className="hamburger" onClick={() => setOpen(!open)} style={{
        display: 'none', background: 'none', border: 'none', color: '#4ecdc4',
        fontSize: '1.4rem', cursor: 'pointer'
      }}>☰</button>

      {open && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(6,12,23,0.97)',
          zIndex: 200, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 32
        }}>
          <button onClick={() => setOpen(false)} style={{
            position: 'absolute', top: 20, right: 24, background: 'none',
            border: 'none', color: '#4ecdc4', fontSize: '1.8rem', cursor: 'pointer'
          }}>✕</button>
          {links.map((l, i) => (
            <a key={l} href={anchors[i]} onClick={() => setOpen(false)} style={{
              fontFamily: "'Syne'", fontSize: '1.8rem', fontWeight: 700,
              color: '#f0f4f8', textDecoration: 'none', textTransform: 'uppercase'
            }}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
