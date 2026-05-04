const cards = [
  { code: '01', title: 'Theory before spectacle', desc: 'We start with the math, the assumptions, and the failure mode before we touch the demo.' },
  { code: '02', title: 'Experiments that travel', desc: 'Every prototype is shaped so another researcher can reproduce, question, and extend it.' },
  { code: '03', title: 'Open work, useful artifacts', desc: 'Papers matter, but so do datasets, notebooks, benchmarks, and small tools people can actually run.' },
]

export default function MissionStrip() {
  return (
    <section className="mission-section">
      <div className="mission-grid">
        {cards.map((c, i) => (
          <article key={c.title} className="mission-card fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
            <span>{c.code}</span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
