import React from 'react'
import { motion } from 'framer-motion'
import { Building2, Users, Award, TrendingUp } from 'lucide-react'

export default function About() {
  const stats = [
    { icon: Building2, value: '1000+', label: 'Properties Managed' },
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Award, value: '100%', label: 'Commission' },
    { icon: TrendingUp, value: '50+', label: 'Partner Agents' }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                About 
                <span className="text-black">
                  {' '}One Drive Realty
                </span>
              </h2>
              <div className="w-20 h-1 bg-black rounded-full mb-6"></div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                One Drive Realty is revolutionizing the real estate industry with innovative technology, 
                ethical practices, and a commitment to providing exceptional value to our clients, agents, 
                and developers.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We are proud to provide you with real estate management with contractors and design 
                interiors to get the best property's value with 100% commission and Halal funding options.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To transform real estate experiences through technology, ethical practices, and 
                unparalleled service, ensuring every client achieves their property dreams while 
                maintaining the highest standards of integrity.
              </p>
            </div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}