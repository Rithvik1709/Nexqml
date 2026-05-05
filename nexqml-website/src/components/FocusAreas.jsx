const areas = [
  {
    code: 'ML',
    title: 'Machine learning systems',
    body: 'Architecture design, model evaluation, compression, agents, and multimodal pipelines.',
    tags: ['LLMs', 'Vision', 'RL', 'Evaluation'],
    visual: 'ml',
  },
  {
    code: 'QC',
    title: 'Quantum computing',
    body: 'Circuit simulation, variational algorithms, NISQ constraints, and hardware-aware methods.',
    tags: ['Qiskit', 'Cirq', 'VQA', 'NISQ'],
    visual: 'qc',
  },
  {
    code: 'QML',
    title: 'Quantum machine learning',
    body: 'Hybrid models, quantum encodings, optimization loops, and practical advantage benchmarks.',
    tags: ['Hybrid', 'Encoding', 'Benchmarks'],
    visual: 'qml',
  },
  {
    code: 'AP',
    title: 'Applied research',
    body: 'Healthcare AI, automation, logistics, distributed systems, and tools for technical teams.',
    tags: ['Agents', 'Health', 'Systems'],
    visual: 'ap',
  },
]

export default function FocusAreas() {
  return (
    <section id="focus" className="focus-section">
      <div className="section-intro fade-up">
        <p className="eyebrow">// Core Domains</p>
        <h2 className="section-title">A compact map of the lab</h2>
        <p className="section-sub">Four research zones, each connected by the same constraint: make the idea testable.</p>
      </div>

      <div className="focus-map">
        {areas.map((a, i) => (
          <article key={a.title} className="focus-card fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
            <div className={`focus-visual ${a.visual}`} aria-hidden="true">
              <span className="focus-code">{a.code}</span>
              <span className="visual-line one" />
              <span className="visual-line two" />
              <span className="visual-dot one" />
              <span className="visual-dot two" />
              <span className="visual-dot three" />
            </div>
            <div>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
              <div className="tag-row">
                {a.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
