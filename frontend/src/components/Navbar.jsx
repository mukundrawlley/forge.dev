import Button from './Button'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-6 lg:px-12">
      <div className="group cursor-default text-xl font-semibold transition duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_14px_rgba(255,255,255,0.12)]">
        <span className="text-white transition duration-300 group-hover:text-white/95">forge</span>
        <span className="text-gray-400 transition duration-300 group-hover:text-gray-200">.dev</span>
      </div>

      <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a className="transition duration-300 hover:-translate-y-0.5 hover:text-white" href="#about">About</a>
          <a className="transition duration-300 hover:-translate-y-0.5 hover:text-white" href="#services">Services</a>
          <a className="transition duration-300 hover:-translate-y-0.5 hover:text-white" href="#portfolio">Portfolio</a>
          <a className="transition duration-300 hover:-translate-y-0.5 hover:text-white" href="#pricing">Pricing</a>
          <a className="transition duration-300 hover:-translate-y-0.5 hover:text-white" href="#process">Process</a>
          <a className="transition duration-300 hover:-translate-y-0.5 hover:text-white" href="#tech">Tech</a>
          <a className="transition duration-300 hover:-translate-y-0.5 hover:text-white" href="#contact">Contact</a>
      </div>

      <Button
        href="#contact"
        variant="secondary"
        className="hover:border-white hover:!bg-white hover:!text-black hover:shadow-[0_18px_40px_-22px_rgba(255,255,255,0.35)]"
      >
        Let's Talk
      </Button>
    </nav>
  )
}
