import React from 'react'
import { motion } from 'framer-motion'
import { Award, Shield, Zap, Heart, Users, TrendingUp, CheckCircle, Star } from 'lucide-react'

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: Award,
      title: '100% Commission',
      description: 'Keep every dollar you earn with our revolutionary zero-fee commission structure.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Halal & Ethical',
      description: 'All our services comply with Islamic principles and ethical business practices.',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'CYPS Technology',
      description: 'Leverage our patent-pending technology for superior property management.',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Your success is our priority. We provide personalized support at every step.',
      color: 'from-pink-400 to-rose-500'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Work with industry professionals who understand your market and goals.',
      color: 'from-purple-400 to-indigo-500'
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: 'Join our track record of successful transactions and satisfied clients.',
      color: 'from-emerald-400 to-teal-500'
    }
  ]

  const stats = [
    { number: '1000+', label: 'Properties Sold', icon: CheckCircle },
    { number: '500+', label: 'Happy Agents', icon: Users },
    { number: '98%', label: 'Client Satisfaction', icon: Star },
    { number: '$50M+', label: 'Transaction Value', icon: TrendingUp }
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
            Why Choose 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              {' '}One Drive Realty
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the difference with our unique combination of cutting-edge technology, 
            ethical practices, and unwavering commitment to your success.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 h-full">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${benefit.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8 mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Our Track Record Speaks for Itself
            </h3>
            <p className="text-gray-600 text-lg">
              Numbers that showcase our commitment to excellence and client satisfaction
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8 border border-yellow-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Ready to Experience the One Drive Realty Difference?
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied clients who have chosen us for their real estate needs. 
              Experience the perfect blend of technology, ethics, and expertise.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Users className="w-5 h-5" />
                Join Our Network
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold border border-gray-300 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Schedule Consultation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
