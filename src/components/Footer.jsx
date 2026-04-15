import React from 'react'
import { Link } from 'react-router-dom'
import { Monitor, Phone, Mail, MapPin, Globe, Share2, Video, Camera, ArrowRight } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const links = {
    'আমাদের সম্পর্কে': [
      { name: 'আমাদের কথা', path: '/about' },
      { name: 'কোর্সসমূহ', path: '/courses' },
      { name: 'ফটো গ্যালারি', path: '/gallery' },
      { name: 'ইন্সট্রাক্টর', path: '/instructors' },
      { name: 'ভর্তি তথ্য', path: '/enroll' },
    ],
    'জনপ্রিয় কোর্সসমূহ': [
      { name: 'গ্রাফিক ডিজাইন', path: '/courses' },
      { name: 'ওয়েব ডেভেলপমেন্ট', path: '/courses' },
      { name: 'ডিজিটাল মার্কেটিং', path: '/courses' },
      { name: 'অফিস অ্যাপ্লিকেশন', path: '/courses' },
    ],
  }

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="p-2 bg-blue-600 rounded-lg text-white">
                <Monitor size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                সিয়াম <span className="text-blue-500 italic">আইটি</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              আমরা আপনাকে দিচ্ছি আধুনিক প্রযুক্তিতে দক্ষ হওয়ার সেরা প্ল্যাটফর্ম। দক্ষ মেন্টর এবং লাইভ প্রজেক্টের সাথে আপনার ক্যারিয়ার শুরু করুন আমাদের সাথে।
            </p>
            <div className="flex space-x-4">
              {[Globe, Share2, Video, Camera].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          {Object.entries(links).map(([title, items], index) => (
            <div key={index}>
              <h3 className="text-white font-bold text-lg mb-6 flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                {title}
              </h3>
              <ul className="space-y-4">
                {items.map((item, i) => (
                  <li key={i}>
                    <Link to={item.path} className="flex items-center hover:text-blue-400 transition-colors group">
                      <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
              যোগাযোগ করুন
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-3">
                <div className="p-1.5 bg-slate-800 rounded-lg shrink-0 mt-1">
                  <MapPin size={18} className="text-blue-500" />
                </div>
                <span>সিয়াম টাওয়ার, রোড ১২, মিরপুর ১০, ঢাকা ১২১৬</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="p-1.5 bg-slate-800 rounded-lg shrink-0">
                  <Phone size={18} className="text-blue-500" />
                </div>
                <span>+৮৮০ ১২৩৪ ৫৬৭৮৯০</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="p-1.5 bg-slate-800 rounded-lg shrink-0">
                  <Mail size={18} className="text-blue-500" />
                </div>
                <span>info@siamit.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© {currentYear} সিয়াম আইটি ইনস্টিটিউট। সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
