import React from 'react'
import { Helmet } from 'react-helmet-async'
/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion'
import { Search, Filter, BookOpen, Clock, Users, Star, ArrowRight, Info } from 'lucide-react'
import CourseModal from '../components/CourseModal'

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = React.useState(null)

  const courses = [
    {
      id: 1,
      title: 'প্রফেশনাল গ্রাফিক ডিজাইন',
      category: 'ডিজাইন',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop',
      rating: 4.9,
      reviews: '৮৫',
      duration: '৪ মাস',
      students: '২৪০+',
      price: '৮,০০০৳',
      discountPrice: '৫,০০০৳',
      fullDetails: {
        description: 'গ্রাফিক ডিজাইন হলো সৃজনশীলতা এবং প্রযুক্তির সংমিশ্রণ। এই কোর্সে আমরা আপনাকে একদম জিরো থেকে অ্যাডভান্স লেভেল পর্যন্ত মাস্টার বানাবো।',
        modules: ['ফটোশপ বেসিক টু অ্যাডভান্স', 'ইলাস্ট্রেটর লোগো ডিজাইন', 'ব্যানার ও ফ্লায়ার মেকিং', 'কালার থিওরি ও টাইপোগ্রাফি', 'ক্লায়েন্ট কমিউনিকেশন ও মার্কেটপ্লেস'],
        tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma'],
        classes: '৪৮টি ক্লাস',
        projects: '১০+ লাইভ প্রজেক্ট'
      }
    },
    {
      id: 2,
      title: 'ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট',
      category: 'ডেভেলপমেন্ট',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2128&auto=format&fit=crop',
      rating: 4.8,
      reviews: '১২০',
      duration: '৬ মাস',
      students: '৩৫০+',
      price: '১৫,০০০৳',
      discountPrice: '১০,০০০৳',
      fullDetails: {
        description: 'আধুনিক ওয়েব প্রযুক্তির সাথে নিজেকে আপডেট রাখুন। ফ্রন্টএন্ড থেকে ব্যাকএন্ড - সব শিখুন এক কোর্সে।',
        modules: ['HTML5 & CSS3 (Tailwind)', 'JavaScript (ES6+)', 'React.js & Firebase', 'Node.js & MongoDB', 'গিট ও গিটহাব ভার্সন কন্ট্রোল'],
        tools: ['VS Code', 'Chrome DevTools', 'Postman', 'Git'],
        classes: '৭২টি ক্লাস',
        projects: '১৫+ প্রজেক্ট'
      }
    },
    {
      id: 3,
      title: 'ডিজিটাল মার্কেটিং এক্সপার্ট',
      category: 'মার্কেটিং',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
      rating: 4.7,
      reviews: '৬৫',
      duration: '৩ মাস',
      students: '১৮০+',
      price: '৬,০০০৳',
      discountPrice: '৪,০০০৳',
      fullDetails: {
        description: 'অনলাইনে ব্যবসার প্রসারে ডিজিটাল মার্কেটিং এর বিকল্প নেই। শিখুন সঠিক কৌশল এবং হন একজন দক্ষ মার্কেটার।',
        modules: ['ফেসবুক ও ইনস্টাগ্রাম অ্যাডস', 'গুগল সার্চ ইঞ্জিন অপ্টিমাইজেশন (SEO)', 'কনটেন্ট মার্কেটিং ও ইউটিউব', 'ইমেল মার্কেটিং ও অটোমেশন', 'মার্কেটপ্লেসে গিগ র‍্যাঙ্কিং'],
        tools: ['Meta Business Suite', 'Google Ads Manager', 'SEMrush', 'Canva'],
        classes: '৩৬টি ক্লাস',
        projects: '৫+ রিয়েল কেস স্টাডি'
      }
    },
    {
      id: 4,
      title: 'অ্যাডভান্সড এক্সেল ও অফিস অ্যাপ্লিকেশন',
      category: 'অফিস',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop',
      rating: 4.6,
      reviews: '৯২',
      duration: '৩ মাস',
      students: '৪২০+',
      price: '৪,০০০৳',
      discountPrice: '২,৫০০৳',
      fullDetails: {
        description: 'অফিস ম্যানেজমেন্টের জন্য এক্সেল এবং অন্যান্য অ্যাপ্লিকেশনে দক্ষ হওয়া অত্যন্ত জরুরি।',
        modules: ['অ্যাডভান্সড এক্সেল (কার্যাবলি ও ম্যাজিক)', 'পাওয়ারপয়েন্ট প্রেজেন্টেশন', 'এমএস ওয়ার্ড ডকুমেন্টেশন', 'ডাটা এন্ট্রি ও টাইপিং স্পিড', 'অফিস অটোমেশন হ্যাকস'],
        tools: ['MS Excel', 'MS Word', 'MS PowerPoint'],
        classes: '৩৬টি ক্লাস',
        projects: '৩+ প্রজেক্ট'
      }
    },
    {
      id: 5,
      title: 'ইউআই/ইউএক্স ডিজাইন মাস্টারক্লাস',
      category: 'ডিজাইন',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070&auto=format&fit=crop',
      rating: 4.9,
      reviews: '৪৮',
      duration: '৪ মাস',
      students: '১১০+',
      price: '১২,০০০৳',
      discountPrice: '৮,০০০৳',
      fullDetails: {
        description: 'মানুষের ব্যবহারযোগ্য ডিজিটাল পন্য তৈরির শিল্পই হলো ইউআই/ইউএক্স।',
        modules: ['ডিজাইন থিংকিং প্রসেস', 'ইউজার রিসার্চ ও মকআপ', 'ওয়্যারফ্রেম ও প্রোটোটাইপিং', 'ഫിഗ്ম (Figma) অ্যাডভান্সড', 'কেস স্টাডি মেকিং'],
        tools: ['Figma', 'Adobe XD', 'FigJam'],
        classes: '৪৮টি ক্লাস',
        projects: '২টি প্রফেশনাল কেস স্টাডি'
      }
    },
    {
      id: 6,
      title: 'ভিডিও এডিটিং ও মোশন গ্রাফিক্স',
      category: 'ডিজাইন',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop',
      rating: 4.8,
      reviews: '৭৪',
      duration: '৪ মাস',
      students: '১৫০+',
      price: '১০,০০০৳',
      discountPrice: '৬,৫০০৳'
    }
  ]

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      <Helmet>
        <title>আমাদের কোর্সসমূহ | সিয়াম আইটি ইনস্টিটিউট</title>
        <meta name="description" content="সিয়াম আইটি'র সেরা কোর্সগুলো দেখে নিন এবং আপনার পছন্দের কোর্সটি বেছে নিয়ে ক্যারিয়ার শুরু করুন।" />
      </Helmet>

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop" alt="Courses" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">আমাদের ডিজিটাল কোর্সসমূহ</h1>
            <p className="text-blue-100 text-lg md:text-xl leading-relaxed">
              আপনার স্বপ্নকে বাস্তবে রূপ দিতে আমরা নিয়ে এসেছি আধুনিক সব আইটি কোর্স। আপনার পছন্দের রিটেইল বা কর্পোরেট কোর্সটি আজই পছন্দ করুন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left Side: Search */}
          <div className="w-full md:max-w-md flex bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="relative grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="কোর্স খুঁজুন..." 
                className="w-full pl-11 pr-4 py-3 bg-white border-none focus:ring-0 focus:outline-none transition-all outline-none text-slate-700"
              />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 font-bold transition-colors z-10 shrink-0">
              খুঁজুন
            </button>
          </div>

          {/* Right Side: Filters */}
          <div className="w-full md:w-auto relative flex items-center bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="pl-4 pr-2 text-blue-600">
              <Filter size={18} />
            </div>
            <select className="w-full md:w-auto py-3 pr-8 pl-1 bg-transparent text-slate-700 font-bold transition-all outline-none border-none cursor-pointer appearance-none">
              <option>সব ক্যাটাগরি</option>
              <option>গ্রাফিক ডিজাইন</option>
              <option>ওয়েব ডেভেলপমেন্ট</option>
              <option>ডিজিটাল মার্কেটিং</option>
            </select>
            {/* Custom dropdown arrow to replace native appearance */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* Course Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-4xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                  {course.category}
                </div>
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-blue-600 shadow-sm flex items-center">
                  <Star size={14} className="fill-blue-600 mr-1" />
                  {course.rating} ({course.reviews})
                </div>
              </div>

              <div className="p-8 flex flex-col grow">
                <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">
                  <span className="flex items-center">
                    <Clock size={16} className="mr-1 text-blue-500" /> {course.duration}
                  </span>
                  <span className="flex items-center">
                    <Users size={16} className="mr-1 text-blue-500" /> {course.students} স্টুডেন্ট
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-6 text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>

                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between gap-4">
                  <div className="shrink-0">
                    <span className="text-sm text-slate-400 line-through mr-2">{course.price}</span>
                    <span className="text-2xl font-black text-blue-600">{course.discountPrice}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSelectedCourse(course)}
                      className="px-4 py-2.5 bg-slate-50 text-slate-600 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all text-xs flex items-center group/btn cursor-pointer"
                    >
                      <Info size={16} className="mr-1.5" />
                      বিস্তারিত
                    </button>
                    <button 
                      onClick={() => setSelectedCourse(course)}
                      className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all transform hover:scale-110 active:scale-95 cursor-pointer"
                    >
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-16">
          <button className="px-10 py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform active:scale-95 shadow-lg shadow-blue-100/50 text-center">
            আরো দেখুন
          </button>
        </div>
      </section>

      {/* Reusable Course Modal */}
      <CourseModal selectedCourse={selectedCourse} setSelectedCourse={setSelectedCourse} />
    </div>
  )
}

export default Courses
