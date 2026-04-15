/* eslint-disable no-unused-vars */
import React from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, Share2 } from 'lucide-react'

const Contact = () => {
  return (
    <div className="pb-20 bg-white min-h-screen">
      <Helmet>
        <title>যোগাযোগ করুন | সিয়াম আইটি ইনস্টিটিউট</title>
        <meta name="description" content="সিয়াম আইটি ইনস্টিটিউটে ভতি ও কোর্স সংক্রান্ত যেকোনো তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন।" />
      </Helmet>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=2071&auto=format&fit=crop" alt="Contact Us" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">আমাদের সাথে <span className="text-blue-500 italic underline decoration-white/20 underline-offset-8">যোগাযোগ</span> করুন</h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
              আপনার যেকোনো প্রশ্ন বা মতামতের জন্য আমাদের মেইল করুন অথবা সরাসরি আমাদের অফিসে চলে আসুন। আমরা আপনাকে হিলপ করতে প্রস্তুত।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-50">
              <h2 className="text-2xl font-bold mb-10 text-slate-800 flex items-center">
                যোগাযোগের <span className="text-blue-600 ml-2">ঠিকানা</span>
              </h2>
              
              <ul className="space-y-10">
                <li className="flex items-start">
                  <div className="p-4 bg-blue-50 rounded-2xl mr-6 text-blue-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">প্রধান অফিস</h3>
                    <p className="text-slate-500 leading-relaxed">সিয়াম টাওয়ার, লেভেল ০৮, রোড ১২, মিরপুর ১০, ঢাকা ১২১৬</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="p-4 bg-emerald-50 rounded-2xl mr-6 text-emerald-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">ফোন করুন</h3>
                    <p className="text-slate-500 font-medium">+৮৮০ ১২৩৪ ৫৬৭৮৯০</p>
                    <p className="text-slate-500 font-medium">+৮৮০ ১৯০০ ৯৮৭৬৫৪</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="p-4 bg-purple-50 rounded-2xl mr-6 text-purple-600">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">ইমেইল</h3>
                    <p className="text-slate-500 font-medium">info@siamit.com</p>
                    <p className="text-slate-500 font-medium">support@siamit.com</p>
                  </div>
                </li>
              </ul>

              <div className="mt-12 pt-10 border-t border-slate-50">
                 <h3 className="font-bold mb-6">ফলো করুন</h3>
                 <div className="flex gap-4">
                    {[MessageCircle, Share2].map((Icon, i) => (
                      <button key={i} className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 cursor-pointer">
                        <Icon size={24} />
                      </button>
                    ))}
                 </div>
              </div>
            </div>
            
            <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-xl text-white">
               <h3 className="text-xl font-bold mb-6 flex items-center">
                <Clock size={20} className="mr-3" /> খোলা থাকার সময়
               </h3>
               <ul className="space-y-3">
                 <li className="flex justify-between items-center">
                   <span>শনিবার - বৃহস্পতিবার</span>
                   <span className="font-bold uppercase tracking-tighter">সকাল ১০টা - রাত ৮টা</span>
                 </li>
                 <li className="flex justify-between items-center opacity-50">
                   <span>শুক্রবার (বন্ধ)</span>
                   <span>ছুটির দিন</span>
                 </li>
               </ul>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-slate-50"
            >
              <h2 className="text-3xl font-bold mb-10 text-slate-800">সরাসরি <span className="text-blue-600">বলুন</span></h2>
              
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-500">আপনার নাম</label>
                    <input 
                      required
                      type="text" 
                      placeholder="নাম লিখুন"
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-500">মোবাইল নম্বর</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="নম্বর দিন"
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-500">ইমেইল ঠিকানা</label>
                  <input 
                    type="email" 
                    placeholder="example@email.com"
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-500">আপনার মেসেজ</label>
                  <textarea 
                    required
                    rows="5"
                    placeholder="আপনার প্রশ্নটি বিস্তারিত লিখুন"
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-4xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none resize-none"
                  ></textarea>
                </div>

                <button type="submit" className="w-full md:w-auto px-12 py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer">
                   মেসেজ পাঠান <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="h-[500px] w-full bg-slate-100 rounded-[3rem] overflow-hidden shadow-inner relative">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d279.28417760848237!2d89.68967444985114!3d24.46532088879004!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sbd!4v1775496736451!5m2!1sen!2sbd" 
                className="w-full h-full border-none grayscale hover:grayscale-0 transition-all duration-700"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
        </div>
      </section>
    </div>
  )
}

export default Contact
