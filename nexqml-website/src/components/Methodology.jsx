const steps = [
  ['01', 'Frame', 'Turn a loose research question into a falsifiable claim with clear constraints.'],
  ['02', 'Read', 'Audit papers, baselines, datasets, and known dead ends before designing new work.'],
  ['03', 'Build', 'Prototype with PyTorch, Qiskit, PennyLane, and the smallest usable evaluation harness.'],
  ['04', 'Stress', 'Benchmark for accuracy, robustness, cost, latency, and hardware limitations.'],
  ['05', 'Ship', 'Publish notes, demos, APIs, or open-source tools when the result has practical shape.'],
]

export default function Methodology() {
  return (
    <section id="research" className="method-section">
      <div className="method-layout">
        <div className="section-intro fade-up">
          <p className="eyebrow">// Methodology</p>
          <h2 className="section-title">The workbench, not the hype cycle</h2>
          <p className="section-sub">A simple loop for keeping ambitious work honest while it is still young.</p>
        </div>

        <div className="method-list">
          {steps.map(([n, title, desc], i) => (
            <article key={title} className="method-step fade-up" style={{ transitionDelay: `${i * 0.07}s` }}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
