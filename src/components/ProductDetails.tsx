import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Star, ArrowRight, ShieldCheck, Truck, Sparkles, MessageSquare, Plus } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailsProps {
  product: Product;
  allProducts: Product[];
  reviews: Review[];
  onBack: () => void;
  onOrderNow: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
  onAddReview: (productId: string, name: string, rating: number, comment: string) => void;
  orderButtonText?: string;
}

export default function ProductDetails({
  product,
  allProducts,
  reviews,
  onBack,
  onOrderNow,
  onSelectProduct,
  onAddReview,
  orderButtonText
}: ProductDetailsProps) {
  const [activeImage, setActiveImage] = useState(product.mainImage);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');

  // Reset image view when product transitions
  useEffect(() => {
    setActiveImage(product.mainImage);
    setReviewMessage('');
  }, [product]);

  // Filter reviews matching current product
  const productReviews = reviews.filter((r) => r.productId === product.id);

  // Filter related items in the same category
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const handleReviewSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) {
      setReviewMessage('الرجاء إدخال الاسم وكتابة تعليقك قبل الإرسال.');
      return;
    }

    onAddReview(product.id, newReviewName, newReviewRating, newReviewComment);
    setNewReviewName('');
    setNewReviewComment('');
    setReviewMessage('نشكرك على مشاركة تقييمك! تم إضافته بنجاح أسفل مراجعات هذا المنتج.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" style={{ direction: 'rtl' }}>
      
      {/* Navigation breadcrumb */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-serif text-xs transition-all duration-300"
        >
          <ChevronLeft className="w-4 h-4 transform rotate-180" />
          <span>تصفح كافة المعروضات</span>
        </button>
        <span className="text-xs text-[#D4AF37] font-mono tracking-wider bg-[#1A1A1A] border border-[#D4AF37]/15 px-3 py-1 rounded-full uppercase">
          {product.category === 'watches' && 'ساعات فاخرة'}
          {product.category === 'perfumes' && 'عطور ملكية'}
          {product.category === 'bags' && 'حقائب إيطالية'}
          {product.category === 'jewelry' && 'مجوهرات راقية'}
          {product.category === 'accessories' && 'إكسسوارات النخبة'}
        </span>
      </div>

      {/* Main product representation grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-[#1A1A1A] p-6 md:p-10 rounded-2xl border border-[#D4AF37]/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        
        {/* Left Column: Image Exhibition Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-black border border-[#D4AF37]/15 rounded-xl overflow-hidden relative">
            {product.isNew && (
              <span className="absolute top-4 right-4 bg-[#D4AF37] text-black font-bold text-[10px] tracking-widest uppercase px-3 py-1 rounded-full z-10 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                إصدار جديد حصرًا
              </span>
            )}
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Exhibition selection row */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto py-1 scrollbar-thin">
              {product.images.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 bg-black flex-shrink-0 transition-all duration-300 ${
                    activeImage === imgUrl ? 'border-[#D4AF37] scale-95 shadow-[0_0_10px_rgba(212,175,55,0.4)]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Key details */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Standard English tag if present */}
            {product.nameEn && (
              <p className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-semibold leading-relaxed">
                {product.nameEn}
              </p>
            )}

            {/* Magnificent Name Title in Premium Gold */}
            <h1 className="text-2xl md:text-3.5xl font-serif font-black text-[#D4AF37] tracking-wide leading-tight">
              {product.name}
            </h1>

            {/* Ratings Summary */}
            <div className="flex items-center gap-4 py-1">
              <div className="flex items-center gap-1 bg-black px-3 py-1 rounded-lg border border-[#D4AF37]/20">
                <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                <span className="text-white text-sm font-bold font-mono">{product.rating}</span>
              </div>
              <span className="text-xs text-gray-400 font-mono">
                بناءً على {productReviews.length || product.reviewsCount} مراجعة حقيقية
              </span>
            </div>

            {/* Gold bordered Price Box */}
            <div className="bg-[#0D0D0D] p-5 rounded-xl border border-[#D4AF37]/15 flex items-baseline justify-between">
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-mono tracking-wider mb-1">السعر الملوكي الحالي</p>
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl md:text-3xl font-mono font-black text-white">{product.price} درهم</span>
                  {product.originalPrice && (
                    <span className="text-gray-500 line-through text-sm font-mono">{product.originalPrice} درهم</span>
                  )}
                </div>
              </div>

              {/* Tag detail */}
              <div className="bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-[10px] px-3 py-1.5 rounded-lg text-center">
                <span>توصيل مجاني 📦</span>
              </div>
            </div>

            {/* Professional Description */}
            <div className="space-y-2">
              <h3 className="text-xs text-gray-500 tracking-wider">وصف المنتج الاحترافي</h3>
              <p className="text-sm text-gray-300 leading-8 text-justify font-sans">
                {product.description}
              </p>
            </div>
          </div>

          {/* Luxury Quality Stamps */}
          <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#D4AF37]/10">
            <div className="flex items-center gap-3 bg-black/30 p-2.5 rounded-lg border border-white/5">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white">ضمان أصلي 100%</h4>
                <p className="text-[10px] text-gray-500">منتجات خاضعة لتدقيق الموثوقية</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-black/30 p-2.5 rounded-lg border border-white/5">
              <Truck className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white">شحن ملكي سريع</h4>
                <p className="text-[10px] text-gray-500">توصيل لباب بيتك مجاني تماماً</p>
              </div>
            </div>
          </div>

          {/* Absolute Order Button with Whatsapp Green Highlight and Shine */}
          <div className="pt-2">
            <button
              onClick={() => onOrderNow(product)}
              className="w-full relative h-14 rounded-xl bg-[#25D366] text-black font-extrabold text-base tracking-widest flex items-center justify-center gap-3 shadow-[0_4px_25px_rgba(37,211,102,0.4)] hover:shadow-[0_0_35px_rgba(37,211,102,0.73)] scale-100 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 cursor-pointer overflow-hidden group hover:brightness-110"
            >
              <span>{orderButtonText || 'اضغط هنا لطلب هذا المنتج الآن'}</span>
              <ArrowRight className="w-5 h-5 transform rotate-180 group-hover:-translate-x-1.5 transition-transform" />
              
              {/* Shining decorator */}
              <div className="absolute inset-0 w-12 bg-white/20 -translate-x-12 translate-y-0 transform skew-x-12 group-hover:translate-x-[600px] transition-transform duration-1000 ease-out"></div>
            </button>
            <p className="text-center text-[11px] text-gray-400 mt-2.5">
              🚚 التوصيل سريع إلى كل المدن المغربية والدفع عند استلام منتجك وفحصه
            </p>
          </div>
        </div>
      </div>

      {/* Customer Review Center */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Aspect: Display real ratings and add review form */}
        <div className="lg:col-span-1 bg-[#1A1A1A] p-6 rounded-2xl border border-[#D4AF37]/10 space-y-6">
          <div className="border-b border-[#D4AF37]/10 pb-4">
            <h3 className="font-serif font-bold text-lg text-[#D4AF37] flex items-center gap-2">
              <Star className="w-5 h-5 text-[#D4AF37]" />
              شاركنا تقييمك الفاخر
            </h3>
            <p className="text-xs text-gray-400 mt-1">نسعى دائمًا لسماع آرائكم الثمينة</p>
          </div>

          <form onSubmit={handleReviewSubmission} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">اسمك الكريم</label>
              <input
                type="text"
                value={newReviewName}
                onChange={(e) => setNewReviewName(e.target.value)}
                placeholder="مثال: يوسف الإدريسي"
                className="w-full bg-black border border-[#D4AF37]/20 focus:border-[#D4AF37] px-4 py-2 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">درجة التقييم (النجوم)</label>
              <div className="flex gap-2 bg-black/60 p-2 rounded-xl border border-white/5 justify-center">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    type="button"
                    key={num}
                    onClick={() => setNewReviewRating(num)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        num <= newReviewRating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">رسالة التقييم وملاحظاتك</label>
              <textarea
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                placeholder="اكتب تفاصيل تجربتك الفاخرة لمنتجنا..."
                rows={3}
                className="w-full bg-black border border-[#D4AF37]/20 focus:border-[#D4AF37] px-4 py-2 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all resize-none"
              ></textarea>
            </div>

            {reviewMessage && (
              <div className={`p-3 rounded-lg text-xs ${reviewMessage.includes('بنجاح') ? 'bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                {reviewMessage}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl border border-[#D4AF37] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#0D0D0D] font-bold text-xs tracking-wider transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إرسال التقييم الملكي</span>
            </button>
          </form>
        </div>

        {/* Right Aspect: Rendered reviews lists */}
        <div className="lg:col-span-2 bg-[#1A1A1A] p-6 rounded-2xl border border-[#D4AF37]/10 space-y-4">
          <div className="border-b border-[#D4AF37]/10 pb-4 flex justify-between items-center">
            <h3 className="font-serif font-bold text-lg text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
              أحدث مراجعات وتقييمات العملاء
            </h3>
            <span className="text-[11px] font-mono bg-black/60 px-3 py-1 rounded-full text-gray-400">
              {productReviews.length} من المراجعات الموثوقة
            </span>
          </div>

          <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
            {productReviews.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <p className="text-sm">لا توجد مراجعات مكتوبة بعد على هذا المنتج الفاخر.</p>
                <p className="text-xs text-gray-600 mt-1">كن مبادراً وسجل أول مراجعة لهذا الإصدار المتميز!</p>
              </div>
            ) : (
              productReviews.map((rev) => (
                <div key={rev.id} className="bg-black/40 p-4 rounded-xl border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] font-bold text-xs flex items-center justify-center">
                        {rev.customerName.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-white">{rev.customerName}</span>
                    </div>

                    <div className="flex items-center gap-1 bg-[#1A1A1A] px-2 py-0.5 rounded-md border border-white/5 text-[10px] font-mono">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < rev.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-6 text-right pr-9">
                    {rev.comment}
                  </p>
                  <div className="text-right text-[9px] text-gray-500 pr-9">
                    تاريخ النشر: {rev.date}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Related/similar products */}
      {relatedProducts.length > 0 && (
        <div className="mt-14 space-y-6">
          <div className="text-center">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[#D4AF37] tracking-wider inline-block relative py-1 border-b border-[#D4AF37]/35">
              توصيات فريدة: منتجات مشابهة قد تنال إعجابك
            </h2>
            <p className="text-xs text-gray-500 mt-2">مجموعة تحظى باهتمام مماثل من أصحاب الذوق الفني الرفيع</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relProd) => (
              <div
                key={relProd.id}
                onClick={() => onSelectProduct(relProd.id)}
                className="group bg-[#1A1A1A] border border-[#D4AF37]/10 hover:border-[#D4AF37] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 p-4 space-y-3"
              >
                <div className="aspect-square bg-black rounded-lg overflow-hidden relative">
                  <img src={relProd.mainImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase">{relProd.category}</span>
                  <h4 className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors truncate">
                    {relProd.name}
                  </h4>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-mono font-black text-white">{relProd.price} درهم</span>
                    <span className="text-[10px] text-gray-400 bg-black/40 px-2 py-0.5 rounded border border-white/5 flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 text-[#D4AF37] fill-[#D4AF37]" />
                      {relProd.rating}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
