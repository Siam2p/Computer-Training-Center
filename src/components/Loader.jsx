import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Monitor } from 'lucide-react'

const Loader = ({ onComplete }) => {
  useEffect(() => {
    // 2-second premium loading sequence
    const timer = setTimeout(() => {
      onComplete()
    }, 2000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      key="loader"
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-100 bg-blue-600 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Pulsing Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
          className="bg-white p-5 rounded-3xl shadow-2xl mb-8"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Monitor size={56} className="text-blue-600" />
          </motion.div>
        </motion.div>

        {/* Loading Text */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3 }}
           className="text-center"
        >
           <h1 className="text-3xl font-bold text-white mb-2 tracking-wide font-['Hind_Siliguri']">
             সিয়াম <span className="italic opacity-80">আইটি</span>
           </h1>
        </motion.div>

        {/* Progress Bar */}
        <motion.div 
          className="w-48 h-1.5 bg-blue-800 rounded-full mt-8 overflow-hidden relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div 
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute top-0 left-0 h-full bg-white rounded-full"
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Loader
