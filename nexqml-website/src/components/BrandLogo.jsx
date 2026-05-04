import { useState } from 'react'

export default function BrandLogo({ width = 220, height, maxHeight, compact = false, href = '#' }) {
  const [imgError, setImgError] = useState(false)

  if (!imgError) {
    return (
      <a href={href} style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
        <img
          src="/logo.png"
          alt="NexQML Research Labs logo"
          style={{
            width: width ?? 'auto',
            height: height ?? 'auto',
            maxHeight: maxHeight ?? 'none',
            maxWidth: '100%',
            objectFit: 'contain',
            display: 'block'
          }}
          onError={() => setImgError(true)}
        />
      </a>
    )
  }

  if (compact) {
    return (
      <a href={href} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <div style={{
          width: 36,
          height: 36,
          border: '1.5px solid #4ecdc4',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#4ecdc4',
          fontFamily: "'DM Mono'",
          fontSize: '1.1rem'
        }}>ψ</div>
        <div>
          <div style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: '1.1rem', color: '#f0f4f8' }}>NexQML</div>
          <div style={{ fontFamily: "'DM Mono'", fontSize: '0.48rem', color: '#4ecdc4', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Research Labs</div>
        </div>
      </a>
    )
  }

  return (
    <a href={href} style={{ textDecoration: 'none' }}>
      <div style={{ fontFamily: "'Syne'", fontWeight: 800, color: '#f0f4f8', fontSize: '1.8rem' }}>NexQML</div>
      <div style={{ fontFamily: "'DM Mono'", fontSize: '0.6rem', color: '#4ecdc4', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Research Labs</div>
    </a>
  )
}
