import React from 'react'

export default function CTA() {
  return (
    <section id="cta" className="section">
      <div className="container">
        <div className="card p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold">Ready to get started?</h3>
          <p className="mt-3 text-neutral-700">Join One Drive Realty, list your property, or explore listings today.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="mailto:info@onedriverealty.com" className="px-5 py-3 rounded-full bg-black text-white font-semibold hover:bg-neutral-800">Join One Drive Realty</a>
            <a href="#listings" className="px-5 py-3 rounded-full border border-neutral-300 font-semibold hover:bg-neutral-100">Explore Listings</a>
            <a href="mailto:info@onedriverealty.com" className="px-5 py-3 rounded-full border border-neutral-900 text-white bg-neutral-900 font-semibold hover:bg-black">Get Halal Funding</a>
          </div>
          <div className="mt-6 text-sm text-neutral-600">Contact: <a className="underline" href="mailto:info@onedriverealty.com">info@onedriverealty.com</a></div>
        </div>
      </div>
    </section>
  )
}
