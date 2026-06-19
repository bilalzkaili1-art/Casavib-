/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, Phone, MapPin, CheckCircle, Sliders, 
  ArrowRight, Sparkles, ChevronDown, Award, Clock, Heart, 
  ShieldCheck, HelpCircle, X, Check, Instagram, Send, Info
} from 'lucide-react';

// Domain structures
import { 
  INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BANNERS, INITIAL_REVIEWS 
} from './data';

// Component layout units
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import ProductCard from './components/ProductCard';
import ProductDetails from './components/ProductDetails';
import OrderModal from './components/OrderModal';
import AdminPanel from './components/AdminPanel';
import SpecialCountdown from './components/SpecialCountdown';

// Local storage logic
import { 
  getStoredProducts, saveStoredProducts,
  getStoredCategories, saveStoredCategories,
  getStoredBanners, saveStoredBanners,
  getStoredReviews, saveStoredReviews,
  getStoredOrders, saveStoredOrders,
  getStoredSettings, saveStoredSettings,
  DEFAULT_SETTINGS
} from './utils';
import { Product, Category, Banner, Review, Order, StoreSettings } from './types';
import { collection, doc, onSnapshot } from 'firebase/firestore';
import { 
  db, 
  seedDatabase, 
  syncProducts, 
  syncCategories, 
  syncBanners, 
  syncReviews, 
  syncOrders, 
  syncSettings 
} from './firebase';

