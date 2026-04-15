/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, MapPin, Send, CheckCircle, Info, ArrowRight } from 'lucide-react'

const Seminar = () => {
  const [submitted, setSubmitted] = useState(false)

  const seminars = [
    {
      id: 1,
      title: 'গ্রাফিক ডিজাইন ক্যারিয়ার গাইডলাইন',
      date: '১৮ এপ্রিল ২০২৪',
      time: 'সকাল ১০:৩০ মিঃ',
      type: 'সরাসরি অফিস (অফলাইন)',
      status: 'আসন্ন'
    },
    {
      id: 2,
      title: 'ফ্রিল্যান্সিংয়ে সাফল্যের মূলমন্ত্র',
      date: '২৫ এপ্রিল ২০২৪',
      time: 'বিকাল ০৩:৩০ মিঃ',
      type: 'অনলাইন (জুম)',
      status: 'আসন্ন'
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      <Helmet>
        <title>ফ্রি সেমিনার | সিয়াম আইটি ইনস্টিটিউট</title>
        <meta name="description" content="আমাদের ফ্রি সেমিনারে জয়েন করুন এবং আপনার ক্যারিয়ারের সঠিক পথ খুঁজে নিন।" />
      </Helmet>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop" alt="Seminar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">ফ্রি <span className="text-blue-500">সেমিনার</span> ও ওয়ার্কশপ</h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              অভিজ্ঞ মেন্টরদের সাথে সরাসরি আলোচনা করুন এবং আপনার পছন্দের কোর্সে জয়েন করার আগে সব ধারণা পরিষ্কার করে নিন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Seminars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-blue-600">
          
          {/* Upcoming Seminars List */}
          <div className="space-y-8">
              <h2 className="text-2xl font-bold mb-8 text-slate-800 flex items-center">
                <Info size={24} className="mr-3 text-blue-600" /> আসন্ন সেমিনারসমূহ
              </h2>
              {seminars.map((seminar) => (
                <motion.div 
                  key={seminar.id}
                  whileHover={{ x: 10 }}
                  className="bg-white p-8 rounded-4xl shadow-sm border border-slate-100 transition-all hover:shadow-md"
                >
                  <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-bold mb-6 inline-block">
                    {seminar.status}
                  </span>
                  <h3 className="text-2xl font-bold mb-6 text-slate-800">{seminar.title}</h3>
                  <div className="space-y-4 text-slate-600 font-medium">
                    <div className="flex items-center">
                      <Calendar size={18} className="mr-3 text-blue-500" /> {seminar.date}
                    </div>
                    <div className="flex items-center">
                      <Clock size={18} className="mr-3 text-blue-500" /> {seminar.time}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={18} className="mr-3 text-blue-500" /> {seminar.type}
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>

          {/* Registration Form */}
          <div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-10 rounded-5xl shadow-2xl border border-slate-100"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                     <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle size={40} />
                     </div>
                     <h2 className="text-2xl font-bold mb-4">রেজিস্ট্রেশন সফল হয়েছে!</h2>
                     <p className="text-slate-600 mb-8">আমরা আপনাকে খুব শীঘ্রই কল করে বিস্তারিত জানিয়ে দেব।</p>
                     <button 
                        onClick={() => setSubmitted(false)}
                        className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all cursor-pointer"
                     >
                        আবার আবেদন করুন
                     </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit} 
                    className="space-y-8"
                  >
                    <h3 className="text-2xl font-bold mb-8 text-slate-800">সিট বুকিং দিন</h3>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-slate-500">আপনার নাম</label>
                      <input required type="text" placeholder="পুরো নাম" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-slate-500">মোবাইল নম্বর</label>
                      <input required type="tel" placeholder="০১৭০০XXXXXX" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-slate-500">সেমিনার নির্বাচন করুন</label>
                      <select required className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer">
                        {seminars.map(s => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="w-full py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-xl hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer">
                      বুকিং দিন <ArrowRight size={20} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Seminar
