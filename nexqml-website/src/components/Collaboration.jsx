const who = [
  'Independent researchers',
  'Graduate students',
  'Academic labs',
  'Open-source engineers',
  'Industry teams',
]

const joinFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeEJKV4NzJUWE1S7rWZYpkThA7dmXeH2Xe_8a-vweetfpFckw/viewform?usp=header'

export default function Collaboration() {
  return (
    <section id="collaborate" className="collab-section">
      <div className="collab-panel fade-up">
        <div>
          <p className="eyebrow">// Join Us</p>
          <h2 className="section-title">Bring a hard question, not just a pitch</h2>
          <p className="section-sub">
            NexQML is open to collaborators who want to design experiments, build tools, and publish work
            that can survive close reading.
          </p>
          <a href={joinFormUrl} className="btn-primary" target="_blank" rel="noreferrer">Join us</a>
        </div>

        <div className="collab-list">
          {who.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>
  )
}
