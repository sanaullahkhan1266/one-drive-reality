import React from 'react'
import { motion } from 'framer-motion'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div whileHover={{ y: -4 }} className="card p-8">
            <h3 className="text-xl font-bold">For Agents</h3>
            <ul className="mt-4 space-y-2 text-neutral-700">
              <li>• 100% commission model</li>
              <li>• Training, mentorship, and virtual back office</li>
              <li>• Personal websites and digital marketing tools</li>
            </ul>
          </motion.div>
          <motion.div whileHover={{ y: -4 }} className="card p-8">
            <h3 className="text-xl font-bold">For Clients</h3>
            <ul className="mt-4 space-y-2 text-neutral-700">
              <li>• Residential, commercial, and agricultural listings</li>
              <li>• Halal and ethical funding options</li>
              <li>• 360° virtual tours and paperless transactions</li>
            </ul>
          </motion.div>
          <motion.div whileHover={{ y: -4 }} className="card p-8">
            <h3 className="text-xl font-bold">For Developers</h3>
            <ul className="mt-4 space-y-2 text-neutral-700">
              <li>• Build-to-Suit programs</li>
              <li>• Ethical project funding</li>
              <li>• Global marketing exposure</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
