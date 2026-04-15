/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Maximize2, X } from 'lucide-react'

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null)

  const images = [
    { id: 1, category: 'Lab', title: 'আধুনিক কম্পিউটার ল্যাব', src: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2128&auto=format&fit=crop' },
    { id: 2, category: 'Events', title: 'সাফল্যের সার্টিফিকেট প্রদান', src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop' },
    { id: 3, category: 'Students', title: 'গ্রুপ স্টাডি সেশন', src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop' },
    { id: 4, category: 'Lab', title: 'প্র্যাকটিক্যাল ক্লাস', src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop' },
    { id: 5, category: 'Events', title: 'বার্ষিক পিকনিক ২০২৪', src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop' },
    { id: 6, category: 'Students', title: 'আমাদের কৃতি শিক্ষার্থী', src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop' },
  ]


  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      <Helmet>
        <title>গ্যালারি | সিয়াম আইটি ইনস্টিটিউট</title>
        <meta name="description" content="সিয়াম আইটি'র আধুনিক ল্যাব এবং সাফল্যের মুহূর্তগুলো দেখে নিন।" />
      </Helmet>

      {/* Header */}
      <section className="relative pt-32 pb-40 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Gallery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">ফটো <span className="text-blue-500">গ্যালারি</span></h1>
            <p className="text-slate-200 text-lg max-w-2xl mx-auto italic">
              আমাদের সেন্টারের পরিবেশ এবং বিভিন্ন অনুষ্ঠানের কিছু বিশেষ মুহূর্ত।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          <AnimatePresence mode="popLayout">
            {images.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative h-80 rounded-5xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all"
                onClick={() => setSelectedImg(img)}
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <Maximize2 className="mx-auto mb-2" />
                    <p className="font-bold text-lg">{img.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-blue-500 transition-colors cursor-pointer"
              onClick={() => setSelectedImg(null)}
            >
              <X size={48} />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="max-w-5xl w-full h-full flex flex-col items-center justify-center cursor-default"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImg.src} alt={selectedImg.title} className="max-w-full max-h-[80vh] object-contain rounded-3xl" />
              <div className="text-center mt-6 text-white">
                <h3 className="text-2xl font-bold">{selectedImg.title}</h3>
                <p className="text-slate-400">{selectedImg.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
