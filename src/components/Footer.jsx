import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-neutral-200">
      <div className="container py-10 text-sm text-neutral-600">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start font-black text-lg text-black">
              <span className="inline-block w-7 h-7 rounded-full bg-black" aria-hidden></span> One Drive Realty
            </div>
            <p className="mt-2">Digital Real Estate Boutique Firm</p>
          </div>
          <div className="flex gap-8">
            <nav className="space-y-2">
              <a href="#about" className="block hover:text-black">About</a>
              <a href="#services" className="block hover:text-black">Services</a>
              <a href="#listings" className="block hover:text-black">Listings</a>
            </nav>
            <nav className="space-y-2">
              <a href="#technology" className="block hover:text-black">Technology</a>
              <a href="#why" className="block hover:text-black">Why Us</a>
              <a href="#testimonials" className="block hover:text-black">Testimonials</a>
            </nav>
          </div>
          <div className="text-center md:text-right">
            <div>Contact: <a className="underline" href="mailto:info@onedriverealty.com">info@onedriverealty.com</a></div>
            <div className="mt-2 flex gap-3 justify-center md:justify-end">
              <a href="#" aria-label="Twitter" className="hover:text-black">Twitter</a>
              <a href="#" aria-label="LinkedIn" className="hover:text-black">LinkedIn</a>
              <a href="#" aria-label="Instagram" className="hover:text-black">Instagram</a>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} One Drive Realty. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-black">Terms & Conditions</a>
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
