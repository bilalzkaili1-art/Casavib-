import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Phone, MapPin, User, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { Product, Order, StoreSettings } from '../types';
import { getStoredOrders, saveStoredOrders } from '../utils';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

interface OrderModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  settings: StoreSettings;
}

export default function OrderModal({ product, isOpen, onClose, onSuccess, settings }: OrderModalProps) {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!fullname.trim()) tempErrors.fullname = 'الرجاء إدخال الاسم الكامل لضمان دقة الشحن.';
    if (!phone.trim()) tempErrors.phone = 'الرجاء إدخال رقم هاتف صالح للتواصل.';
    else if (!/^(05|06|07|08)\d{8}$/.test(phone.trim()) && !/^\+?\d{9,15}$/.test(phone.trim())) {
      tempErrors.phone = 'الرجاء إدخال رقم هاتف صحيح.';
    }
    if (!city.trim()) tempErrors.city = 'الرجاء تحديد المدينة لتنظيم التوصيل.';
    if (!address.trim()) tempErrors.address = 'الرجاء إدخال العنوان السكني بالتفصيل.';
    if (quantity < 1) tempErrors.quantity = 'الكمية يجب أن تكون 1 على الأقل.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const total = product.price * quantity;

    // Create order structure
    const newOrder: Order = {
      id: 'ord_' + Date.now(),
      productId: product.id,
      productName: product.name,
      productPrice: product.price,
      customerName: fullname,
      phone: phone,
      city: city,
      address: address,
      quantity: quantity,
      notes: notes,
      totalPrice: total,
      date: new Date().toLocaleDateString('ar-MA', { day: 'numeric', month: 'long', year: 'numeric' }),
      status: 'pending'
    };

    // Save order in orders archive so admin can visualize it
    const currentOrders = getStoredOrders();
    saveStoredOrders([newOrder, ...currentOrders]);
    
    // Save to Firebase Firestore
    setDoc(doc(db, 'orders', newOrder.id), newOrder).catch(err => {
      console.error('Error saving order to Firestore:', err);
    });

    // Build the beautiful Arabic message for WhatsApp
    const storeDisplayName = settings.storeNameAr || settings.storeName;
    const message = `السلام عليكم ورحمة الله وبركاته،
أود تقديم طلب جديد لمنتج فاخر من متجر ${storeDisplayName} الخاص بكم:

🌟 تفاصيل المنتج المطلوبة:
------------------------------
• المنتج: ${product.name}
• السعر الفردي: ${product.price} درهم
• الكمية المطلوبة: ${quantity}
• المجموع الكلي للطلب: ${total} درهم

👤 معلومات الشحن للزبون:
------------------------------
• الاسم الكامل: ${fullname}
• رقم الهاتف: ${phone}
• المدينة والمحافظة: ${city}
• العنوان التفصيلي: ${address}

📝 ملاحظات إضافية:
${notes ? notes : 'لا يوجد ملاحظات إضافية'}

شكراً لكم وأتطلع لتأكيد طلبي وتحديد موعد التوصيل في أقرب وقت.`;

    // Encode message properly
    const encodedMessage = encodeURIComponent(message);
    
    // Direct WhatsApp link
    const targetWhatsAppUrl = `https://wa.me/${settings.whatsappNumber.replace(/[\s+]/g, '')}?text=${encodedMessage}`;

    // Small delay to let user see success effect
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
      window.open(targetWhatsAppUrl, '_blank');
      onClose();
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        
        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-[#1A1A1A] border border-[#D4AF37]/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-[0_20px_50px_rgba(212,175,55,0.15)] text-white"
          style={{ direction: 'rtl' }}
        >
          {/* Header Bar */}
          <div className="bg-[#0D0D0D]/90 px-6 py-4 border-b border-[#D4AF37]/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base md:text-lg text-[#D4AF37]">تأكيد طلبك الفاخر</h3>
                <p className="text-[10px] text-gray-400">يرجى ملء النموذج لإتمام الشراء عبر الواتساب مباشرة</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/5 text-gray-400 hover:text-[#D4AF37] transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Product Quick Brief */}
            <div className="flex items-center gap-4 bg-black/40 p-3 rounded-xl border border-white/5">
              <img
                src={product.mainImage}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg border border-[#D4AF37]/20"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-serif font-semibold text-[#D4AF37] truncate">{product.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-white font-mono text-sm font-bold">{product.price} درهم</span>
                  {product.originalPrice && (
                    <span className="text-gray-500 line-through text-xs font-mono">{product.originalPrice} درهم</span>
                  )}
                </div>
              </div>
            </div>

            {/* Input - Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                الاسم الكامل للزبون <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                placeholder="مثال: محمد بن عيسى"
                className={`w-full bg-[#0D0D0D] border ${
                  errors.fullname ? 'border-red-500' : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
                } px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 outline-none transition-all`}
              />
              {errors.fullname && <p className="text-[11px] text-red-500 mt-1">{errors.fullname}</p>}
            </div>

            {/* Input - Phone */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                رقم الهاتف (الواتساب) <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="مثال: 0684372242"
                className={`w-full bg-[#0D0D0D] border ${
                  errors.phone ? 'border-red-500' : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
                } px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 outline-none transition-all font-mono`}
              />
              {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
            </div>

            {/* Grid for City and Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Input - City */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  المدينة <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="مثال: الدار البيضاء، مراكش..."
                  className={`w-full bg-[#0D0D0D] border ${
                    errors.city ? 'border-red-500' : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
                  } px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 outline-none transition-all`}
                />
                {errors.city && <p className="text-[11px] text-red-500 mt-1">{errors.city}</p>}
              </div>

              {/* Input - Quantity */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  الكمية المطلوبة
                </label>
                <div className="flex items-center bg-[#0D0D0D] border border-[#D4AF37]/20 rounded-xl px-2 py-1 justify-between h-[42px]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white text-lg font-bold transition-all"
                  >
                    -
                  </button>
                  <span className="text-white font-mono text-base font-bold px-4">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white text-lg font-bold transition-all"
                  >
                    +
                  </button>
                </div>
                {errors.quantity && <p className="text-[11px] text-red-500 mt-1">{errors.quantity}</p>}
              </div>
            </div>

            {/* Input - Address */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                العنوان الكامل (الحي، الشارع، الشقة) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="مثال: زنقة 4، حي الرياض، عمارة 12، شقة 3"
                className={`w-full bg-[#0D0D0D] border ${
                  errors.address ? 'border-red-500' : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
                } px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 outline-none transition-all`}
              />
              {errors.address && <p className="text-[11px] text-red-500 mt-1">{errors.address}</p>}
            </div>

            {/* Input - Notes */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
                ملاحظات إضافية أو تعديلات تطلبها (اختياري)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أرقام تواصل بديلة، ساعات التوصيل المفضلة، تفاصيل أخرى..."
                rows={2}
                className="w-full bg-[#0D0D0D] border border-[#D4AF37]/10 focus:border-[#D4AF37] px-4 py-2 rounded-xl text-sm text-white placeholder-gray-500 outline-none transition-all resize-none"
              ></textarea>
            </div>

            {/* Order total calculation */}
            <div className="bg-[#D4AF37]/5 px-4 py-3 rounded-xl border border-[#D4AF37]/20 flex justify-between items-center">
              <span className="text-xs text-gray-300">المجموع الكلي الفاخر للشراء:</span>
              <span className="text-[#D4AF37] text-lg font-serif font-bold tracking-wider">{product.price * quantity} درهم</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full relative h-12 rounded-xl bg-[#25D366] text-black font-extrabold text-sm md:text-base tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_15px_rgba(37,211,102,0.3)] hover:shadow-[0_0_25px_rgba(37,211,102,0.6)] active:scale-[0.98] transition-all duration-300 overflow-hidden group hover:brightness-110"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>إتمام الطلب الآن عبر واتساب</span>
                  <ArrowRight className="w-5 h-5 transform rotate-180 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
              {/* Shining reflex decoration */}
              <div className="absolute inset-0 w-12 bg-white/25 -translate-x-12 translate-y-0 transform skew-x-12 group-hover:translate-x-[450px] transition-transform duration-1000 ease-out"></div>
            </button>

            {/* Slogan details */}
            <p className="text-center text-[10px] text-gray-500 mt-2">
              بمجرد الضغط على إتمام الطلب، سيتم إرسال نسخة من طلبك وسيقوم النظام بتوجيهك للواتساب مباشرة لترتيب الدفع عند الاستلام والتوصيل مجاناً.
            </p>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
