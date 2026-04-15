import React from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Trophy, Star, Users, MapPin } from 'lucide-react'

const Success = () => {
  const achievements = [
    { number: '৫০০০+', label: 'সফল গ্র্যাজুয়েট', icon: Users },
    { number: '৫০+', label: 'কর্পোরেট পার্টনার', icon: MapPin },
    { number: '৪.৯', label: 'গড় রেটিং', icon: Star },
    { number: '১০০%', label: 'সাপোর্ট গ্যারান্টি', icon: Trophy }
  ]

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      <Helmet>
        <title>সফলতা | সিয়াম আইটি ইনস্টিটিউট</title>
      </Helmet>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" alt="Success" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">আমাদের <span className="text-blue-500 italic">সফলতা</span></h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              শিক্ষার্থীদের সফল ক্যারিয়ারই আমাদের সবচেয়ে বড় অর্জন। চলুন দেখে নিই আমাদের কিছু উল্লেখ্যযোগ্য সাফল্য।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Success Stats */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 text-center shadow-lg border border-slate-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl mx-auto flex items-center justify-center text-blue-600 mb-6">
                <item.icon size={32} />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-2">{item.number}</h3>
              <p className="text-slate-500 font-bold">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
         <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
         >
           <h2 className="text-3xl font-bold text-slate-800 mb-6">লক্ষ্যে পৌঁছানোর গল্প</h2>
           <p className="text-slate-600 text-lg leading-relaxed bg-white p-8 rounded-3xl shadow-sm border border-slate-100 italic">
             "আমরা যখন সিয়াম আইটি শুরু করেছিলাম, আমাদের স্বপ্ন ছিল এমন একটা প্ল্যাটফর্ম তৈরি করা যেখান থেকে একজন সাধারণ স্টুডেন্ট এক্সট্রাঅর্ডিনারি স্কিল নিয়ে বের হবে। আজ যখন দেখি আমাদের স্টুডেন্টরা দেশে-বিদেশে ভালো ভালো কোম্পানিতে দক্ষতার সাথে কাজ করছে, তখন মনে হয় আমাদের পরিশ্রম সার্থক।"
           </p>
         </motion.div>
      </section>
    </div>
  )
}

export default Success
