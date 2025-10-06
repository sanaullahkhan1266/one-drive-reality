import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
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
        <section id="about" className="section">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">About One Drive Realty</h2>
                <p className="mt-6 text-neutral-700 leading-relaxed">
                  One Drive Realty is a digital real estate boutique firm that empowers agents, investors, and clients through a virtual real estate ecosystem. We combine technology, transparency, and ethics to redefine real estate. Our mission is to empower agents with a 100% commission model and support clients with ethical, Shariah-compliant funding options.
                </p>
              </div>
              <div className="card p-8">
                <ul className="space-y-4 text-neutral-800">
                  <li>• Virtual brokerage built for remote-first transactions</li>
                  <li>• Global reach with local expertise</li>
                  <li>• Paperless workflows and smart, secure tools</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <Services />
        <FeaturedListings filters={filters} />
        <TechnologyEdge />
        <WhyChooseUs />
        <TestimonialsPartners />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
