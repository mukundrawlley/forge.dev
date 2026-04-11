import Navbar from '../components/Navbar'
import CustomCursor from '../components/CustomCursor'
import Hero from '../sections/Hero'
import HomePage from '../pages/HomePage'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-black text-white">
      <CustomCursor />
      <Navbar />
      <Hero />
      <HomePage />
    </div>
  )
}
