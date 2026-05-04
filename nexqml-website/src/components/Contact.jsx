import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: 'Research Collaboration', message: '' })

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

        <form className="contact-form fade-up" onSubmit={(e) => {
          e.preventDefault()
          alert('Message sent! (Wire up your backend here.)')
        }}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            {['Research Collaboration', 'General Inquiry', 'Open Source Contribution', 'Academic Partnership'].map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          <textarea rows={5} placeholder="What should we explore?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button className="btn-primary" type="submit">Send message</button>
        </form>
      </div>
    </section>
  )
}
