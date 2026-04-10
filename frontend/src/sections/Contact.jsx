import Button from '../components/Button'

export default function Contact() {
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
            <Button href="mailto:hello@agency.com" variant="primary">Email</Button>
            <Button href="https://wa.me/0000000000" variant="secondary">WhatsApp</Button>
          </div>
        </div>

        <form className="grid gap-3">
          <input className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28" placeholder="Your name" />
          <input className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28" placeholder="Email address" />
          <textarea className="min-h-32 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/28" placeholder="Tell us about your project" />
          <Button variant="primary" className="w-full">Send Message</Button>
        </form>
      </div>
    </section>
  )
}
