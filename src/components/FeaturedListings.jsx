import React, { useMemo, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectCoverflow, Autoplay } from 'swiper/modules'
import { ChevronLeft, ChevronRight, MapPin, Eye, Phone } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import listingsData from '../data/listings'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

gsap.registerPlugin(ScrollTrigger)

function AdvancedListingCard({ item, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transition-all duration-500 group-hover:shadow-3xl">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <div
            className="aspect-[4/3] bg-gradient-to-br from-gray-200 via-gray-300 to-gray-100 transition-transform duration-700 group-hover:scale-110"
            style={{ 
              backgroundImage: `url(${item.image})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center' 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Property Type Badge */}
          <motion.div 
            className="absolute top-4 right-4 px-4 py-2 rounded-full bg-black/80 backdrop-blur-sm text-white text-sm font-semibold"
            whileHover={{ scale: 1.05 }}
          >
            {item.type}
          </motion.div>
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-black rounded-full text-white hover:bg-gray-800 transition-colors"
              >
                <Eye className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-black rounded-full text-white hover:bg-gray-800 transition-colors"
              >
                <Phone className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h4 className="text-xl font-bold text-black transition-colors">
              {item.title}
            </h4>
            <div className="text-2xl font-extrabold text-black">
              ${item.price.toLocaleString()}
            </div>
          </div>
          
          <div className="flex items-center text-black mb-4">
            <MapPin className="w-4 h-4 mr-2" />
            <span className="text-sm">{item.location}</span>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 px-4 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Virtual Tour
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 border-2 border-gray-300 rounded-xl font-semibold hover:bg-gray-50 hover:border-black transition-all duration-300"
            >
              Contact
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedListings({ filters }) {
  const sectionRef = useRef(null)
  const swiperRef = useRef(null)
  
  const filtered = useMemo(() => {
    return listingsData.filter((l) => {
      const locOk = filters.location ? l.location.toLowerCase().includes(filters.location.toLowerCase()) : true
      const typeOk = filters.type === 'All' ? true : l.type === filters.type
      const priceOk = l.price <= (filters.maxPrice || Infinity)
      return locOk && typeOk && priceOk
    })
  }, [filters])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    // Animate section on scroll
    gsap.fromTo(section.querySelector('.section-header'), 
      { opacity: 0, y: 50 },
      {
        opacity: 1, 
        y: 0, 
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }, [])

  return (
    <section ref={sectionRef} id="listings" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-header text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="inline-block px-4 py-2 bg-gray-100 text-black rounded-full text-sm font-semibold mb-4">
              Premium Properties
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-black mb-4"
          >
            Featured <span className="text-black">Listings</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-black max-w-2xl mx-auto"
          >
            Discover our carefully curated selection of premium residential, commercial, and agricultural properties.
          </motion.p>
        </div>

        {/* Advanced Carousel */}
        <div className="relative">
          {/* Custom Navigation */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => swiperRef.current?.slidePrev()}
                className="swiper-button-prev-custom p-3 bg-black rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </motion.button>
              <span className="text-sm text-black font-medium px-4">
                {filtered.length} Properties
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => swiperRef.current?.slideNext()}
                className="swiper-button-next-custom p-3 bg-black rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </motion.button>
            </div>
          </div>

          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination, EffectCoverflow, Autoplay]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 15,
              stretch: 0,
              depth: 300,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40
              }
            }}
            className="advanced-swiper pb-12"
            style={{ paddingLeft: '50px', paddingRight: '50px' }}
          >
            {filtered.map((item, index) => (
              <SwiperSlide key={item.id} style={{ width: 'auto', maxWidth: '400px' }}>
                <AdvancedListingCard item={item} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-black text-white font-semibold rounded-full shadow-xl hover:shadow-2xl hover:bg-gray-800 transition-all duration-300"
          >
            View All Properties
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
