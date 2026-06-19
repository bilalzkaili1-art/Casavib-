import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Banner } from '../types';

interface HeroBannerProps {
  banners: Banner[];
}

export default function HeroBanner({ banners }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (banners.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const current = banners[currentIndex];

  return (
    <div className="relative w-full h-[320px] md:h-[480px] overflow-hidden bg-black border-b border-[#D4AF37]/10">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image with Dark Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-black/80 z-10"></div>
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-90 saturate-[0.85]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Golden Ambient Corners */}
      <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-[#D4AF37]/30 z-20 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-[#D4AF37]/30 z-20 pointer-events-none hidden md:block"></div>

      {/* Slide Content */}
      <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-6">
        <div className="max-w-4xl flex flex-col items-center">
          {/* Small Elegancy Label */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#D4AF37] font-mono tracking-[0.3em] text-[10px] md:text-xs uppercase bg-[#1A1A1A]/90 border border-[#D4AF37]/45 px-3.5 py-1.5 rounded-full mb-4 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
          >
            مجموعة حصرية ملكية متميزة
          </motion.span>

          {/* Majestic Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-5xl font-serif font-bold text-white tracking-wide leading-relaxed mb-4 md:mb-6"
          >
            {current.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-gray-300 font-sans text-xs md:text-base leading-relaxed max-w-2xl px-4 md:px-0 text-gray-300 mb-6"
          >
            {current.subtitle}
          </motion.p>

          {/* Interactive Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="px-6 md:px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#A37B1F] text-black font-semibold text-xs md:text-sm tracking-widest hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_4px_20px_rgba(212,175,55,0.4)] border border-[#C5A030]"
          >
            {current.ctaText}
          </motion.button>
        </div>
      </div>

      {/* Navigation Controls */}
      {banners.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/10 hover:border-[#D4AF37] bg-black/60 flex items-center justify-center text-white hover:text-[#D4AF37] hover:scale-105 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/10 hover:border-[#D4AF37] bg-black/60 flex items-center justify-center text-white hover:text-[#D4AF37] hover:scale-105 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {banners.length > 1 && (
        <div className="absolute bottom-6 left-0 right-0 z-30 flex items-center justify-center gap-2">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            ></button>
          ))}
        </div>
      )}
    </div>
  );
}
