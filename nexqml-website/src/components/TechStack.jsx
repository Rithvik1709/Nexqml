const stack = [
  ['Modeling', 'PyTorch, TensorFlow, Hugging Face, evaluation harnesses'],
  ['Quantum', 'Qiskit, Cirq, PennyLane, simulators, circuit profiling'],
  ['Systems', 'Python, FastAPI, Flask, Node, GPU workflows'],
  ['Interface', 'React, visualization tools, notebooks, technical docs'],
  ['Operations', 'Cloud, CI, Git, reproducible experiment tracking'],
]

export default function TechStack() {
  return (
    <section id="stack" className="stack-section">
      <div className="section-intro fade-up">
        <p className="eyebrow">// Infrastructure</p>
        <h2 className="section-title">Stack as a research instrument</h2>
        <p className="section-sub">The tools are selected for iteration speed, inspection, and reproducibility.</p>
      </div>

      <div className="stack-board fade-up">
        {stack.map(([title, tools], i) => (
          <div key={title} className="stack-row">
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{tools}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
