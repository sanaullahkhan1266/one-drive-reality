import React from 'react'
import { motion } from 'framer-motion'

export default function TechnologyEdge() {
  return (
    <section id="technology" className="section">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="card p-8">
            <h3 className="text-2xl font-extrabold">Technology Edge</h3>
            <p className="mt-4 text-neutral-700 leading-relaxed">
              One Drive Realty’s unique CYPS (Creative Yard Post Sign) patent technology enables 360° virtual tours and real-time property information through smart signage. With a quick scan, buyers access immersive experiences and up-to-the-minute details, while sellers gain powerful, data-driven marketing.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden image-frame shadow-hard"
          >
            <div
              className="aspect-[16/10]"
              style={{ backgroundImage: "url('/assets/cyps.svg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white text-black text-xs font-semibold">CYPS Smart Signage</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
