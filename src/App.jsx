import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import HalalFunding from './components/HalalFunding'
import FeaturedListings from './components/FeaturedListings'
import TechnologyEdge from './components/TechnologyEdge'
import WhyChooseUs from './components/WhyChooseUs'
import TestimonialsPartners from './components/TestimonialsPartners'
import CTA from './components/CTA'
import Footer from './components/Footer'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  const [filters, setFilters] = useState({ location: '', type: 'All', maxPrice: 2000000 })
  
  // Initialize smooth scrolling
  useSmoothScroll()

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="fixed inset-0 -z-10 hero-gradient" aria-hidden></div>
      <Navbar />
      <main>
        <Hero onSearch={setFilters} />
        <About />
        <Services />
        <HalalFunding />
        <TechnologyEdge />
        <WhyChooseUs />
        <FeaturedListings filters={filters} />
        <TestimonialsPartners />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
