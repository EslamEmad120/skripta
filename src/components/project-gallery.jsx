'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export function ProjectGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images?.length) {
    return null
  }

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-surfaceSoft shadow-soft">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <img
            src={images[activeIndex]}
            alt={`Project image ${activeIndex + 1}`}
            loading="lazy"
            className="h-auto w-full max-h-[780px] object-cover"
          />
        </motion.div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {images.map((image, index) => (
          <button
            type="button"
            key={image}
            onClick={() => setActiveIndex(index)}
            className={`overflow-hidden rounded-[1.75rem] border transition duration-200 focus:outline-none focus:ring-2 focus:ring-white/30 ${
              index === activeIndex
                ? 'border-white/30'
                : 'border-white/10 hover:border-white/20'
            }`}
          >
            <motion.img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              loading="lazy"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="h-56 w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
