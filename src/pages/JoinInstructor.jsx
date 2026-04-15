import React from 'react'
import { Helmet } from 'react-helmet-async'
import { Upload, Briefcase, GraduationCap, Mail, Phone, User, Send } from 'lucide-react'

const JoinInstructor = () => {
  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      <Helmet>
        <title>ইনস্ট্রাক্টর হিসেবে যোগ দিন | সিয়াম আইটি</title>
        <meta name="description" content="সিয়াম আইটি ইনস্টিটিউট-এ মেন্টর হিসেবে জয়েন করুন এবং আপনার নলেজ শেয়ার করুন।" />
      </Helmet>

      {/* Header Section */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" alt="Join as Instructor" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-blue-900/90 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white mb-6 backdrop-blur-md border border-white/30 text-sm font-bold uppercase tracking-wider">
              <Briefcase size={16} /> ক্যারিয়ার অপরচুনিটি
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">আমাদের <span className="text-blue-400">টিমে</span> যোগ দিন</h1>
            <p className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              আপনার অভিজ্ঞতা এবং দক্ষতা শেয়ার করে হাজারো শিক্ষার্থীর সুন্দর ভবিষ্যৎ গড়ার কারিগর হোন।
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-4xl p-8 md:p-12 shadow-2xl border border-slate-100"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">আবেদন ফর্ম</h2>
            <p className="text-slate-500">নিচের ফর্মটি নির্ভুলভাবে পূরণ করে আপনার আবেদন জমা দিন।</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">আপনার পুরো নাম *</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="নাম লিখুন"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">মোবাইল নম্বর *</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="tel" 
                    placeholder="01XXXXXXXXX"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">ইমেইল অ্যাড্রেস *</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    type="email" 
                    placeholder="example@mail.com"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              {/* Subject Selection */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">যে বিষয়ের ইনস্ট্রাক্টর হতে চান *</label>
                <div className="relative">
                  <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10" size={20} />
                  <select 
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none appearance-none"
                    required
                  >
                    <option value="" disabled selected>কোর্স নির্বাচন করুন</option>
                    <option value="web">ওয়েব ডিজাইন ও ডেভেলপমেন্ট</option>
                    <option value="graphics">প্রফেশনাল গ্রাফিক ডিজাইন</option>
                    <option value="digital">ডিজিটাল মার্কেটিং</option>
                    <option value="office">অফিস অ্যাপ্লিকেশন</option>
                    <option value="other">অন্যান্য (বিস্তারিত জানান)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">আপনার পূর্ব অভিজ্ঞতা সম্পর্কে লিখুন *</label>
              <textarea 
                rows="4"
                placeholder="প্রশিক্ষণ বা কাজের অভিজ্ঞতা বিস্তারিতভাবে বর্ণনা করুন..."
                className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none resize-none"
                required
              ></textarea>
            </div>

            {/* CV Upload */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">সিভি / পোর্টফোলিও আপলোড করুন *</label>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-2xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-3 text-slate-400" />
                  <p className="mb-2 text-sm text-slate-500 font-bold"><span className="text-blue-600">ক্লিক করুন</span> অথবা ফাইল এখানে ড্রপ করুন</p>
                  <p className="text-xs text-slate-400 uppercase font-bold">PDF (MAX. 5MB)</p>
                </div>
                <input type="file" className="hidden" accept=".pdf" />
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-5 px-6 rounded-2xl bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all transform active:scale-[0.98]"
            >
              <Send size={20} /> আবেদন জমা দিন
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  )
}

export default JoinInstructor
