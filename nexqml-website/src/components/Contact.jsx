const joinFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeEJKV4NzJUWE1S7rWZYpkThA7dmXeH2Xe_8a-vweetfpFckw/viewform?usp=header'

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-layout">
        <div className="section-intro fade-up">
          <p className="eyebrow">// Contact</p>
          <h2 className="section-title">Open a useful conversation</h2>
          <p className="section-sub">
            Send a collaboration idea, a critique, a benchmark proposal, or a problem that needs careful work.
          </p>

          <div className="contact-details">
            <a href="mailto:rithvikbng@gmail.com">rithvikbng@gmail.com</a>
            <span>Bengaluru, India</span>
          </div>
        </div>

        <div className="join-card fade-up">
          <p className="panel-label">Join the research network</p>
          <h3>Fill the short collaborator form.</h3>
          <p>
            Share your background, interests, and the kind of work you want to explore with NexQML.
          </p>
          <a href={joinFormUrl} className="btn-primary" target="_blank" rel="noreferrer">Open form</a>
        </div>
      </div>
    </section>
  )
}
