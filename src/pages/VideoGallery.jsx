import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { PlayCircle, X } from 'lucide-react'

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null)

  const videos = [
    { id: 1, category: 'Tutorials', title: 'গ্রাফিক ডিজাইন বেসিকস', thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 2, category: 'Events', title: 'আইটি সেমিনার ২০২৪', thumbnail: 'https://images.unsplash.com/photo-1475721025505-24ce4eef10ba?q=80&w=2070&auto=format&fit=crop', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 3, category: 'Students', title: 'শিক্ষার্থীদের মতামত', thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 4, category: 'Tutorials', title: 'এইচটিএমএল ও সিএসএস', thumbnail: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2128&auto=format&fit=crop', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 5, category: 'Events', title: 'সার্টিফিকেট প্রদান অনুষ্ঠান', thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 6, category: 'Students', title: 'সফল ফ্রিল্যান্সারদের গল্প', thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ]


  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      <Helmet>
        <title>ভিডিও গ্যালারি | সিয়াম আইটি ইনস্টিটিউট</title>
      </Helmet>

      {/* Header */}
      <section className="relative pt-32 pb-40 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1475721025505-24ce4eef10ba?q=80&w=2070&auto=format&fit=crop" alt="Video Gallery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">ভিডিও <span className="text-blue-500">গ্যালারি</span></h1>
            <p className="text-slate-200 text-lg max-w-2xl mx-auto italic">
              শিল্প-অভিজ্ঞ প্রশিক্ষক যারা আপনাকে শেখাবেন আধুনিক প্রযুক্তি এবং সফল ক্যারিয়ার গড়তে গাইড করবেন।
            </p>
          </motion.div>
        </div>
      </section>


      {/* Video Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          <AnimatePresence mode="popLayout">
            {videos.map((vid) => (
              <motion.div
                key={vid.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative h-64 rounded-5xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all"
                onClick={() => setSelectedVideo(vid)}
              >
                <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/60 transition-colors flex items-center justify-center">
                  <PlayCircle size={64}  className="text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-sm" />
                </div>
                <div className="absolute bottom-0 left-0 w-full p-4 bg-linear-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-bold text-lg">{vid.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Video Lightbox */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={() => setSelectedVideo(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-blue-500 transition-colors cursor-pointer"
              onClick={() => setSelectedVideo(null)}
            >
              <X size={48} />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl cursor-default"
              onClick={e => e.stopPropagation()}
            >
              <iframe 
                src={selectedVideo.src} 
                title={selectedVideo.title}
                className="w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default VideoGallery
