const acts = [
  ['Model development', 'Experimental ML and QML architectures, built from clear baselines.'],
  ['Prototyping', 'Small demos and proof-of-concept systems that make an idea inspectable.'],
  ['Benchmarking', 'Comparative studies across classical and quantum-inspired approaches.'],
  ['Publishing', 'Technical notes, papers, notebooks, and open documentation.'],
  ['Developer tools', 'APIs and utilities that make research outputs easier to reuse.'],
  ['Collaboration', 'Focused partnerships with researchers, students, and engineers.'],
]

export default function Activities() {
  return (
    <section className="activity-section">
      <div className="section-intro fade-up">
        <p className="eyebrow">// What We Do</p>
        <h2 className="section-title">Outputs with fingerprints</h2>
      </div>

      <div className="activity-grid">
        {acts.map(([title, desc], i) => (
          <article key={title} className="activity-item fade-up" style={{ transitionDelay: `${i * 0.06}s` }}>
            <span>{String.fromCharCode(65 + i)}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
