import BrandLogo from './BrandLogo'

const metrics = [
  { n: '04', l: 'active domains' },
  { n: '03', l: 'research tracks' },
  { n: 'BLR', l: 'studio base' },
]

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy fade-up">
        <BrandLogo width={230} maxHeight={150} href="#" />
        <p className="hero-kicker">Independent research studio for ML and quantum systems</p>
        <h1>
          Building useful intelligence at the edge of classical and quantum computation.
        </h1>
        <p className="hero-lede">
          NexQML designs models, experiments, and open tools for researchers who care about proof,
          not theatre. The work moves between machine learning, quantum algorithms, and applied systems.
        </p>

        <div className="hero-actions">
          <a href="#focus" className="btn-primary">Research map</a>
          <a href="#publications" className="btn-outline">Publication queue</a>
        </div>
      </div>

      <aside className="hero-panel fade-up">
        <div className="panel-rule" />
        <p className="panel-label">current instrument</p>
        <h2>Hybrid model field notes</h2>
        <div className="signal-readout">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <p>
          Benchmarking classical baselines against quantum-inspired routines, with careful attention to
          reproducibility, hardware limits, and useful failure cases.
        </p>
        <div className="hero-metrics">
          {metrics.map((m) => (
            <div key={m.l}>
              <strong>{m.n}</strong>
              <span>{m.l}</span>
            </div>
          ))}
        </div>
      </aside>
    </section>
  )
}
