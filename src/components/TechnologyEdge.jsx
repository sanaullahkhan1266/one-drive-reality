import React from 'react'
import { motion } from 'framer-motion'
import { Cpu, Zap, Shield, Globe, ArrowRight, Code, Smartphone, Database } from 'lucide-react'

export default function TechnologyEdge() {
  const technologies = [
    {
      icon: Cpu,
      title: 'CYPS Patent Technology',
      description: 'Revolutionary patented system for comprehensive property management and smart automation.',
      features: ['Automated property monitoring', 'Smart maintenance alerts', 'Energy optimization', 'Predictive analytics']
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Platform',
      description: 'Complete property management from your smartphone with intuitive interface and real-time updates.',
      features: ['iOS & Android apps', 'Real-time notifications', 'Virtual property tours', 'Digital document signing']
    },
    {
      icon: Database,
      title: 'Big Data Analytics',
      description: 'Advanced analytics and AI-powered insights to maximize property value and investment returns.',
      features: ['Market trend analysis', 'Price prediction models', 'Investment recommendations', 'Performance tracking']
    }
  ]

  const innovations = [
    { icon: Zap, title: 'Lightning Fast', description: 'Process transactions 10x faster than traditional methods' },
    { icon: Shield, title: 'Bank-Level Security', description: 'Military-grade encryption and data protection' },
    { icon: Globe, title: 'Global Reach', description: 'Seamless international property transactions' },
    { icon: Code, title: 'API Integration', description: 'Connect with 100+ third-party services and tools' }
  ]

  return (
    <section className="py-20 bg-white text-black overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Technology 
            <span className="text-black">
              {' '}Edge
            </span>
          </h2>
          <div className="w-20 h-1 bg-black rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-black max-w-3xl mx-auto">
            Powered by cutting-edge technology including our proprietary CYPS Patent system, 
            we're revolutionizing real estate with AI, automation, and advanced analytics.
          </p>
        </motion.div>

        {/* Main Technology Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 hover:bg-gray-50 transition-all duration-500 transform hover:-translate-y-4 border border-gray-200 hover:border-gray-300 h-full shadow-lg">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <tech.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-4">{tech.title}</h3>
                <p className="text-gray-300 leading-relaxed mb-6">{tech.description}</p>

                {/* Features */}
                <div className="space-y-3">
                  {tech.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Innovation Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Innovation at Every Level</h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Experience the future of real estate with our advanced technology stack
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {innovations.map((innovation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-gray-800 rounded-2xl hover:bg-gray-750 transition-all duration-300 border border-gray-700"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <innovation.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold mb-2">{innovation.title}</h4>
                <p className="text-sm text-gray-400">{innovation.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CYPS Patent Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-3xl p-8 border border-cyan-500/20 backdrop-blur-sm">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wide">Patent Pending</span>
                </div>
                
                <h3 className="text-3xl font-bold mb-4">
                  Introducing CYPS Technology
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Our proprietary Comprehensive Yield Property System (CYPS) is a groundbreaking 
                  technology that integrates AI, IoT, and blockchain to deliver unparalleled 
                  property management and investment optimization.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg transition-all duration-300"
                  >
                    Learn More About CYPS
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-white transition-all duration-300"
                  >
                    Request Demo
                  </motion.button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-2xl blur-xl"></div>
                <div className="relative bg-gray-800 rounded-2xl p-6 border border-gray-600">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-cyan-400 mb-2">CYPS</div>
                    <div className="text-sm text-gray-400 mb-4">Patent-Pending Technology</div>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="bg-gray-700 rounded-lg p-3">
                        <div className="text-cyan-400 font-semibold">AI-Powered</div>
                        <div className="text-gray-400">Analytics</div>
                      </div>
                      <div className="bg-gray-700 rounded-lg p-3">
                        <div className="text-blue-400 font-semibold">IoT</div>
                        <div className="text-gray-400">Integration</div>
                      </div>
                      <div className="bg-gray-700 rounded-lg p-3">
                        <div className="text-purple-400 font-semibold">Blockchain</div>
                        <div className="text-gray-400">Security</div>
                      </div>
                      <div className="bg-gray-700 rounded-lg p-3">
                        <div className="text-green-400 font-semibold">Real-time</div>
                        <div className="text-gray-400">Monitoring</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
