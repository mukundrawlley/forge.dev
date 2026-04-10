import Button from './Button'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-6 lg:px-12">
      <div className="text-xl font-semibold">
        <span className="text-white">forge</span>
        <span className="text-gray-400">.dev</span>
      </div>

      <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#pricing">Pricing</a>
          <a href="#process">Process</a>
          <a href="#tech">Tech</a>
          <a href="#contact">Contact</a>
      </div>

      <Button href="#contact" variant="secondary">Let's Talk</Button>
    </nav>
  )
}