export default function App() {
  // Database synchronization states
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);

  // Navigation and filter states
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  
  // Custom dialog toggles
  const [orderModalProduct, setOrderModalProduct] = useState<Product | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // Initialize store database and listen to real-time changes
  useEffect(() => {
    // Seed database if it's completely empty (creates default values on first load)
    seedDatabase(INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BANNERS, INITIAL_REVIEWS, DEFAULT_SETTINGS);

    // Live Snapshot Listeners to update the UI instantly across all clients
    const unsubProducts = onSnapshot(collection(db, 'products'), (snapshot) => {
      const list: Product[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as Product);
      });
      setProducts(list);
    });

    const unsubCategories = onSnapshot(collection(db, 'categories'), (snapshot) => {
      const list: Category[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as Category);
      });
      setCategories(list);
    });

    const unsubBanners = onSnapshot(collection(db, 'banners'), (snapshot) => {
      const list: Banner[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as Banner);
      });
      setBanners(list);
    });

    const unsubReviews = onSnapshot(collection(db, 'reviews'), (snapshot) => {
      const list: Review[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as Review);
      });
      setReviews(list);
    });

    const unsubOrders = onSnapshot(collection(db, 'orders'), (snapshot) => {
      const list: Order[] = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data() as Order);
      });
      const sorted = [...list].sort((a,b) => b.id.localeCompare(a.id));
      setOrders(sorted);
    });

    const unsubSettings = onSnapshot(doc(db, 'settings', 'store_settings'), (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data() as StoreSettings);
      }
    });

    return () => {
      unsubProducts();
      unsubCategories();
      unsubBanners();
      unsubReviews();
      unsubOrders();
      unsubSettings();
    };
  }, []);

  // Sync settings styles dynamically
  useEffect(() => {
    let styleTag = document.getElementById('dynamic-theme') as HTMLStyleElement;
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'dynamic-theme';
      document.head.appendChild(styleTag);
    }
    
    // Resolve button radius equivalent
    const shape = settings.buttonShape || 'rounded-xl';
    let radiusValue = '12px';
    if (shape === 'rounded-none') radiusValue = '0px';
    else if (shape === 'rounded') radiusValue = '4px';
    else if (shape === 'rounded-lg') radiusValue = '8px';
    else if (shape === 'rounded-xl') radiusValue = '16px';
    else if (shape === 'rounded-full') radiusValue = '9999px';

    styleTag.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Amiri:ital,wght@0,400;0,700;1,400;1,700&family=Cairo:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&family=Tajawal:wght@300;400;500;700;850;900&display=swap');

      :root {
        --primary-color: ${settings.primaryColor || '#D4AF37'};
        --secondary-bg: ${settings.secondaryBg || '#1A1A1A'};
        --main-bg: ${settings.mainBg || '#0D0D0D'};
        --whatsapp-color: ${settings.whatsappColor || '#25D366'};
        --text-color: ${settings.textColor || '#FFFFFF'};
        --button-radius: ${radiusValue};
        --font-family-custom: '${settings.fontFamily || 'Cairo'}', 'Inter', sans-serif;
      }
      * {
        font-family: var(--font-family-custom) !important;
      }
      body {
        background-color: var(--main-bg) !important;
        color: var(--text-color) !important;
        font-family: var(--font-family-custom) !important;
      }
      .bg-main, .bg-\\[\\#0D0D0D\\], [class*="bg-[#0D0D0D]"] {
        background-color: var(--main-bg) !important;
      }
      .bg-secondary, .bg-\\[\\#1A1A1A\\], [class*="bg-[#1A1A1A]"] {
        background-color: var(--secondary-bg) !important;
      }
      .text-primary, .text-\\[\\#D4AF37\\], [class*="text-[#D4AF37]"] {
        color: var(--primary-color) !important;
      }
      .bg-primary, .bg-\\[\\#D4AF37\\], [class*="bg-[#D4AF37]"] {
        background-color: var(--primary-color) !important;
      }
      .border-primary, .border-\\[\\#D4AF37\\], [class*="border-[#D4AF37]"] {
        border-color: var(--primary-color) !important;
      }
      .selection\\:bg-\\[\\#D4AF37\\]::selection {
        background-color: var(--primary-color) !important;
      }

      /* Shape overrides */
      button, 
      a.cta-btn,
      .cta-button,
      .rounded-xl, 
      .rounded-lg, 
      .rounded-2xl, 
      .rounded-3xl,
      [class*="rounded-xl"],
      [class*="rounded-lg"] {
        border-radius: var(--button-radius) !important;
      }
    `;
  }, [settings]);

  // Update handlers (write to both LocalStorage and Firebase database)
  const handleProductsUpdate = (updatedProducts: Product[]) => {
    saveStoredProducts(updatedProducts);
    syncProducts(updatedProducts);
  };

  const handleCategoriesUpdate = (updatedCategories: Category[]) => {
    saveStoredCategories(updatedCategories);
    syncCategories(updatedCategories);
  };

  const handleBannersUpdate = (updatedBanners: Banner[]) => {
    saveStoredBanners(updatedBanners);
    syncBanners(updatedBanners);
  };

  const handleReviewsUpdate = (updatedReviews: Review[]) => {
    saveStoredReviews(updatedReviews);
    syncReviews(updatedReviews);
  };

  const handleOrdersUpdate = (updatedOrders: Order[]) => {
    saveStoredOrders(updatedOrders);
    syncOrders(updatedOrders);
  };

  const handleSettingsUpdate = (updatedSettings: StoreSettings) => {
    saveStoredSettings(updatedSettings);
    syncSettings(updatedSettings);
  };

  // Add a user review
  const handleAddNewReview = (productId: string, name: string, rating: number, comment: string) => {
    const newRev: Review = {
      id: 'rev_' + Date.now(),
      productId,
      customerName: name,
      rating,
      comment,
      date: new Date().toLocaleDateString('ar-MA', { day: 'numeric', month: 'long', year: 'numeric' })
    };
    const updated = [newRev, ...reviews];
    saveStoredReviews(updated);
    syncReviews(updated);
  };

  // Reset to defaults (synchronize with original default arrays in Firestore)
  const handleResetToDefaults = () => {
    localStorage.removeItem('luxe_products');
    localStorage.removeItem('luxe_categories');
    localStorage.removeItem('luxe_banners');
    localStorage.removeItem('luxe_reviews');
    localStorage.removeItem('luxe_orders');
    localStorage.removeItem('luxe_settings');
    
    syncProducts(INITIAL_PRODUCTS);
    syncCategories(INITIAL_CATEGORIES);
    syncBanners(INITIAL_BANNERS);
    syncReviews(INITIAL_REVIEWS);
    syncOrders([]);
    syncSettings(DEFAULT_SETTINGS);
    
    setActiveCategory('all');
    setSelectedProductId(null);
    setIsAdminOpen(false);
    
    setSuccessNotice('تمت إعادة ضبط معالم المتجر بالكامل للاستعراضات الافتراضية بنجاح!');
    setTimeout(() => setSuccessNotice(null), 4000);
  };

  // Filter products based on search or category
  const filteredProducts = products.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.nameEn && item.nameEn.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Hot lists segmentation
  const bestSellers = filteredProducts.filter((p) => p.featured);
  const newArrivals = filteredProducts.filter((p) => p.isNew && !p.featured);
  const remainingProducts = filteredProducts.filter((p) => !p.featured && !p.isNew);

  const activeProduct = products.find((p) => p.id === selectedProductId);

  const triggerOrderForm = (prod: Product) => {
    setOrderModalProduct(prod);
  };

  const handleOrderSubmittedSuccess = () => {
    setSuccessNotice('تهانينا الكريمة! تم توجيهك إلى واتساب لإتمام إجراءات الشحن مجاناً.');
    setOrders(getStoredOrders()); // reload order list inside admin dashboard immediately
    setTimeout(() => {
      setSuccessNotice(null);
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white selection:bg-[#D4AF37] selection:text-black flex flex-col font-sans relative overflow-x-hidden">
      
      {/* Absolute Decorative Golden Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-[1200px] right-1/4 w-[500px] h-[500px] rounded-full bg-[#D4AF37]/3 blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-40 left-10 w-[350px] h-[350px] rounded-full bg-[#D4AF37]/4 blur-[100px] pointer-events-none z-0"></div>

      {/* Top micro announcement row */}
      <div className="bg-[#1A1A1A] text-center py-2.5 px-4 border-b border-[#D4AF37]/15 text-[10px] md:text-xs z-50 flex items-center justify-center gap-2 relative">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
        <span className="font-serif tracking-wider font-semibold">
          {settings.announcementText || "بمناسبة موسم الصيف الفاخر: توصيل مجاني سريع لكافة المدن والدفع عند معاينة الطلب بالمنزل!"}
        </span>
        <span className="hidden sm:inline-block bg-[#D4AF37] text-black font-extrabold text-[9px] px-2 py-0.5 rounded-full">
          عرض لفترة محدودة
        </span>
      </div>

      {/* Header bar */}
      <Header
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenAdmin={() => setIsAdminOpen(!isAdminOpen)}
        isAdminOpen={isAdminOpen}
        onGoHome={() => {
          setSelectedProductId(null);
          setIsAdminOpen(false);
        }}
        settings={settings}
      />

      {/* Floating Success Notice Banner */}
      <AnimatePresence>
        {successNotice && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md bg-[#1A1A1A] border-2 border-[#25D366] text-[#25D366] px-6 py-4 rounded-xl shadow-[0_10px_30px_rgba(37,211,102,0.25)] flex items-start gap-3"
            style={{ direction: 'rtl' }}
          >
            <CheckCircle className="w-6 h-6 text-[#25D366] flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h5 className="font-bold text-sm text-white">إجراء ناجح وملكي</h5>
              <p className="text-xs text-gray-300 mt-1">{successNotice}</p>
            </div>
            <button 
              onClick={() => setSuccessNotice(null)}
              className="p-1 rounded-full hover:bg-white/5 text-gray-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          
          {/* VIEW CASE 1: ADMIN CONTROL PANEL PANEL */}
          {isAdminOpen ? (
            <motion.div
              key="admin"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <AdminPanel
                products={products}
                categories={categories}
                banners={banners}
                reviews={reviews}
                orders={orders}
                onSaveProducts={handleProductsUpdate}
                onSaveCategories={handleCategoriesUpdate}
                onSaveBanners={handleBannersUpdate}
                onSaveReviews={handleReviewsUpdate}
                onSaveOrders={handleOrdersUpdate}
                onResetToDefaults={handleResetToDefaults}
                settings={settings}
                onSaveSettings={handleSettingsUpdate}
              />
            </motion.div>
          ) 
          
          // VIEW CASE 2: SINGLE PRODUCT EXTREME DETAIL SHEET
          : selectedProductId && activeProduct ? (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetails
                product={activeProduct}
                allProducts={products}
                reviews={reviews}
                onBack={() => setSelectedProductId(null)}
                onOrderNow={triggerOrderForm}
                onSelectProduct={(id) => setSelectedProductId(id)}
                onAddReview={handleAddNewReview}
                orderButtonText={settings.orderButtonText}
              />
            </motion.div>
          ) 
          
          // VIEW CASE 3: STANDARD HOME SHIELDS
          : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-12 pb-16"
            >
              {/* Slideshow banner */}
              <HeroBanner banners={banners} />

              {/* Special Dynamic Countdown */}
              <SpecialCountdown settings={settings} />

              {/* Unique Trust Badge Grid */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#1A1A1A]/80 p-6 rounded-2xl border border-[#D4AF37]/10 text-center">
                  <div className="space-y-1.5 flex flex-col items-center p-2">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-1">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-xs md:text-sm font-bold font-serif text-[#D4AF37]">أصالة مضمونة</span>
                    <p className="text-[10px] text-gray-400">جميع معروضاتنا أصلية وتخضع للفحص الدقيق</p>
                  </div>

                  <div className="space-y-1.5 flex flex-col items-center p-2 border-r border-white/5">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-1">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="text-xs md:text-sm font-bold font-serif text-[#D4AF37]">مساعدة على مدار الساعة</span>
                    <p className="text-[10px] text-gray-400">فريقنا متأهب عبر الواتساب للرد الفوري</p>
                  </div>

                  <div className="space-y-1.5 flex flex-col items-center p-2 border-r border-white/5">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-1">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-xs md:text-sm font-bold font-serif text-[#D4AF37]">سرعة ودقة بالشحن</span>
                    <p className="text-[10px] text-gray-400">تجهيز آمن وتوصيل مجاني لباب منزلك</p>
                  </div>

                  <div className="space-y-1.5 flex flex-col items-center p-2 border-r border-white/5">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-1">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="text-xs md:text-sm font-bold font-serif text-[#D4AF37]">الدفع بعد الفحص</span>
                    <p className="text-[10px] text-gray-400">لا تدفع شيئاً حتى تستلم وتتأكد من طلبك بنفسك</p>
                  </div>
                </div>
              </div>

              {/* Collections Grid Container */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
                
                {filteredProducts.length === 0 ? (
                  <div className="text-center py-20 bg-[#1A1A1A] rounded-2xl border border-white/5" style={{ direction: 'rtl' }}>
                    <h3 className="text-lg font-bold text-gray-400 font-serif">لم يُعثر على أي تحف فاخرة تطابق بحثك</h3>
                    <p className="text-xs text-gray-600 mt-2">يرجى تجربة كلمات بحث أخرى أو اختيار تصنيف مختلف من القائمة العلوية.</p>
                  </div>
                ) : (
                  <>
                    {/* SECTION 1: BEST SELLERS (المنتجات الأكثر مبيعًا) */}
                    {bestSellers.length > 0 && (
                      <div className="space-y-6">
                        <div className="flex flex-col md:flex-row items-center justify-between border-b border-[#D4AF37]/20 pb-4 gap-2" style={{ direction: 'rtl' }}>
                          <div className="text-center md:text-right">
                            <h2 className="text-xl md:text-2.5xl font-serif font-black text-[#D4AF37] flex items-center gap-2 justify-center md:justify-start">
                              <span>القطع الأكثر مبيعًا</span>
                              <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
                            </h2>
                            <p className="text-xs text-gray-400 mt-1">المعروضات الكلاسيكية الاستثنائية الأكثر طلباً من قبل النخبة</p>
                          </div>
                          
                          <span className="text-xs text-gray-500 font-mono">تحديث مستمر للتوفر ⚡</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                          {bestSellers.map((item) => (
                            <ProductCard
                              key={item.id}
                              product={item}
                              onSelect={(id) => setSelectedProductId(id)}
                              onOrderNow={triggerOrderForm}
                              orderButtonText={settings.orderButtonText}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* SECTION 2: NEW ARRIVALS (المنتجات الجديدة) */}
                    {newArrivals.length > 0 && (
                      <div className="space-y-6 pt-6">
                        <div className="flex flex-col md:flex-row items-center justify-between border-b border-[#D4AF37]/20 pb-4 gap-2" style={{ direction: 'rtl' }}>
                          <div className="text-center md:text-right">
                            <h2 className="text-xl md:text-2.5xl font-serif font-black text-white flex items-center gap-2 justify-center md:justify-start">
                              <span>إصدارات جديدة وحصرية</span>
                              <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping"></div>
                            </h2>
                            <p className="text-xs text-gray-400 mt-1">آخر ما أبدعته صالات التصنيع وبيوت الأناقة العالمية</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                          {newArrivals.map((item) => (
                            <ProductCard
                              key={item.id}
                              product={item}
                              onSelect={(id) => setSelectedProductId(id)}
                              onOrderNow={triggerOrderForm}
                              orderButtonText={settings.orderButtonText}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* SECTION 3: OTHER PRODUCTS (معروضات راقية متبقية) */}
                    {remainingProducts.length > 0 && (
                      <div className="space-y-6 pt-6">
                        <div className="flex flex-col md:flex-row items-center justify-between border-b-2 border-white/5 pb-4 gap-2" style={{ direction: 'rtl' }}>
                          <div className="text-center md:text-right">
                            <h2 className="text-xl md:text-2.5xl font-serif font-black text-gray-300">
                              مجموعات النخبة التقليدية
                            </h2>
                            <p className="text-xs text-gray-400 mt-1">تشكيلة واسعة تناسب الشغف الكلاسيكي الدائم بالتميز</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                          {remainingProducts.map((item) => (
                            <ProductCard
                              key={item.id}
                              product={item}
                              onSelect={(id) => setSelectedProductId(id)}
                              onOrderNow={triggerOrderForm}
                              orderButtonText={settings.orderButtonText}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Extreme Luxury Footer */}
      <footer className="bg-[#050505] border-t border-[#D4AF37]/20 pt-16 pb-8 text-sm text-gray-400 relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 text-right mb-12" style={{ direction: 'rtl' }}>
          
          {/* Col 1: Store Intro */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#D4AF37] rounded-full flex items-center justify-center bg-black">
                <span className="text-[#D4AF37] font-serif text-lg font-bold">{settings.logoText || 'L'}</span>
              </div>
              <span className="text-lg font-serif font-extrabold text-[#D4AF37] tracking-wider">
                {settings.storeName || "LUXE D'OR"}
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-7 font-sans">
              {settings.footerDescription || "البوابة الشرقية الأكثر تميزاً لتسوق الساعات، العطور وحقائب الجلد الإيطالي الفاخرة. نسعى لاختيار أدق التفاصيل لنمنحك حضوراً مفعماً بالجاذبية والهيبة."}
            </p>
            <div className="flex justify-start gap-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={`https://wa.me/${settings.whatsappNumber || '212684372242'}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
                <Phone className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Categories Shortcuts */}
          <div className="space-y-3.5">
            <h4 className="text-sm font-bold text-white font-serif border-r-2 border-[#D4AF37] pr-2">تصفح الأقسام</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => { setActiveCategory('watches'); setSelectedProductId(null); }} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  ساعات رويال الفاخرة
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveCategory('perfumes'); setSelectedProductId(null); }} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  عطور ملكية مركزة
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveCategory('bags'); setSelectedProductId(null); }} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  حقائب جلود سافيانو
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveCategory('jewelry'); setSelectedProductId(null); }} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  مجوهرات وصياغة ذهبية
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Safe Shop Guarantee */}
          <div className="space-y-3.5">
            <h4 className="text-sm font-bold text-white font-serif border-r-2 border-[#D4AF37] pr-2">سياسات النخبة المضمونة</h4>
            <ul className="space-y-2 text-xs leading-6">
              <li>🔍 يحق للعميل فحص المنتج قبل إتمام الدفع للمندوب.</li>
              <li>🔄 ضمان مجاني للاستبدال أو الإرجاع الفوري خلال 7 أيام.</li>
              <li>🔐 حماية وتشفير تام لكافة بيانات تواصل عملائنا الكرام.</li>
              <li>☎️ استشارات وخدمة ما بعد البيع مجاناً عبر واتساب.</li>
            </ul>
          </div>

          {/* Col 4: Contact/WhatsApp */}
          <div className="space-y-3.5">
            <h4 className="text-sm font-bold text-white font-serif border-r-2 border-[#D4AF37] pr-2">التواصل والاستفسار المباشر</h4>
            <p className="text-xs text-gray-400 leading-6 font-sans">
              {settings.contactPrompt || "يسعد مستشارنا الإجابة عن أي تساؤل خاص بالمنتجات أو الشحن هاتفياً أو عبر الواتساب على الرقم المباشر:"}
            </p>
            <a 
              href={`https://wa.me/${settings.whatsappNumber || '212684372242'}`} 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 rounded-xl hover:bg-[#25D366]/20 transition-all font-mono hover:scale-105"
            >
              <Phone className="w-4 h-4 text-[#25D366]" />
              <span>+{settings.whatsappNumber || '212684372242'}</span>
            </a>
          </div>
        </div>

        {/* Bottom copyright details bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 pt-8 text-center text-xs space-y-2">
          <p>© {new Date().getFullYear()} {settings.storeName || "Luxe d'Or"}. كافة الحقوق الملكية محفوظة ومحمية بموجب اللوائح المغربية.</p>
          <div className="flex justify-center gap-4 text-gray-600 font-mono text-[10px]">
            <span>بوابة الشحن: المغرب</span>
            <span>•</span>
            <span>تصميم: بوابات Zara Premium</span>
            <span>•</span>
            <span>إصدار التطبيق: 1.2.0</span>
          </div>
        </div>
      </footer>

      {/* Floating Order Dialog Modaler */}
      {orderModalProduct && (
        <OrderModal
          product={orderModalProduct}
          isOpen={!!orderModalProduct}
          onClose={() => setOrderModalProduct(null)}
          onSuccess={handleOrderSubmittedSuccess}
          settings={settings}
        />
      )}
    </div>
  );
}
