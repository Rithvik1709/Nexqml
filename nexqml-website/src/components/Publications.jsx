const pubs = [
  {
    thumb: 'doc-a',
  },
  {
    thumb: 'doc-b',
  },
  {
    thumb: 'doc-c',
  },
]

export default function Publications() {
  return (
    <section id="publications" className="pub-section research-publications-section" style={{ background: 'var(--bg3)', padding: '100px 6%' }}>
      <div className="fade-up rp-head">
        <p className="eyebrow">// Research</p>
        <h2 className="section-title rp-title">Research & Publications</h2>
        <p className="section-sub rp-sub">Explore our contributions to the field of AI research.</p>
      </div>

      <div className="rp-shell fade-up">
        <div className="rp-cards">
          {pubs.map((p, i) => (
            <article key={i} className={`rp-card ${i === 2 ? 'active' : ''}`}>
              <div className={`rp-thumb ${p.thumb}`}>
                <div className="rp-thumb-grid" />
              </div>

              <div className="rp-placeholder-row" aria-hidden="true">
                <span />
                <span />
              </div>
              <div className="rp-placeholder-line short" aria-hidden="true" />
              <div className="rp-placeholder-line title" aria-hidden="true" />
              <div className="rp-placeholder-line" aria-hidden="true" />
              <div className="rp-placeholder-block" aria-hidden="true" />
              <div className="rp-placeholder-cta" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="rp-nav">
          <button className="rp-nav-btn" type="button">‹</button>
          <div className="rp-dots">
            <span />
            <span />
            <span className="on" />
          </div>
          <button className="rp-nav-btn" type="button">›</button>
        </div>
      </div>

      <p className="rp-footnote">// Active research in progress. Publications will appear here upon completion.</p>
    </section>
  )
}
