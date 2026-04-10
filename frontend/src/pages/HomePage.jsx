import About from '../sections/About'
import Services from '../sections/Services'
import Portfolio from '../sections/Portfolio'
import Process from '../sections/Process'
import Pricing from '../sections/Pricing'
import TechStack from '../sections/TechStack'
import Transparency from '../sections/Transparency'
import FinalCTA from '../sections/FinalCTA'
import Contact from '../sections/Contact'
import ParallaxReveal from '../components/ParallaxReveal'

export default function HomePage() {
  return (
    <>
      <ParallaxReveal offset={26}><About /></ParallaxReveal>
      <ParallaxReveal offset={34}><Services /></ParallaxReveal>
      <ParallaxReveal offset={42}><Portfolio /></ParallaxReveal>
      <ParallaxReveal offset={32}><Pricing /></ParallaxReveal>
      <ParallaxReveal offset={40}><Process /></ParallaxReveal>
      <ParallaxReveal offset={24}><TechStack /></ParallaxReveal>
      <ParallaxReveal offset={28}><Transparency /></ParallaxReveal>
      <ParallaxReveal offset={20}><FinalCTA /></ParallaxReveal>
      <ParallaxReveal offset={16}><Contact /></ParallaxReveal>
    </>
  )
}
