import { useState } from 'react'
import Button from '../components/Button'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const lines = [
      'New Portfolio Inquiry',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Mobile: ${formData.mobile}`,
      `Message: ${formData.message}`,
    ]

    const encodedMessage = encodeURIComponent(lines.join('\n'))
    window.open(`https://wa.me/919646101973?text=${encodedMessage}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr] md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Contact</p>
          <h2 className="mt-3 font-title text-3xl text-white md:text-4xl">Start the conversation.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
            Share your goals, timeline, and preferred level of support. We’ll respond with a focused next step.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mukundrawlley2007@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Email
            </Button>
            <Button href="https://wa.me/919646101973" variant="secondary">WhatsApp</Button>
          </div>
        </div>

        <form className="grid gap-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
            placeholder="Your name"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
            placeholder="Email address"
          />
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            required
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
            placeholder="Mobile number"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="min-h-32 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28"
            placeholder="Tell us about your project"
          />
          <Button type="submit" variant="primary" className="w-full">Send Message</Button>
        </form>
      </div>
    </section>
  )
}
