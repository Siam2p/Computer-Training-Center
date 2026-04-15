import React from 'react'
import { Helmet } from 'react-helmet-async'
import { Flag, Compass, Brain, Layers } from 'lucide-react'

const Strategy = () => {
  const strategies = [
    {
      title: 'праকটিক্যাল কারিকুলাম',
      description: 'আমাদের প্রতিটি কোর্স ইন্ডাস্ট্রির বর্তমান চাহিদার উপর ভিত্তি করে প্র্যাকটিক্যাল প্রজেক্ট-ভিত্তিক ভাবে তৈরি করা হয়।',
      icon: Layers,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'ক্যারিয়ার মেন্টরশিপ',
      description: 'আমরা শুধুমাত্র শিক্ষাই দিই না, সাথে সাথে চাকরির ইন্টারভিউ ও ফ্রিল্যান্সিংয়ের জন্য প্রয়োজনীয় সব গাইডলাইন প্রদান করি।',
      icon: Compass,
      color: 'bg-purple-50 text-purple-600'
    },
    {
      title: 'নিরন্তর স্কিল ডেভেলপমেন্ট',
      description: 'যেকোনো আইটি বিষয়ের রেগুলার আপডেটগুলোর সাথে পরিচিত হতে আমাদের রানিং স্টুডেন্ট ও অ্যালামনাইদের জন্য সেমিনার আয়োজন করে থাকি।',
      icon: Brain,
      color: 'bg-emerald-50 text-emerald-600'
    }
  ]

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      <Helmet>
        <title>আমাদের স্ট্র্যাটেজি | সিয়াম আইটি ইনস্টিটিউট</title>
      </Helmet>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" alt="Strategy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">আমাদের <span className="text-blue-500 italic">স্ট্র্যাটেজি</span></h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              সাফল্যের পেছনে থাকে নিখুঁত পরিকল্পনা এবং সঠিক স্ট্র্যাটেজি। জানুন আমরা কীভাবে আমাদের লক্ষ্য অর্জন করি।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {strategies.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-4xl shadow-lg border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${item.color}`}>
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Strategy
