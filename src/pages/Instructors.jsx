/* eslint-disable no-unused-vars */
import React from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Mail, Star, Award, MessageCircle, Share2, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'

const Instructors = () => {
  const instructors = [
    {
      id: 1,
      name: 'সিয়াম আহমেদ',
      role: 'সিনিয়র ওয়েব ডেভেলপার',
      specialty: 'React & Next.js Expert',
      experience: '৫+ বছর',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
      rating: 4.9
    },
    {
      id: 2,
      name: 'তানজিলা হক',
      role: 'লিড গ্রাফিক ডিজাইনার',
      specialty: 'UI/UX & Branding',
      experience: '৪+ বছর',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
      rating: 4.8
    },
    {
      id: 3,
      name: 'রাকিব হাসান',
      role: 'ডিজিটাল মার্কেটিং স্পেশালিস্ট',
      specialty: 'SEO & Ads Strategy',
      experience: '৩+ বছর',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop',
      rating: 4.7
    },
    {
      id: 4,
      name: 'সুমায়া পারভীন',
      role: 'অফিস অ্যাপ্লিকেশন ট্রেইনার',
      specialty: 'Microsoft Expert',
      experience: '২+ বছর',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
      rating: 4.8
    }
  ]

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Helmet>
        <title>ইন্সট্রাক্টর | সিয়াম আইটি ইনস্টিটিউট</title>
        <meta name="description" content="সিয়াম আইটি'র অভিজ্ঞ এবং দক্ষ মেন্টরদের সাথে পরিচিত হোন যারা আপনাকে হাতেকলমে প্রশিক্ষণ দেবেন।" />
      </Helmet>

      {/* Header Section */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" alt="Instructors" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">আমাদের <span className="text-blue-500">ইন্সট্রাক্টর</span> বৃন্দ</h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              শিল্প-অভিজ্ঞ প্রশিক্ষক যারা আপনাকে শেখাবেন আধুনিক প্রযুক্তি এবং সফল ক্যারিয়ার গড়তে গাইড করবেন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((mentor, i) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-5xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100 group"
            >
              {/* Photo */}
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={mentor.image} 
                  alt={mentor.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-blue-600 flex items-center">
                  <Star size={14} className="fill-blue-600 mr-1" />
                  {mentor.rating}
                </div>
              </div>

              {/* Info */}
              <div className="p-8 text-center bg-white">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{mentor.name}</h3>
                <p className="text-blue-600 font-bold text-sm mb-4">{mentor.role}</p>
                <div className="flex items-center justify-center gap-2 mb-6 text-slate-500 text-sm italic">
                   <Award size={14} className="text-emerald-500" /> {mentor.specialty}
                </div>
                
                {/* Social Links (Removed deprecated Lucide brand icons) */}
                <div className="flex justify-center gap-4 pt-6 border-t border-slate-50">
                  <button className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                    <Globe size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all cursor-pointer">
                    <MessageCircle size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all cursor-pointer">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Join the Team CTA */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="bg-blue-600 rounded-5xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden rounded-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 text-center md:text-left mb-8 md:mb-0">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">আপনি কি একজন দক্ষ মেন্টর?</h2>
               <p className="text-blue-100 text-lg">আপনার অভিজ্ঞতা শেয়ার করতে আমাদের টিমে যোগ দিন এবং সমাজকে গড়তে সাহায্য করুন।</p>
            </div>
            <Link to="/join-instructor" className="relative z-10 px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl hover:scale-105 active:scale-95 transition-transform shadow-xl cursor-pointer block text-center">
               ইনস্ট্রাক্টর হিসেবে যোগ দিন
            </Link>
         </div>
      </section>
    </div>
  )
}

export default Instructors
