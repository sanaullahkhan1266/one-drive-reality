import React from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const links = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#listings', label: 'Listings' },
    { href: '#technology', label: 'Technology' },
    { href: '#why', label: 'Why Us' },
    { href: '#testimonials', label: 'Testimonials' },
  ]

  return (
    <header className="sticky top-0 z-40">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-sm"
      >
        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <motion.a 
            href="#top" 
            className="flex items-center gap-3 font-black text-xl text-gray-900 hover:text-black transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span 
              className="inline-block w-8 h-8 rounded-full bg-black" 
              aria-hidden
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
            ></motion.span>
            One Drive Realty
          </motion.a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link, index) => (
              <motion.a 
                key={link.href} 
                href={link.href} 
                className="text-sm font-medium text-gray-700 hover:text-black transition-all duration-300 relative group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -2 }}
              >
                {link.label}
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"
                />
              </motion.a>
            ))}
          </nav>
          
          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <motion.a 
              href="#cta" 
              className="hidden sm:inline-flex px-5 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              Join as Agent
            </motion.a>
            <motion.a 
              href="#listings" 
              className="px-5 py-2.5 rounded-full border-2 border-gray-300 text-sm font-semibold text-gray-700 hover:border-black hover:text-black transition-all duration-300 bg-white hover:bg-gray-50"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              Explore Listings
            </motion.a>
          </div>
        </div>
      </motion.div>
    </header>
  )
}
