import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

// Images
import hero1 from '../assets/hero1.png'
import hero2 from '../assets/hero2.png'
import hero3 from '../assets/hero3.png'

const HeroCarousel = () => {
  const slides = [
    {
      image: hero1,
      title: 'আপনার উজ্জ্বল ভবিষ্যতের পথ',
      subtitle: 'সেরা আইটি ট্রেনিং সেন্টারে আপনাকে স্বাগতম। আধুনিক প্রযুক্তিতে দক্ষ হয়ে উঠুন আমাদের সাথে।',
      cta: 'কোর্সসমূহ দেখুন',
      path: '/courses',
      color: 'blue'
    },
    {
      image: hero2,
      title: 'গ্রাফিক ডিজাইনে ক্যারিয়ার গড়ুন',
      subtitle: 'প্রফেশনাল মেন্টরদের তত্ত্বাবধানে শিখুন অ্যাডবি ফটোশপ এবং ইলাস্ট্রেটর।',
      cta: 'ভর্তি হোন',
      path: '/enroll',
      color: 'indigo'
    },
    {
      image: hero3,
      title: 'হোন একজন দক্ষ ওয়েব ডেভেলপার',
      subtitle: 'এইচটিএমএল, সিএসএস এবং জাভাস্ক্রিপ্ট দিয়ে তৈরি করুন নিজের স্বপ্নের ওয়েবসাইট।',
      cta: 'বিস্তারিত জানুন',
      path: '/courses',
      color: 'emerald'
    }
  ]

  return (
    <div className="relative h-[66vh] min-h-[500px] w-full overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent z-10" />
              
              {/* Background Image */}
              <img 
                src={slide.image} 
                className="h-full w-full object-cover" 
                alt={slide.title}
              />

              {/* Content */}
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-2xl text-white"
                  >
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl mb-10 text-slate-200 leading-relaxed md:max-w-xl">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link to={slide.path} className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center transition-all shadow-lg shadow-blue-900/40 transform hover:scale-105 active:scale-95 group">
                        {slide.cta}
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link to="/seminar" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold rounded-xl transition-all transform hover:scale-105 active:scale-95 text-center">
                        ফ্রি সেমিনারে জয়েন করুন
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>


      {/* Swiper Custom Styles */}
      <style>{`
        .swiper-button-next, .swiper-button-prev {
          color: white !important;
          background: rgba(255,255,255,0.1);
          width: 50px !important;
          height: 50px !important;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.2);
          backdrop-filter: blur(5px);
        }
        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 1.2rem !important;
        }
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5;
          width: 10px !important;
          height: 10px !important;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 25px !important;
          border-radius: 5px !important;
          background: #2563eb !important;
        }
      `}</style>
    </div>
  )
}

export default HeroCarousel
