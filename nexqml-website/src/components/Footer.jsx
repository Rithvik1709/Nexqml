import BrandLogo from './BrandLogo'

const navLinks = ['Research', 'Focus Areas', 'Publications', 'Stack', 'Collaborate', 'Contact']
const anchors = ['#research', '#focus', '#publications', '#stack', '#collaborate', '#contact']

const socialLinks = {
  'GitHub': 'https://github.com/NexQML-Labs',
  'LinkedIn': '#',
  'Twitter / X': '#'
}

export default function Footer() {
  return (
    <footer className="site-footer" style={{ background: '#030810', borderTop: '1px solid rgba(78,205,196,0.07)', padding: '64px 6% 32px' }}>
      <div className="three-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 48 }}>
        <div>
          <div style={{ marginBottom: 16 }}>
            <BrandLogo width={190} maxHeight={120} href="#" />
          </div>
          <p style={{ fontSize: '0.82rem', color: '#3a5060', lineHeight: 1.65, maxWidth: 240, marginBottom: 16 }}>
            Advancing ML and Quantum Computing research. Independent. Open. Rigorous.
          </p>
          <a href="mailto:rithvikbng@gmail.com" style={{ fontFamily: "'DM Mono'", fontSize: '0.72rem', color: '#4ecdc4', textDecoration: 'none' }}>rithvikbng@gmail.com</a>
        </div>

        <div>
          <p style={{ fontFamily: "'DM Mono'", fontSize: '0.6rem', color: '#4ecdc4', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 20 }}>Navigate</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {navLinks.map((l, i) => (
              <a key={l} href={anchors[i]} style={{ fontSize: '0.85rem', color: '#3a5060', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#4ecdc4'}
                onMouseLeave={e => e.target.style.color = '#3a5060'}
              >{l}</a>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontFamily: "'DM Mono'", fontSize: '0.6rem', color: '#4ecdc4', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 20 }}>Connect</p>
          <p style={{ fontSize: '0.82rem', color: '#3a5060', marginBottom: 16 }}>Bengaluru, India</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {Object.entries(socialLinks).map(([label, url]) => (
              <a key={label} href={url} style={{ fontSize: '0.82rem', color: '#3a5060', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#4ecdc4'}
                onMouseLeave={e => e.target.style.color = '#3a5060'}
              >↗ {label}</a>
            ))}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ fontFamily: "'DM Mono'", fontSize: '0.65rem', color: '#3a5060' }}>© 2026 NexQML Research Labs. All rights reserved.</p>
        <p style={{ fontFamily: "'DM Mono'", fontSize: '0.65rem', color: '#3a5060', fontStyle: 'italic' }}>Built at the frontier of intelligence. ⚛</p>
      </div>
    </footer>
  )
}
