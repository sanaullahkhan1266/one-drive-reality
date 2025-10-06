import React, { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import { Quote, Star, ChevronLeft, ChevronRight, Users, Award, TrendingUp } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: 'One Drive Realty transformed my career. The 100% commission model and cutting-edge tools helped me close $5M in sales in my first year.',
    author: 'Sarah Johnson',
    role: 'Senior Real Estate Agent',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    company: 'One Drive Realty',
    location: 'New York, NY'
  },
  {
    quote: 'The Halal funding options and virtual tours made property investment seamless. I can now evaluate opportunities globally.',
    author: 'Ahmed Hassan',
    role: 'Property Investor',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    company: 'Hassan Investments',
    location: 'Dubai, UAE'
  },
  {
    quote: 'Their digital-first approach and ethical practices align perfectly with our values. The partnership has been incredibly rewarding.',
    author: 'Maria Rodriguez',
    role: 'CEO',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    company: 'EthiCorp Development',
    location: 'Los Angeles, CA'
  },
  {
    quote: 'The virtual brokerage model is the future. One Drive Realty is leading the industry with innovation and transparency.',
    author: 'David Chen',
    role: 'Tech Entrepreneur',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    company: 'PropTech Solutions',
    location: 'San Francisco, CA'
  },
  {
    quote: 'Working with One Drive Realty has been exceptional. Their support team and advanced tools make everything effortless.',
    author: 'Lisa Thompson',
    role: 'Realtor',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    company: 'Premium Properties',
    location: 'Toronto, Canada'
  }
]

const partners = [
  { name: 'Ethical Bank', logo: '/api/placeholder/120/60', category: 'Financial Partner' },
  { name: 'BuildCo Developers', logo: '/api/placeholder/120/60', category: 'Development Partner' },
  { name: 'Vista Marketing', logo: '/api/placeholder/120/60', category: 'Marketing Partner' },
  { name: 'Halal Finance Group', logo: '/api/placeholder/120/60', category: 'Funding Partner' },
  { name: 'TechProp Solutions', logo: '/api/placeholder/120/60', category: 'Technology Partner' },
  { name: 'Global Realty Network', logo: '/api/placeholder/120/60', category: 'Network Partner' }
]

const stats = [
  { icon: Users, number: '500+', label: 'Active Agents', color: 'text-blue-600' },
  { icon: Award, number: '98%', label: 'Satisfaction Rate', color: 'text-green-600' },
  { icon: TrendingUp, number: '$2B+', label: 'Properties Sold', color: 'text-purple-600' }
]

const TestimonialCard = ({ testimonial, isActive }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: isActive ? 1 : 0.7, scale: isActive ? 1 : 0.95 }}
    className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 h-full"
  >
    <Quote className="w-12 h-12 text-blue-500 mb-6" />
    <p className="text-lg text-gray-700 leading-relaxed mb-6 italic">
      "{testimonial.quote}"
    </p>
    
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
          {testimonial.author.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div className="font-bold text-gray-900">{testimonial.author}</div>
          <div className="text-sm text-gray-600">{testimonial.role}</div>
          <div className="text-xs text-gray-500">{testimonial.company}</div>
        </div>
      </div>
      
      <div className="text-right">
        <div className="flex text-yellow-400 mb-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>
        <div className="text-xs text-gray-500">{testimonial.location}</div>
      </div>
    </div>
  </motion.div>
)

export default function TestimonialsPartners() {
  const sectionRef = useRef(null)
  const swiperRef = useRef(null)
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    // Animate stats on scroll
    const statElements = section.querySelectorAll('.stat-number')
    statElements.forEach((el, index) => {
      gsap.fromTo(el,
        { textContent: 0 },
        {
          textContent: el.dataset.value,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-semibold mb-4">
              ⭐ Trusted by Thousands
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4"
          >
            What Our <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Community</span> Says
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Join thousands of satisfied agents, investors, and partners who trust our platform.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={stat.label}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center"
              >
                <div className={`w-16 h-16 ${stat.color} bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                  <span className="stat-number" data-value={stat.number.replace(/[^0-9]/g, '')}>
                    0
                  </span>
                  {stat.number.replace(/[0-9]/g, '')}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mb-16"
        >
          <Swiper
            ref={swiperRef}
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            centeredSlides
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
            breakpoints={{
              320: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              }
            }}
            className="testimonials-swiper pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <TestimonialCard
                  testimonial={testimonial}
                  isActive={index === activeSlide}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => swiperRef.current?.slidePrev()}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl border border-gray-200 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => swiperRef.current?.slideNext()}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl border border-gray-200 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </motion.button>
          </div>
        </motion.div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Trusted Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <div className="text-2xl font-bold text-gray-400">{partner.name.charAt(0)}</div>
                </div>
                <div className="font-semibold text-gray-900 text-sm">{partner.name}</div>
                <div className="text-xs text-gray-500 mt-1">{partner.category}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
