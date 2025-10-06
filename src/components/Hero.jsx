import React, { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Search, MapPin, Home, DollarSign, Play, ChevronLeft, ChevronRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Property images data
const propertyImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
    title: 'Luxury Dining Room',
    description: 'Elegant dining space with modern chandelier and premium finishes',
    type: 'Interior',
    location: 'Premium Home',
    alt: 'Luxury dining room with modern chandelier'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
    title: 'Modern Bathroom',
    description: 'Sophisticated bathroom with clean lines and luxury fixtures',
    type: 'Interior',
    location: 'Luxury Suite',
    alt: 'Modern bathroom with luxury fixtures'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    title: 'Contemporary Kitchen',
    description: 'State-of-the-art kitchen with premium appliances and wooden floors',
    type: 'Interior',
    location: 'Modern Home',
    alt: 'Contemporary kitchen with modern appliances'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    title: 'Victorian Homes',
    description: 'Beautiful Victorian-style homes in premium neighborhood',
    type: 'Exterior',
    location: 'San Francisco',
    alt: 'Victorian-style homes exterior'
  }
]


export default function Hero({ onSearch }) {
  const [location, setLocation] = useState('')
  const [type, setType] = useState('All')
  const [maxPrice, setMaxPrice] = useState(2000000)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const heroRef = useRef(null)
  const backgroundRef = useRef(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1000], [0, -200])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % propertyImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % propertyImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length)
  }

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    // Floating animation for hero elements
    const floatingElements = hero.querySelectorAll('.floating-element')
    floatingElements.forEach((el, index) => {
      gsap.to(el, {
        y: Math.sin(index) * 10,
        duration: 3 + index * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.2
      })
    })

    // Parallax background
    gsap.to(backgroundRef.current, {
      yPercent: -50,
      scrollTrigger: {
        trigger: hero,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch({ location, type, maxPrice: Number(maxPrice) })
    const el = document.getElementById('listings')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={heroRef} id="top" className="relative min-h-screen overflow-hidden">
      {/* Dynamic Background Carousel */}
      <motion.div 
        ref={backgroundRef}
        className="absolute inset-0"
        style={{ y }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <img
              src={propertyImages[currentImageIndex].url}
              alt={propertyImages[currentImageIndex].alt}
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-white/90" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/70" />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Main Content - Full Page Layout */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Brand Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <Home className="w-8 h-8 text-black" />
              <span className="text-2xl font-bold text-black tracking-wide">ONE DRIVE REALTY</span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-black leading-tight">
                Real Deal to
                <br />
                <span className="text-black">
                  Your Properties
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-black text-lg leading-relaxed max-w-2xl"
            >
              We are proud to provide you with real estate management with contractors and design interiors to get the best property's value with 100% commission and Halal funding options.
            </motion.p>

            {/* Search Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg"
            >
              <form onSubmit={handleSearch} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Location</label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full p-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent text-black text-sm"
                    >
                      <option value="" className="text-gray-900">Select Location</option>
                      <option value="Dubai" className="text-gray-900">Dubai</option>
                      <option value="New York" className="text-gray-900">New York</option>
                      <option value="London" className="text-gray-900">London</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full p-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent text-black text-sm"
                    >
                      <option className="text-gray-900">All Types</option>
                      <option className="text-gray-900">Residential</option>
                      <option className="text-gray-900">Commercial</option>
                      <option className="text-gray-900">Agricultural</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-black mb-2 block">Price Range</label>
                    <select
                      className="w-full p-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent text-black text-sm"
                    >
                      <option className="text-gray-900">$123,000</option>
                      <option className="text-gray-900">$250,000</option>
                      <option className="text-gray-900">$500,000</option>
                      <option className="text-gray-900">$1,000,000+</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 shadow-xl"
                  >
                    <Search className="w-5 h-5" />
                    Search Properties
                  </motion.button>
                  
                  <div className="flex items-center gap-3 text-sm text-black">
                    <div className="flex -space-x-2">
                      <div className="w-10 h-10 bg-black rounded-full border-2 border-white"></div>
                      <div className="w-10 h-10 bg-gray-600 rounded-full border-2 border-white"></div>
                      <div className="w-10 h-10 bg-gray-800 rounded-full border-2 border-white"></div>
                    </div>
                    <span className="font-medium">1,237+ happy homeowners</span>
                  </div>
                </div>
              </form>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="flex gap-6 text-black"
            >
              <a href="#" className="hover:text-gray-600 transition-colors duration-300 transform hover:scale-110">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="hover:text-gray-600 transition-colors duration-300 transform hover:scale-110">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" className="hover:text-gray-600 transition-colors duration-300 transform hover:scale-110">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Carousel Controls - Full Page */}
      <div className="absolute inset-y-0 left-8 flex items-center z-20">
        <motion.button
          onClick={prevImage}
          className="p-4 rounded-full bg-black text-white hover:bg-gray-800 transition-all duration-300 shadow-xl"
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft className="w-8 h-8" />
        </motion.button>
      </div>
      
      <div className="absolute inset-y-0 right-8 flex items-center z-20">
        <motion.button
          onClick={nextImage}
          className="p-4 rounded-full bg-black text-white hover:bg-gray-800 transition-all duration-300 shadow-xl"
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight className="w-8 h-8" />
        </motion.button>
      </div>

      {/* Carousel Indicators - Full Page */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {propertyImages.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-black shadow-lg scale-125'
                : 'bg-gray-400 hover:bg-gray-600'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Dynamic Property Info Card - Bottom Right */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 50, y: -50 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="absolute bottom-8 right-8 bg-white rounded-2xl p-6 shadow-2xl border border-gray-200 max-w-sm z-20"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-black">
              {String(currentImageIndex + 1).padStart(2, '0')} / {String(propertyImages.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                propertyImages[currentImageIndex].type === 'Interior' 
                  ? 'bg-black' 
                  : 'bg-gray-600'
              }`}></div>
              <span className="text-xs text-black font-medium">
                {propertyImages[currentImageIndex].type}
              </span>
            </div>
          </div>
          <h3 className="font-bold text-xl mb-2 text-black">
            {propertyImages[currentImageIndex].title}
          </h3>
          <p className="text-sm text-black leading-relaxed mb-3">
            {propertyImages[currentImageIndex].description}
          </p>
          <div className="flex items-center gap-2 text-xs text-black">
            <MapPin className="w-4 h-4" />
            <span className="font-medium">{propertyImages[currentImageIndex].location}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Floating Stats - Top Right */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute top-8 right-8 bg-white rounded-2xl p-4 shadow-2xl border border-gray-200 z-20"
      >
        <div className="text-center">
          <div className="text-3xl font-bold text-black">100%</div>
          <div className="text-xs text-black font-medium">Commission</div>
        </div>
      </motion.div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsVideoPlaying(false)}
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              className="bg-white rounded-2xl p-2 max-w-4xl w-full aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-full bg-gray-200 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Demo video would play here</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
