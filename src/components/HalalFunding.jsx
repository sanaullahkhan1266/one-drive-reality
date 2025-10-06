import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Heart, CheckCircle, Star, Globe, TrendingUp } from 'lucide-react'

export default function HalalFunding() {
  const principles = [
    {
      icon: Shield,
      title: 'Shariah Compliant',
      description: 'All financing options are fully compliant with Islamic banking principles and ethical standards.'
    },
    {
      icon: Heart,
      title: 'Interest-Free',
      description: 'Zero-interest financing solutions that align with your values and religious beliefs.'
    },
    {
      icon: CheckCircle,
      title: 'Transparent Terms',
      description: 'Clear, honest, and transparent terms with no hidden fees or unethical practices.'
    },
    {
      icon: Star,
      title: 'Ethical Investment',
      description: 'Investment opportunities that promote positive social and economic impact.'
    }
  ]

  const benefits = [
    'Shariah-compliant property financing',
    'Ethical investment opportunities',
    'Transparent pricing and terms',
    'Community-focused development',
    'Sustainable property solutions',
    'Expert Islamic finance guidance'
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
                Halal & 
                <span className="text-black">
                  {' '}Ethical Funding
                </span>
              </h2>
              <div className="w-20 h-1 bg-black rounded-full mb-6"></div>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Experience property investment that aligns with your values. Our Halal funding options 
                provide ethical, interest-free financing solutions that comply with Islamic principles 
                while delivering exceptional returns.
              </p>
            </div>

            {/* Benefits List */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What We Offer:</h3>
              <div className="grid grid-cols-1 gap-3">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300"
              >
                Learn More About Halal Funding
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-3 rounded-xl font-semibold border border-gray-300 hover:shadow-lg transition-all duration-300"
              >
                Consult Our Experts
              </motion.button>
            </div>
          </motion.div>

          {/* Right Content - Principles */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center mb-4">
                  <principle.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{principle.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{principle.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Trusted by the Community
              </h3>
              <p className="text-gray-600">
                Join thousands who have chosen ethical property investment with One Drive Realty
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">$50M+</div>
                <div className="text-gray-600">Halal Financing Approved</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">98%</div>
                <div className="text-gray-600">Client Satisfaction Rate</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
                <div className="text-gray-600">Successful Projects</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}