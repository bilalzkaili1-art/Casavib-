import React, { useState } from 'react';
import { Search, Sliders, ShoppingBag, Eye, LogIn } from 'lucide-react';
import { Category, StoreSettings } from '../types';

interface HeaderProps {
  categories: Category[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenAdmin: () => void;
  isAdminOpen: boolean;
  onGoHome: () => void;
  settings: StoreSettings;
}

export default function Header({
  categories,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onOpenAdmin,
  isAdminOpen,
  onGoHome,
  settings
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0D0D0D]/95 border-b border-[#D4AF37]/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={onGoHome}>
            <div className="relative w-10 h-10 border-2 border-[#D4AF37] rounded-full flex items-center justify-center bg-black hover:scale-105 transition-transform duration-300">
              <span className="text-[#D4AF37] font-serif text-xl font-bold tracking-widest">{settings.logoText || 'L'}</span>
              <div className="absolute -inset-0.5 border border-[#D4AF37]/40 rounded-full animate-pulse"></div>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-xl font-serif font-bold tracking-widest text-[#D4AF37] hover:text-[#f3d973] transition-colors">
                {settings.storeName || 'LUXE D\'OR'}
              </span>
              <span className="text-[10px] text-gray-400 tracking-wider font-sans">
                {settings.storeNameAr || 'البوابة الملوكية للفخامة'}
              </span>
            </div>
          </div>

          {/* Search Bar - Advanced Design */}
          <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
            <input
              type="text"
              placeholder="البحث عن عطور، ساعات، مجوهرات ملوكية..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1A1A1A] text-white border-2 border-[#D4AF37]/20 focus:border-[#D4AF37] px-5 py-2.5 rounded-full outline-none text-sm placeholder-gray-500 font-sans transition-all duration-300 pr-12 focus:ring-1 focus:ring-[#D4AF37]"
              style={{ direction: 'rtl' }}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-400">
              <Search className="w-5 h-5 text-[#D4AF37]" />
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-4">
            {/* Quick Stats or admin trigger icon */}
            <button
              onClick={onOpenAdmin}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono transition-all duration-300 ${
                isAdminOpen
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                  : 'bg-[#1A1A1A] text-white border-[#D4AF37]/30 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>{isAdminOpen ? 'لوحة التحكم نشطة' : 'لوحة التحكم'}</span>
            </button>

            {/* Live WhatsApp Indicator */}
            <div className="hidden lg:flex items-center gap-2 text-xs bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 px-3 py-1.5 rounded-full font-mono">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping"></span>
              <span>دعم مباشر عبر الواتساب</span>
            </div>
          </div>
        </div>

        {/* Mobile Search bar */}
        <div className="md:hidden py-3 border-t border-[#D4AF37]/10 flex relative">
          <input
            type="text"
            placeholder="البحث في المتجر..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1A1A] text-white border border-[#D4AF37]/20 focus:border-[#D4AF37] px-4 py-2 rounded-full outline-none text-sm placeholder-gray-500 font-sans transition-all pr-10"
            style={{ direction: 'rtl' }}
          />
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-[#D4AF37]">
            <Search className="w-4 h-4" />
          </div>
        </div>

        {/* Category Departments Filter Panel */}
        {!isAdminOpen && (
          <div className="flex justify-center overflow-x-auto py-3 gap-2 scrollbar-none border-t border-[#D4AF37]/10">
            <div className="flex flex-nowrap gap-1.5 px-4 min-w-full md:min-w-0 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    onGoHome(); // return to home context to see changes
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-serif tracking-wide whitespace-nowrap transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-[#D4AF37] text-[#0D0D0D] font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                      : 'bg-[#1A1A1A] text-gray-300 hover:text-white hover:bg-[#262626] border border-white/5 hover:border-[#D4AF37]/40'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
