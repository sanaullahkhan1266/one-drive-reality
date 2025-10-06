import React from 'react'
import { motion } from 'framer-motion'
import { Users, Home, Building, ArrowRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Users,
      title: 'For Agents',
      subtitle: '100% Commission Structure',
      description: 'Join our network and keep 100% of your commissions. We provide the tools, support, and leads you need to succeed.',
      features: [
        'Full commission retention',
        'Advanced CRM tools',
        'Marketing support',
        'Professional training',
        'Lead generation system'
      ],
      gradient: 'from-blue-500 to-cyan-500',
      buttonText: 'Join as Agent'
    },
    {
      icon: Home,
      title: 'For Clients',
      subtitle: 'Premium Property Solutions',
      description: 'Experience hassle-free property buying, selling, and management with our comprehensive client services.',
      features: [
        'Property valuation',
        'Market analysis',
        'Interior design services',
        'Contractor network',
        'Halal financing options'
      ],
      gradient: 'from-yellow-400 to-orange-500',
      buttonText: 'Find Properties'
    },
    {
      icon: Building,
      title: 'For Developers',
      subtitle: 'Development Partnership',
      description: 'Partner with us for end-to-end development support, from planning to sales and property management.',
      features: [
        'Project management',
        'Sales & marketing',
        'Technology integration',
        'Market research',
        'Investment guidance'
      ],
      gradient: 'from-purple-500 to-pink-500',
      buttonText: 'Partner With Us'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our 
            <span className="text-black">
              {' '}Services
            </span>
          </h2>
          <div className="w-20 h-1 bg-black rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive real estate solutions designed for agents, clients, and developers. 
            Experience the future of property management with our innovative platform.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 h-full">
                {/* Icon */}
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-sm font-semibold text-black mb-4">
                    {service.subtitle}
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3 text-gray-700">
                        <div className="w-2 h-2 bg-black rounded-full"></div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-black text-white py-3 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all duration-300"
                >
                  {service.buttonText}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Real Estate Experience?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied agents, clients, and developers who trust One Drive Realty 
              for their property needs. Get started today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300"
              >
                Get Started Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-3 rounded-xl font-semibold border border-gray-300 hover:shadow-lg transition-all duration-300"
              >
                Schedule Consultation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
