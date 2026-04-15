import React from 'react'
import { Helmet } from 'react-helmet-async'
/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion'
import { CheckCircle, Award, Target, BookOpen, Users, Coffee } from 'lucide-react'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const About = () => {
  const values = [
    {
      title: 'মানসম্মত শিক্ষা',
      description: 'আমাদের মেইন লক্ষ্য হলো শিক্ষার্থীদের বিশ্বমানের কারিগরি শিক্ষা প্রদান করা।',
      icon: Award,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'ক্যারিয়ার ফোকাস',
      description: 'আমরা আপনার দক্ষতার সঠিক প্রয়োগ এবং ক্যারিয়ার গাইডেন্সে সাহায্য করি।',
      icon: Target,
      color: 'bg-emerald-50 text-emerald-600'
    },
    {
      title: 'হাতেকলমে শিক্ষা',
      description: 'থিওরির থেকে বেশি আমরা প্র্যাকটিক্যাল বা হাতেকলমে শেখায় বিশ্বাসী।',
      icon: BookOpen,
      color: 'bg-purple-50 text-purple-600'
    }
  ]

  const stats = [
    { label: 'শিক্ষার্থী', value: '১২০০+', icon: Users },
    { label: 'সফল গ্র্যাজুয়েট', value: '৮৫০+', icon: Award },
    { label: 'কোর্সসমূহ', value: '১৫+', icon: BookOpen },
    { label: 'শুভাকাঙ্ক্ষী', value: '৫০০০+', icon: Coffee }
  ]

  const team = [
    {
      name: 'সিয়াম আহমেদ',
      role: 'প্রতিষ্ঠাতা ও সিইও',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop'
    },
    {
      name: 'হাসান মাহমুদ',
      role: 'চিফ ইনস্ট্রাকটর',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
    },
    {
      name: 'তিশা আক্তার',
      role: 'সিনিয়র ট্রেইনার',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop'
    },
    {
      name: 'রাকিব হাসান',
      role: 'অ্যাডভান্সড মেন্টর',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop'
    }
  ]

  return (
    <div className="pb-20 bg-white">
      <Helmet>
        <title>আমাদের সম্পর্কে | সিয়াম আইটি ইনস্টিটিউট</title>
        <meta name="description" content="সিয়াম আইটি ইনস্টিটিউট-এর লক্ষ্য এবং আমাদের টিম সম্পর্কে জানুন।" />
      </Helmet>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="About Us" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">আমাদের <span className="text-blue-500 italic underline decoration-blue-500 underline-offset-12">গল্প</span></h1>
            <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
              সিয়াম আইটি ইনস্টিটিউট একটি আধুনিক আইটি শিক্ষালয়, যা তথ্যপ্রযুক্তির যুগে আপনাকে দক্ষ হিসেবে গড়ে তুলতে অঙ্গীকারবদ্ধ। আমাদের দক্ষ মেন্টররা আপনাকে দেখাবে সঠিক পথ।
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all font-['Hind_Siliguri']">আমাদের মিশন দেখুন</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy & Values */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
              alt="আমাদের অফিস"
              className="rounded-5xl shadow-2xl relative z-10 border-8 border-slate-50"
            />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-blue-600 rounded-5xl -z-10 animate-pulse" />
          </motion.div>

          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">আমাদের মূল <span className="text-blue-600">মূল্যবোধ</span></h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                আমরা বিশ্বাস করি প্রতিটি মানুষের ভেতরেই এক একজন দক্ষ আইটি প্রফেশনাল লুকিয়ে আছে। শুধু প্রয়োজন সঠিক গাইডেন্স এবং প্র্যাকটিস।
              </p>
            </div>

            <div className="space-y-6">
              {values.map((value, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:bg-white transition-all group"
                >
                  <div className={`p-4 rounded-2xl mr-6 group-hover:scale-110 transition-transform ${value.color}`}>
                    <value.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-800">{value.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Panel */}
      <section className="py-20 bg-blue-600 rounded-5xl mx-4 sm:mx-8 md:mx-16 lg:mx-24 my-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center text-white">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-4">
                <div className="w-16 h-16 bg-white/10 rounded-2xl mx-auto flex items-center justify-center">
                  <stat.icon size={32} />
                </div>
                <div>
                  <h4 className="text-4xl font-black mb-2">{stat.value}</h4>
                  <p className="text-blue-100 font-bold uppercase tracking-wider text-sm">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-800">আমাদের <span className="text-blue-600">টিম</span></h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            দেশের অন্যতম সেরা এবং অভিজ্ঞ মেন্টরদের সাথে সরাসরি শেখার সুযোগ। 
          </p>
        </div>

        <div className="relative">
          <Swiper
            slidesPerView={1}
            spaceBetween={24}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            modules={[Pagination, Autoplay]}
            className="team-swiper pb-14!"
          >
            {team.map((member, i) => (
              <SwiperSlide key={i} className="h-auto">
                <div className="bg-white rounded-4xl overflow-hidden shadow-lg border border-slate-100 group h-full mx-2 flex flex-col items-center">
                  <div className="w-full h-80 overflow-hidden relative">
                    <img src={member.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={member.name} />
                  </div>
                  <div className="p-8 text-center bg-white w-full border-t border-slate-100">
                    <h3 className="text-2xl font-bold mb-2 text-slate-800">{member.name}</h3>
                    <p className="text-blue-600 font-bold">{member.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  )
}

export default About
