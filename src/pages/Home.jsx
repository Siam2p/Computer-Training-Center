import React from 'react'
import { Helmet } from 'react-helmet-async'
import HeroCarousel from '../components/HeroCarousel'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, TrendingUp, Users, Cpu, ArrowRight, Star, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import CourseModal from '../components/CourseModal'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

// Assets
import bdGovLogo from '../assets/logos/bd_gov.png'
import btebLogo from '../assets/logos/bteb.png'

const Home = () => {
  const [selectedCourse, setSelectedCourse] = React.useState(null)
  const instructors = [
    {
      id: 1,
      name: 'সিয়াম আহমেদ',
      role: 'সিনিয়র ওয়েব ডেভেলপার',
      specialty: 'React & Next.js Expert',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
      rating: 4.9
    },
    {
      id: 2,
      name: 'তানজিলা হক',
      role: 'লিড গ্রাফিক ডিজাইনার',
      specialty: 'UI/UX & Branding',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
      rating: 4.8
    },
    {
      id: 3,
      name: 'রাকিব হাসান',
      role: 'ডিজিটাল মার্কেটিং স্পেশালিস্ট',
      specialty: 'SEO & Ads Strategy',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop',
      rating: 4.7
    },
    {
      id: 4,
      name: 'সুমায়া পারভীন',
      role: 'অফিস অ্যাপ্লিকেশন ট্রেইনার',
      specialty: 'Microsoft Expert',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
      rating: 4.8
    }
  ]

  const features = [
    {
      title: 'দক্ষ মেন্টর',
      description: 'শিল্প-অভিজ্ঞ প্রশিক্ষক যারা আপনাকে শেখাবেন হাতেকলমে।',
      icon: Users,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'আধুনিক ল্যাব',
      description: 'সর্বাধুনিক কম্পিউটার এবং হাই-স্পিড ইন্টারনেট সুবিধা।',
      icon: Cpu,
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      title: 'লাইভ প্রজেক্ট',
      description: 'বাস্তব প্রজেক্টে কাজ করার মাধ্যমে দক্ষতা বৃদ্ধি।',
      icon: CheckCircle2,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'ক্যারিয়ার সাপোর্ট',
      description: 'কোর্স শেষে চাকরির ইন্টারভিউয়ের জন্য পূর্ণ প্রস্তুতি।',
      icon: TrendingUp,
      color: 'bg-orange-100 text-orange-600'
    }
  ]

  const popularCourses = [
    {
      id: 1,
      title: 'প্রফেশনাল গ্রাফিক ডিজাইন',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop',
      students: '২৪০+',
      rating: 4.9,
      duration: '৪ মাস',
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
      title: 'ওয়েব ডিজাইন ও ডেভেলপমেন্ট',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2128&auto=format&fit=crop',
      students: '৩৫০+',
      rating: 4.8,
      duration: '৬ মাস',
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
      title: 'ডিজিটাল মার্কেটিং মাস্টারক্লাস',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
      students: '১৮০+',
      rating: 4.7,
      duration: '৩ মাস',
      fullDetails: {
        description: 'অনলাইনে ব্যবসার প্রসারে ডিজিটাল মার্কেটিং এর বিকল্প নেই। শিখুন সঠিক কৌশল এবং হন একজন দক্ষ মার্কেটার।',
        modules: ['ফেসবুক ও ইনস্টাগ্রাম অ্যাডস', 'গুগল সার্চ ইঞ্জিন অপ্টিমাইজেশন (SEO)', 'কনটেন্ট মার্কেটিং ও ইউটিউব', 'ইমেল মার্কেটিং ও অটোমেশন', 'মার্কেটপ্লেসে গিগ র‍্যাঙ্কিং'],
        tools: ['Meta Business Suite', 'Google Ads Manager', 'SEMrush', 'Canva'],
        classes: '৩৬টি ক্লাস',
        projects: '৫+ রিয়েল কেস স্টাডি'
      }
    }
  ]

  const accreditations = [
    {
      title: 'শিক্ষা মন্ত্রণালয়',
      description: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের শিক্ষা মন্ত্রণালয় কর্তৃক অনুমোদিত',
      ref: 'স্মারক নং: ৩৭.০০.০০০০.০৫৩.২৯.০০৮.২২.১৯৬',
      logo: bdGovLogo
    },
    {
      title: 'কারিগরি শিক্ষা বোর্ড',
      description: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের কারিগরি শিক্ষা বোর্ড কর্তৃক অনুমোদিত',
      ref: 'BTEB Code: 68105',
      logo: btebLogo
    },
    {
      title: 'ব্যানবেইস অনুমোদিত',
      description: 'বাংলাদেশ শিক্ষা তথ্য ও পরিসংখ্যান ব্যুরো (ব্যানবেইস) কর্তৃক অনুমোদিত',
      ref: 'EIIN No: 140126',
      logo: bdGovLogo
    }
  ]

  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>সিয়াম আইটি | সেরা কম্পিউটার ট্রেনিং সেন্টার</title>
        <meta name="description" content="সিয়াম আইটি ইনস্টিটিউট - আধুনিক প্রযুক্তিতে দক্ষ হওয়ার সেরা মাধ্যম। গ্রাফিক ডিজাইন, ওয়েব ডেভেলপমেন্ট এবং ডিজিটাল মার্কেটিং শিখুন আমাদের সাথে।" />
        <meta name="keywords" content="কম্পিউটার ট্রেনিং, গ্রাফিক ডিজাইন কোর্স, ওয়েব ডেভেলপমেন্ট, সিয়াম আইটি, আইটি ইনস্টিটিউট বাংলাদেশ" />
      </Helmet>

      {/* Hero Section */}
      <HeroCarousel />

      {/* Stats Section */}
      <section className="py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'সফল শিক্ষার্থী', value: '১২০০+' },
              { label: 'কোর্স সংখ্যা', value: '১৫+' },
              { label: 'অভিজ্ঞ মেন্টর', value: '২০+' },
              { label: 'সাফল্যের হার', value: '৯৮%' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.value}</h3>
                <p className="text-slate-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations Section */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/3 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 font-['Hind_Siliguri']">অনুমোদন <span className="text-blue-600">সমূহ</span></h2>
              <p className="text-slate-500 text-lg font-['Hind_Siliguri']">সিয়াম আইটি এর সরকারি অনুমোদন সমূহ</p>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
              {accreditations.map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-100 group hover:shadow-xl hover:bg-white transition-all">
                  <div className="w-20 h-20 shrink-0 bg-white rounded-2xl p-2 shadow-sm group-hover:scale-110 transition-transform">
                    <img src={item.logo} alt={item.title} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-1 font-['Hind_Siliguri']">{item.title}</h3>
                    <p className="text-sm text-slate-600 mb-2 leading-relaxed font-['Hind_Siliguri']">{item.description}</p>
                    <p className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full inline-block font-['Hind_Siliguri']">{item.ref}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold mb-6 text-slate-800 text-center"
            >
              কেন আমাদের <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">বেছে নিবেন?</span>
            </motion.h2>
            <p className="text-slate-600 text-lg leading-relaxed text-center">
              সিয়াম আইটি আপনাকে দিচ্ছি আধুনিক প্রযুক্তিতে দক্ষ হওয়ার সেরা প্ল্যাটফর্ম। দক্ষ মেন্টর এবং লাইভ প্রজেক্টের সাথে আপনার ক্যারিয়ার শুরু করুন আমাদের সাথে।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-slate-100 bg-white hover:border-blue-100 hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${feature.color}`}>
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-800">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Highlights */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-800">
                আমাদের জনপ্রিয় <span className="text-blue-600">কোর্সসমূহ</span>
              </h2>
              <p className="text-slate-600 text-lg">
                আপনার পছন্দের কোর্সটি বেছে নিন এবং আজই আপনার সফল আইটি ক্যারিয়ারের যাত্রা শুরু করুন।
              </p>
            </div>
            <Link to="/courses" className="px-8 py-3 rounded-full border-2 border-blue-600 text-blue-600 font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center group">
              সকল কোর্স
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularCourses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent z-10" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-blue-600 shadow-sm flex items-center">
                    <Star size={14} className="fill-blue-600 mr-1" />
                    {course.rating}
                  </div>
                </div>
                <div className="p-8 flex flex-col grow">
                  <div className="flex justify-between items-center text-sm text-slate-500 mb-2">
                    <span className="flex items-center text-blue-500">
                      <Users size={16} className="mr-1" />
                      {course.students} শিক্ষার্থী
                    </span>
                    <span className="bg-slate-100 px-3 py-1 rounded-full font-medium">{course.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-6 text-slate-800 grow leading-snug">
                    {course.title}
                  </h3>
                  <button 
                    onClick={() => setSelectedCourse(course)}
                    className="w-full py-4 text-center bg-blue-50 text-blue-600 font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all transform active:scale-95 cursor-pointer"
                  >
                    বিস্তারিত জানুন
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Carousel Section */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-slate-800"
          >
            আমাদের <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">টিম</span>
          </motion.h2>
          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">
            দেশের অন্যতম সেরা এবং অভিজ্ঞ মেন্টরদের সাথে সরাসরি শেখার সুযোগ। 
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
              1024: { slidesPerView: 4 },
            }}
            modules={[Pagination, Autoplay]}
            className="team-swiper pb-14!"
          >
            {instructors.map((mentor, index) => (
              <SwiperSlide key={index} className="h-auto">
                <div className="bg-white rounded-4xl overflow-hidden shadow-lg border border-slate-100 group h-full mx-2">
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
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{mentor.name}</h3>
                    <p className="text-blue-600 font-bold text-sm mb-3">{mentor.role}</p>
                    <div className="flex items-center justify-center gap-2 mb-2 text-slate-500 text-sm italic">
                       <Star size={14} className="text-emerald-500" /> {mentor.specialty}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        {/* Decorations */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-5xl border border-white/20 p-8 md:p-16 flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight max-w-2xl text-center">
              আপনি কি আপনার ক্যারিয়ার নিয়ে চিন্তিত?
            </h2>
            <p className="text-blue-50 text-xl mb-12 max-w-xl text-center">
              আমাদের ফ্রি সেমিনারে জয়েন করুন এবং আপনার সঠিক ক্যারিয়ার পাথ খুঁজে নিন আমাদের ক্যারিয়ার এক্সপার্টদের সাথে।
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/seminar" className="px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl text-lg shadow-xl shadow-blue-900/40 hover:scale-105 active:scale-95 transition-transform text-center">
                ফ্রি সেমিনারে জয়েন করুন
              </Link>
              <Link to="/contact" className="px-10 py-5 bg-transparent border-2 border-white text-white font-bold rounded-2xl text-lg hover:bg-white hover:text-blue-600 transition-all text-center">
                যোগাযোগ করুন
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Course Modal */}
      <CourseModal selectedCourse={selectedCourse} setSelectedCourse={setSelectedCourse} />
    </div>
  )
}

export default Home
