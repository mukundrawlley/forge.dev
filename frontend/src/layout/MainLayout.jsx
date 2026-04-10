import Navbar from '../components/Navbar'
import Hero from '../sections/Hero'
import HomePage from '../pages/HomePage'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <HomePage />
    </div>
  )
}
