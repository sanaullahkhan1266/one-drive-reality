import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Users, Home, Phone } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="bg-white rounded-3xl p-8 lg:p-12 text-center border border-gray-200 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6">
              Ready to Transform Your Real Estate Experience?
            </h2>
            <p className="text-lg text-black mb-8 max-w-2xl mx-auto">
              Join One Drive Realty today and experience the future of real estate with 100% commission, 
              ethical funding, and cutting-edge technology.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <motion.a
                href="mailto:info@onedriverealty.com"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 shadow-lg"
              >
                <Users className="w-5 h-5" />
                Join Our Network
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              
              <motion.a
                href="#listings"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black px-8 py-4 rounded-xl font-semibold border border-gray-300 hover:bg-gray-50 transition-all duration-300 flex items-center gap-3"
              >
                <Home className="w-5 h-5" />
                Explore Properties
              </motion.a>
              
              <motion.a
                href="mailto:info@onedriverealty.com"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 shadow-lg"
              >
                Get Halal Funding
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-black">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">
                Contact: <a className="underline hover:no-underline" href="mailto:info@onedriverealty.com">info@onedriverealty.com</a>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
