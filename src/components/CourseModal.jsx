import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Star, Users, CheckCircle2, Cpu, TrendingUp, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const CourseModal = ({ selectedCourse, setSelectedCourse }) => {
  if (!selectedCourse) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-100 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        onClick={() => setSelectedCourse(null)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden relative cursor-default my-8"
          onClick={e => e.stopPropagation()}
        >
          {/* Close Button */}
          <button 
            onClick={() => setSelectedCourse(null)}
            className="absolute top-6 right-6 z-20 bg-white shadow-lg p-2 rounded-full hover:bg-red-50 hover:text-red-500 transition-all cursor-pointer"
          >
            <X size={24} />
          </button>

          <div className="flex flex-col md:flex-row">
            {/* Modal Sidebar/Image */}
            <div className="md:w-2/5 relative h-64 md:h-auto">
              <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-blue-900/90 via-transparent to-transparent flex flex-col justify-end p-8">
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-white text-sm font-bold inline-flex items-center w-fit mb-4">
                   <Star size={16} className="fill-yellow-400 text-yellow-400 mr-2" />
                   {selectedCourse.rating} Course Rating
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{selectedCourse.title}</h2>
                <p className="text-blue-100 flex items-center">
                  <Users size={16} className="mr-2" />
                  {selectedCourse.students} Students
                </p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="md:w-3/5 p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold text-sm">
                  {selectedCourse.duration}
                </div>
                {selectedCourse.fullDetails?.classes && (
                  <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl font-bold text-sm">
                    {selectedCourse.fullDetails.classes}
                  </div>
                )}
              </div>

              {selectedCourse.fullDetails?.description && (
                <p className="text-slate-600 mb-8 leading-relaxed italic">
                  "{selectedCourse.fullDetails.description}"
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                {selectedCourse.fullDetails?.modules && (
                  <div>
                    <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                      <CheckCircle2 size={18} className="text-blue-500 mr-2" />
                      কি কি শিখবেন:
                    </h4>
                    <ul className="space-y-3">
                      {selectedCourse.fullDetails.modules.map((m, i) => (
                        <li key={i} className="text-slate-500 text-sm flex items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 mr-2 shrink-0" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div>
                  {selectedCourse.fullDetails?.tools && (
                    <div className="mb-8">
                      <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                        <Cpu size={18} className="text-purple-500 mr-2" />
                        ব্যবহৃত টুলস:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourse.fullDetails.tools.map((t, i) => (
                          <span key={i} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-bold">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {selectedCourse.fullDetails?.projects && (
                    <div>
                       <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                        <TrendingUp size={18} className="text-orange-500 mr-2" />
                        লাইভ প্রজেক্ট:
                      </h4>
                      <p className="text-slate-500 text-sm">{selectedCourse.fullDetails.projects}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/enroll" 
                  onClick={() => setSelectedCourse(null)}
                  className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all text-center shadow-lg shadow-blue-200"
                >
                  এখনই ভর্তি হোন
                </Link>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all text-center"
                >
                  বন্ধ করুন
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default CourseModal
