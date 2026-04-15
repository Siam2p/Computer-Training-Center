/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Phone, Mail, BookOpen, MapPin, Send, CheckCircle } from 'lucide-react'

const Enrollment = () => {
  const [submitted, setSubmitted] = useState(false)

  const courses = [
    'গ্রাফিক ডিজাইন',
    'ওয়েব ডেভেলপমেন্ট',
    'ডিজিটাল মার্কেটিং',
    'অফিস অ্যাপ্লিকেশন',
    'ইউআই/ইউএক্স ডিজাইন',
    'ভিডিও এডিটিং'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-5xl shadow-2xl text-center max-w-lg w-full"
        >
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-slate-800">অভিনন্দন!</h2>
          <p className="text-slate-600 text-lg mb-8">
            আপনার ভর্তির আবেদনটি সফলভাবে জমা হয়েছে। আমাদের প্রতিনিধি খুব শীঘ্রই আপনার সাথে যোগাযোগ করবেন।
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all cursor-pointer shadow-lg shadow-blue-200"
          >
            আবার আবেদন করুন
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pb-20 bg-white">
      <Helmet>
        <title>ভর্তি হোন | সিয়াম আইটি ইনস্টিটিউট</title>
        <meta name="description" content="সিয়াম আইটি ইনস্টিটিউটে ভর্তির জন্য আবেদন করুন এবং আপনার ক্যারিয়ার শুরু করুন।" />
      </Helmet>

      {/* Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop" alt="Enrollment" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-blue-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">ভর্তির আবেদন ফরম</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              নিচের ফরমটি পূরণ করে আমাদের সাথে আপনার ক্যারিয়ারের নতুন যাত্রা শুরু করুন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-14 rounded-5xl shadow-2xl border border-slate-100"
        >
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 flex items-center">
                  <User size={16} className="mr-2 text-blue-500" /> আপনার পূর্ণ নাম
                </label>
                <input 
                  required
                  type="text" 
                  placeholder="নাম লিখুন"
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 flex items-center">
                  <Phone size={16} className="mr-2 text-emerald-500" /> মোবাইল নম্বর
                </label>
                <input 
                  required
                  type="tel" 
                  placeholder="নম্বর দিন"
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 flex items-center">
                  <Mail size={16} className="mr-2 text-orange-500" /> ইমেইল ঠিকানা
                </label>
                <input 
                  type="email" 
                  placeholder="example@email.com"
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 flex items-center">
                  <BookOpen size={16} className="mr-2 text-purple-500" /> কোর্স পছন্দ করুন
                </label>
                <select 
                  required
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none cursor-pointer"
                >
                  <option value="">কোর্স নির্বাচন করুন</option>
                  {courses.map((course, i) => (
                    <option key={i} value={course}>{course}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-500 flex items-center">
                <MapPin size={16} className="mr-2 text-red-500" /> আপনার বর্তমান ঠিকানা
              </label>
              <textarea 
                rows="4"
                placeholder="ঠিকানা বিস্তারিত লিখুন"
                className="w-full px-6 py-4 bg-slate-50 border-none rounded-4xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none resize-none"
              ></textarea>
            </div>

            <div className="pt-6">
              <button 
                type="submit"
                className="w-full py-5 bg-blue-600 text-white font-bold rounded-2xl text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                আবেদন জমা দিন <Send size={20} />
              </button>
            </div>
          </form>
        </motion.div>
      </section>
    </div>
  )
}

export default Enrollment
