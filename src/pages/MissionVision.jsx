import React from 'react'
import { Helmet } from 'react-helmet-async'
import { Target, Lightbulb, Compass, Award } from 'lucide-react'

const MissionVision = () => {
  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      <Helmet>
        <title>মিশন ও ভিশন | সিয়াম আইটি ইনস্টিটিউট</title>
      </Helmet>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Mission and Vision" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">আমাদের <span className="text-blue-500 italic">মিশন ও ভিশন</span></h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              প্রযুক্তিনির্ভর একটি উজ্জ্বল ভবিষ্যৎ গড়ার লক্ষ্যে আমাদের দীর্ঘমেয়াদি পরিকল্পনা।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white p-10 rounded-4xl shadow-xl border border-slate-100 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 text-blue-600 group-hover:scale-110 transition-transform duration-500">
               <Target size={120} />
            </div>
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 relative z-10">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6 relative z-10">আমাদের মিশন</h2>
            <p className="text-slate-600 text-lg leading-relaxed relative z-10">
              সিয়াম আইটি ইনস্টিটিউট-এর মূল লক্ষ্য হলো আধুনিক প্রযুক্তির মাধ্যমে বাংলাদেশের তরুণ সমাজকে বৈশ্বিক মানদণ্ডে দক্ষ করে গড়ে তোলা। আমরা চাই প্রতিটি শিক্ষার্থী যেন শুধু তাত্ত্বিক জ্ঞানই নয়, বরং বাস্তব কর্মক্ষেত্রে সফল হওয়ার জন্য প্রয়োজনীয় ব্যবহারিক দক্ষতা অর্জন করতে পারে। 
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 rounded-4xl shadow-xl border border-slate-100 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 text-emerald-600 group-hover:scale-110 transition-transform duration-500">
               <Lightbulb size={120} />
            </div>
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 relative z-10">
              <Lightbulb size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6 relative z-10">আমাদের ভিশন</h2>
            <p className="text-slate-600 text-lg leading-relaxed relative z-10">
              একটি প্রযুক্তিনির্ভর সমৃদ্ধ বাংলাদেশ গড়ে তোলা, যেখানে আমাদের শিক্ষার্থীরা দেশ ও বিদেশের আইটি সেক্টরে শীর্ষস্থানে নেতৃত্ব দেবে। আমরা আগামী ৫ বছরের মধ্যে দেশের অন্যতম সেরা আইটি ইনোভেশন হাব হিসেবে নিজেদের প্রতিষ্ঠিত করতে চাই।
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default MissionVision
