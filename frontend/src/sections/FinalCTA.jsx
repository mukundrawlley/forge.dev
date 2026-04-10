import Button from '../components/Button'

export default function FinalCTA() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
      <div className="rounded-[2.25rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-8 text-center backdrop-blur-xl md:p-12">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">Ready to Start</p>
        <h2 className="mt-3 font-title text-4xl text-white md:text-6xl">Let’s build something great</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="#contact" variant="primary">Contact</Button>
          <Button href="#contact" variant="secondary">Get Quote</Button>
        </div>
      </div>
    </section>
  )
}