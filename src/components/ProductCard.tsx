import React from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onSelect: (productId: string) => void;
  onOrderNow: (product: Product) => void;
  orderButtonText?: string;
}

export default function ProductCard({ product, onSelect, onOrderNow, orderButtonText }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="group relative bg-[#1A1A1A] border border-[#D4AF37]/10 hover:border-[#D4AF37] rounded-xl overflow-hidden transition-all duration-500 shadow-xl flex flex-col h-full"
      style={{ direction: 'rtl' }}
    >
      {/* Decorative Golden Ambient Backglow */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Badges container */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
        {product.isNew && (
          <span className="bg-[#D4AF37] text-[#0D0D0D] text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
            <Sparkles className="w-2.5 h-2.5" />
            جديد حصرًا
          </span>
        )}
        {!product.inStock && (
          <span className="bg-red-950/90 text-red-400 border border-red-500/20 text-[9px] font-bold px-2 py-0.5 rounded-full">
            نفذت الكمية
          </span>
        )}
      </div>

      {/* Product Image Viewer */}
      <div 
        onClick={() => onSelect(product.id)}
        className="relative aspect-square w-full bg-black overflow-hidden cursor-pointer"
      >
        <img
          src={product.mainImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Quick View overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
          <span className="px-5 py-2.5 rounded-full bg-[#D4AF37] text-black font-semibold text-xs tracking-wider transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
            تصفح التفاصيل الملكية
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Category & Rated */}
        <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono mb-2">
          <span className="uppercase text-[#D4AF37]/80 tracking-wide font-semibold">
            {product.category === 'watches' && 'ساعات النخبة'}
            {product.category === 'perfumes' && 'عطور ملكية'}
            {product.category === 'bags' && 'حقائب إيطالية'}
            {product.category === 'jewelry' && 'مجوهرات راقية'}
            {product.category === 'accessories' && 'إكسسوارات راقية'}
          </span>
          <div className="flex items-center gap-1.5 bg-[#0D0D0D]/50 px-2 py-0.5 rounded-full">
            <Star className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
            <span className="text-gray-300 font-bold">{product.rating}</span>
          </div>
        </div>

        {/* Product Title */}
        <h3 
          onClick={() => onSelect(product.id)}
          className="text-base font-serif font-bold text-[#D4AF37] group-hover:text-[#f3d973] hover:underline cursor-pointer transition-colors line-clamp-2 min-h-[48px] leading-snug"
        >
          {product.name}
        </h3>

        {/* Product subtitle in English if available */}
        {product.nameEn && (
          <p className="text-[11px] text-gray-500 font-sans tracking-wide italic mt-1 font-mono hover:text-white/40 transition-colors">
            {product.nameEn}
          </p>
        )}

        {/* Short description preview */}
        <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Space filler */}
        <div className="flex-1 mt-4"></div>

        {/* Pricing Layout */}
        <div className="flex items-baseline gap-2.5 mb-4">
          <span className="text-xl font-mono font-black text-white">{product.price} درهم</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through font-mono font-medium">{product.originalPrice} درهم</span>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="grid grid-cols-5 gap-2">
          {/* Detailed button */}
          <button
            onClick={() => onSelect(product.id)}
            className="col-span-2 border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-1 transition-all duration-300"
          >
            <span>التفاصيل</span>
          </button>

          {/* WhatsApp Action Button with Glow Hover */}
          <button
            onClick={() => onOrderNow(product)}
            className="col-span-3 bg-[#25D366] text-black text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1 transition-all duration-300 shadow-[0_3px_10px_rgba(37,211,102,0.15)] hover:shadow-[0_0_20px_rgba(37,211,102,0.6)] hover:brightness-110 active:scale-[0.98] cursor-pointer"
          >
            <span>{orderButtonText || 'اطلب الآن'}</span>
            <ArrowRight className="w-3.5 h-3.5 transform rotate-180" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
