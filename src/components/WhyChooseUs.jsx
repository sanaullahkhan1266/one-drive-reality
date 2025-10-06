import React from 'react'
import { motion } from 'framer-motion'

const bullets = [
  '100% commission structure for agents',
  'Virtual back office for paperless transactions',
  'Halal and Kosher funding programs',
  '24/7 access to digital real estate tools',
  'Global property network with ethical investment opportunities',
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="section">
      <div className="container">
        <div className="card-dark p-10">
          <h3 className="text-2xl md:text-3xl font-extrabold">Why Choose Us</h3>
          <ul className="mt-6 grid sm:grid-cols-2 gap-4">
            {bullets.map((b, i) => (
              <motion.li key={b} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3">
                <span className="mt-1 inline-flex w-5 h-5 rounded-full bg-white text-black items-center justify-center text-xs font-black">✓</span>
                <span className="text-neutral-100">{b}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
