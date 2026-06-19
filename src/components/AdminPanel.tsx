import React, { useState } from 'react';
import { 
  Plus, Edit, Trash, Check, X, Camera, RefreshCw, 
  Tag, Image as ImageIcon, MessageSquare, ShoppingCart, SlidersHorizontal, Archive, RotateCcw, Star, Settings
} from 'lucide-react';
import { Product, Category, Banner, Review, Order, StoreSettings } from '../types';
import { THEME_PRESETS } from '../utils';

interface AdminPanelProps {
  products: Product[];
  categories: Category[];
  banners: Banner[];
  reviews: Review[];
  orders: Order[];
  onSaveProducts: (p: Product[]) => void;
  onSaveCategories: (c: Category[]) => void;
  onSaveBanners: (b: Banner[]) => void;
  onSaveReviews: (r: Review[]) => void;
  onSaveOrders: (o: Order[]) => void;
  onResetToDefaults: () => void;
  settings: StoreSettings;
  onSaveSettings: (s: StoreSettings) => void;
}

type AdminTab = 'products' | 'categories' | 'banners' | 'reviews' | 'orders' | 'settings';

export default function AdminPanel({
  products,
  categories,
  banners,
  reviews,
  orders,
  onSaveProducts,
  onSaveCategories,
  onSaveBanners,
  onSaveReviews,
  onSaveOrders,
  onResetToDefaults,
  settings,
  onSaveSettings
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [settingsForm, setSettingsForm] = useState<StoreSettings>({ ...settings });


  // Products manager state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [prodForm, setProdForm] = useState({
    name: '',
    nameEn: '',
    category: 'watches',
    price: 150,
    originalPrice: 250,
    mainImage: '',
    images: [] as string[],
    description: '',
    rating: 4.8,
    reviewsCount: 1,
    featured: true,
    isNew: true,
    inStock: true
  });

  const [imageInput, setImageInput] = useState('');

  // Categories manager state
  const [newCatName, setNewCatName] = useState('');
  const [newCatId, setNewCatId] = useState('');

  // Banners manager state
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [isAddingBanner, setIsAddingBanner] = useState(false);
  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    image: '',
    ctaText: 'اشترِ الآن'
  });

  // Handler: Save or Add product
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.name.trim() || !prodForm.mainImage.trim()) {
      alert('الرجاء إدخال اسم المنتج والصورة الرئيسية على الأقل.');
      return;
    }

    if (editingProduct) {
      const updated = products.map((p) => 
        p.id === editingProduct.id
          ? { ...editingProduct, ...prodForm, price: Number(prodForm.price), originalPrice: prodForm.originalPrice ? Number(prodForm.originalPrice) : undefined }
          : p
      );
      onSaveProducts(updated);
      setEditingProduct(null);
    } else {
      const newProd: Product = {
        id: 'p_' + Date.now(),
        name: prodForm.name,
        nameEn: prodForm.nameEn || undefined,
        category: prodForm.category,
        price: Number(prodForm.price),
        originalPrice: prodForm.originalPrice ? Number(prodForm.originalPrice) : undefined,
        mainImage: prodForm.mainImage,
        images: prodForm.images.length > 0 ? prodForm.images : [prodForm.mainImage],
        description: prodForm.description || 'وصف فاخر للمنتج الجديد الأنيق.',
        rating: Number(prodForm.rating) || 5.0,
        reviewsCount: Number(prodForm.reviewsCount) || 1,
        featured: prodForm.featured,
        isNew: prodForm.isNew,
        inStock: prodForm.inStock
      };
      onSaveProducts([newProd, ...products]);
      setIsAddingProduct(false);
    }

    // Reset Form
    resetProductForm();
  };

  const resetProductForm = () => {
    setProdForm({
      name: '',
      nameEn: '',
      category: 'watches',
      price: 150,
      originalPrice: 250,
      mainImage: '',
      images: [],
      description: '',
      rating: 4.8,
      reviewsCount: 1,
      featured: true,
      isNew: true,
      inStock: true
    });
    setImageInput('');
  };

  const startEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setIsAddingProduct(false);
    setProdForm({
      name: prod.name,
      nameEn: prod.nameEn || '',
      category: prod.category,
      price: prod.price,
      originalPrice: prod.originalPrice || 0,
      mainImage: prod.mainImage,
      images: prod.images || [],
      description: prod.description,
      rating: prod.rating,
      reviewsCount: prod.reviewsCount,
      featured: !!prod.featured,
      isNew: !!prod.isNew,
      inStock: prod.inStock
    });
  };

  const deleteProduct = (id: string) => {
    if (confirm('هل أنت متأكد من رغبتك في حذف هذا المنتج الفاخر؟')) {
      onSaveProducts(products.filter((p) => p.id !== id));
    }
  };

  // Handler: Category edits
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim() || !newCatId.trim()) return;

    if (categories.some((c) => c.id === newCatId)) {
      alert('معرف القسم هذا مستخدم بالفعل.');
      return;
    }

    const newCat: Category = {
      id: newCatId.trim().toLowerCase(),
      name: newCatName.trim()
    };
    onSaveCategories([...categories, newCat]);
    setNewCatName('');
    setNewCatId('');
  };

  const deleteCategory = (id: string) => {
    if (id === 'all') {
      alert('لا يمكن حذف قسم "الكل" الرئيسي.');
      return;
    }
    if (confirm('حذف هذا القسم قد يؤثر على طريقة تصفية المنتجات المرتبطة به. هل تريد الاستمرار؟')) {
      onSaveCategories(categories.filter((c) => c.id !== id));
    }
  };

  // Handler: Banners edit
  const handleBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerForm.title.trim() || !bannerForm.image.trim()) {
      alert('الرجاء كتابة العنوان ووضع رابط الصورة للبانر.');
      return;
    }

    if (editingBanner) {
      const updated = banners.map((b) => 
        b.id === editingBanner.id
          ? { ...editingBanner, ...bannerForm }
          : b
      );
      onSaveBanners(updated);
      setEditingBanner(null);
    } else {
      const newBanner: Banner = {
        id: 'ban_' + Date.now(),
        ...bannerForm
      };
      onSaveBanners([...banners, newBanner]);
      setIsAddingBanner(false);
    }

    setBannerForm({ title: '', subtitle: '', image: '', ctaText: 'اشترِ الآن' });
  };

  const deleteBanner = (id: string) => {
    if (banners.length <= 1) {
      alert('يجب الإبقاء على بانر نشط واحد على الأقل للمتجر.');
      return;
    }
    if (confirm('هل أنت متأكد من رغبتك في حذف هذا البانر؟')) {
      onSaveBanners(banners.filter((b) => b.id !== id));
    }
  };

  // Handler: Review actions
  const deleteReview = (id: string) => {
    if (confirm('هل ترغب في حذف هذا التقييم؟')) {
      onSaveReviews(reviews.filter((r) => r.id !== id));
    }
  };

  // Handler: Order actions
  const updateOrderStatus = (id: string, state: 'pending' | 'completed' | 'canceled') => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status: state } : o));
    onSaveOrders(updated);
  };

  const deleteOrder = (id: string) => {
    if (confirm('هل ترغب في مسح سجل هذا الطلب؟')) {
      onSaveOrders(orders.filter((o) => o.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" style={{ direction: 'rtl' }}>
      
      {/* Dashboard Headline wrapper */}
      <div className="bg-[#1A1A1A] p-6 rounded-2xl border border-[#D4AF37]/25 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2.5xl font-serif font-extrabold text-[#D4AF37] tracking-wider">
            غرفة التحكم وإدارة المتجر الفاخر
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            أضف وعدّل واحذف منتجاتك، وأدر الأقسام والطلبات الواردة مباشرة. البيانات تُحفظ محليًا فورًا.
          </p>
        </div>

        {/* Reset Button */}
        <button
          onClick={() => {
            if (confirm('تنظيف وإعادة ضبط كافة البيانات؟ سيؤدي ذلك إلى استعادة المنتجات والبانرات الأصلية الافتراضية.')) {
              onResetToDefaults();
            }
          }}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>تهيئة وإعادة تعيين المتجر لمصنع الذهب</span>
        </button>
      </div>

      {/* Tabs list bar */}
      <div className="flex overflow-x-auto gap-2 bg-[#1A1A1A] p-2 rounded-xl mb-6 border border-white/5">
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'products'
              ? 'bg-[#D4AF37] text-black shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Archive className="w-4 h-4" />
          <span>إدارة المنتجات ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'categories'
              ? 'bg-[#D4AF37] text-black shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>إدارة الأقسام ({categories.length - 1})</span>
        </button>

        <button
          onClick={() => setActiveTab('banners')}
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'banners'
              ? 'bg-[#D4AF37] text-black shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>البانرات الإعلانية ({banners.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'reviews'
              ? 'bg-[#D4AF37] text-black shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>إدارة التقييمات ({reviews.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'orders'
              ? 'bg-[#D4AF37] text-black shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>الطلبات المستلمة ({orders.length})</span>
        </button>

        <button
          onClick={() => { setActiveTab('settings'); setSettingsForm({ ...settings }); }}
          className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'settings'
              ? 'bg-[#D4AF37] text-black shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>إعدادات وهوية المتجر</span>
        </button>
      </div>

      {/* RENDER ACTIVE TAB */}

      {/* TAB 1: PRODUCTS */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          {/* Action trigger Header */}
          <div className="flex justify-between items-center bg-black/40 p-4 rounded-xl border border-white/5">
            <h4 className="text-sm font-bold text-white font-serif">قائمة المنتجات المتاحة في المتجر</h4>
            <button
              onClick={() => {
                setIsAddingProduct(!isAddingProduct);
                setEditingProduct(null);
                resetProductForm();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D4AF37] text-black font-bold text-xs hover:bg-[#c39e2e] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingProduct ? 'إغلاق النموذج' : 'إضافة منتج فاخر جديد'}</span>
            </button>
          </div>

          {/* Form wrapper */}
          {(isAddingProduct || editingProduct) && (
            <form onSubmit={handleProductSubmit} className="bg-[#1A1A1A] border border-[#D4AF37]/30 p-6 rounded-xl space-y-4">
              <h4 className="text-base font-bold text-[#D4AF37] font-serif border-b border-[#D4AF37]/10 pb-3">
                {editingProduct ? `تعديل المنتج: ${editingProduct.name}` : 'بيانات المنتج الفاخر الجديد'}
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">اسم المنتج باللغة العربية *</label>
                  <input
                    type="text"
                    required
                    value={prodForm.name}
                    onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                    placeholder="مثال: ساعة لورد دي رويال الكلاسيكية"
                    className="w-full bg-[#0D0D0D] border border-[#D4AF37]/25 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">اسم المنتج باللغة الإنجليزية (اختياري)</label>
                  <input
                    type="text"
                    value={prodForm.nameEn}
                    onChange={(e) => setProdForm({ ...prodForm, nameEn: e.target.value })}
                    placeholder="مثال: Lord de Royale Watch"
                    className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">القسم / التصنيف *</label>
                  <select
                    value={prodForm.category}
                    onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                    className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] outline-none"
                  >
                    {categories.filter(c => c.id !== 'all').map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">السعر الحالي (بالدرهم) *</label>
                  <input
                    type="number"
                    required
                    value={prodForm.price}
                    onChange={(e) => setProdForm({ ...prodForm, price: Number(e.target.value) })}
                    className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">السعر الأصلي للشطب (اختياري)</label>
                  <input
                    type="number"
                    value={prodForm.originalPrice}
                    onChange={(e) => setProdForm({ ...prodForm, originalPrice: Number(e.target.value) })}
                    className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">رابط الصورة الرئيسية للمنتج (URL) *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={prodForm.mainImage}
                    onChange={(e) => setProdForm({ ...prodForm, mainImage: e.target.value })}
                    placeholder="يمكنك استخدام روابط Unsplash مثل: https://images.unsplash.com/photo-..."
                    className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-mono text-left"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">معرض الصور الفرعية (أضف روابط صور إضافية مفصولة بفاصلة)</label>
                <textarea
                  value={prodForm.images.join(', ')}
                  onChange={(e) => setProdForm({ ...prodForm, images: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  placeholder="رابط صورة1, رابط صورة2"
                  rows={2}
                  className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-mono text-left"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">وصف المنتج وتفاصيله *</label>
                <textarea
                  required
                  value={prodForm.description}
                  onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                  placeholder="اكتب وصف كامل وتفصيلي للمنتج لجذب المشترين..."
                  rows={4}
                  className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-sans"
                />
              </div>

              {/* Checkboxes Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#0D0D0D]/50 p-4 rounded-lg">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodForm.featured}
                    onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })}
                    className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                  />
                  <span className="text-xs text-gray-200 font-serif">تثبيت في الأكثر مبيعًا</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodForm.isNew}
                    onChange={(e) => setProdForm({ ...prodForm, isNew: e.target.checked })}
                    className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                  />
                  <span className="text-xs text-gray-200 font-serif">عرض كمنتج "جديد حصرًا"</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={prodForm.inStock}
                    onChange={(e) => setProdForm({ ...prodForm, inStock: e.target.checked })}
                    className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                  />
                  <span className="text-xs text-gray-200 font-serif font-bold text-[#25D366]">المنتج متوفر في المخزن</span>
                </label>
              </div>

              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setIsAddingProduct(false);
                    resetProductForm();
                  }}
                  className="px-5 py-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-white text-xs font-bold transition-all cursor-pointer"
                >
                  إلغاء الأمر
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#D4AF37] text-black font-extrabold text-xs hover:bg-[#c39e2e] transition-all cursor-pointer flex items-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  <span>حفظ وإدراج التعديلات</span>
                </button>
              </div>
            </form>
          )}

          {/* List all items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.id} className="bg-[#1A1A1A] p-4 rounded-xl border border-white/5 flex gap-4 items-center">
                <img
                  src={p.mainImage}
                  alt=""
                  className="w-16 h-16 object-cover rounded-lg border border-[#D4AF37]/20 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-bold text-white truncate font-serif">{p.name}</h5>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[#D4AF37] text-xs font-bold font-mono">{p.price} درهم</span>
                    <span className="text-[10px] text-gray-500 bg-black/60 px-2 py-0.5 rounded uppercase font-mono">
                      {p.category}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => startEditProduct(p)}
                      className="p-1 px-2.5 rounded bg-blue-950/40 text-blue-400 border border-blue-500/10 text-[10px] flex items-center gap-1 hover:bg-blue-950/70 transition-all cursor-pointer"
                    >
                      <Edit className="w-3 h-3" />
                      <span>تعديل</span>
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="p-1 px-2.5 rounded bg-red-950/40 text-red-400 border border-red-500/10 text-[10px] flex items-center gap-1 hover:bg-red-950/70 transition-all cursor-pointer"
                    >
                      <Trash className="w-3 h-3" />
                      <span>حذف</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORIES */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Add Category Form */}
          <div className="bg-[#1A1A1A] p-6 rounded-xl border border-[#D4AF37]/15 space-y-4">
            <h4 className="text-sm font-bold text-[#D4AF37] font-serif border-b border-[#D4AF37]/10 pb-3">
              إضافة قسم فاخر جديد للمتجر
            </h4>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">اسم القسم باللغة العربية</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="مثال: أحزمة جلدية"
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">معرّف القسم الفريد (باللغة الإنجليزية للأكواد) *</label>
                <input
                  type="text"
                  required
                  value={newCatId}
                  onChange={(e) => setNewCatId(e.target.value)}
                  placeholder="مثال: belts"
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#D4AF37] text-black font-extrabold text-xs hover:bg-[#c39e2e] transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>إدراج القسم الجديد</span>
              </button>
            </form>
          </div>

          {/* List categories */}
          <div className="bg-[#1A1A1A] p-6 rounded-xl border border-white/5 space-y-4">
            <h4 className="text-sm font-bold text-white font-serif border-b border-white/5 pb-3">الأقسام الحالية بالمتجر</h4>
            <div className="space-y-2">
              {categories.map((c) => (
                <div key={c.id} className="flex justify-between items-center p-3 bg-black/40 rounded-lg border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] px-2.5 py-1 rounded font-mono font-bold">
                      {c.id}
                    </span>
                    <span className="text-xs font-serif font-bold text-white">{c.name}</span>
                  </div>

                  {c.id !== 'all' && (
                    <button
                      onClick={() => deleteCategory(c.id)}
                      className="p-1 px-2 text-[10px] text-red-400 hover:text-white bg-red-950/20 hover:bg-red-950/60 rounded border border-red-500/10 transition-all cursor-pointer"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BANNERS */}
      {activeTab === 'banners' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-black/40 p-4 rounded-xl border border-white/5">
            <h4 className="text-sm font-bold text-white font-serif">إدارة شرائح العرض (البانر الرئيسي)</h4>
            <button
              onClick={() => {
                setIsAddingBanner(!isAddingBanner);
                setEditingBanner(null);
                setBannerForm({ title: '', subtitle: '', image: '', ctaText: 'تسوّق الآن' });
              }}
              className="px-4 py-2 rounded-lg bg-[#D4AF37] text-black font-bold text-xs hover:bg-[#c39e2e] transition-all cursor-pointer"
            >
              {isAddingBanner ? 'إغلاق النموذج' : 'إضافة بانر جديد'}
            </button>
          </div>

          {(isAddingBanner || editingBanner) && (
            <form onSubmit={handleBannerSubmit} className="bg-[#1A1A1A] border border-[#D4AF37]/25 p-5 rounded-xl space-y-4">
              <h5 className="text-sm font-bold text-[#D4AF37] font-serif">
                {editingBanner ? 'تعديل البانر النشط' : 'إضافة بانر وتصميم ترويجي جديد'}
              </h5>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">عنوان البانر الرئيسي *</label>
                  <input
                    type="text"
                    required
                    value={bannerForm.title}
                    onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                    placeholder="مثال: أرقى المنتجات الحصرية الملكية"
                    className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">الوصف الفرعي المصاحب *</label>
                  <textarea
                    required
                    value={bannerForm.subtitle}
                    onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                    placeholder="أدخل رسالة تعبيرية ملوكية ممتازة وتفصح عن المحتويات..."
                    rows={2}
                    className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">رابط صورة البانر (URL) *</label>
                    <input
                      type="text"
                      required
                      value={bannerForm.image}
                      onChange={(e) => setBannerForm({ ...bannerForm, image: e.target.value })}
                      placeholder="رابط الصورة الكبيرة"
                      className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none font-mono text-left"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">نص زر الدعوة للإجراء (CTA)</label>
                    <input
                      type="text"
                      value={bannerForm.ctaText}
                      onChange={(e) => setBannerForm({ ...bannerForm, ctaText: e.target.value })}
                      placeholder="مثال: تسوق الآن"
                      className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setEditingBanner(null);
                    setIsAddingBanner(false);
                  }}
                  className="px-4 py-2 rounded-lg border border-white/5 text-gray-400 text-xs"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#D4AF37] text-black font-bold text-xs"
                >
                  حفظ الشريحة
                </button>
              </div>
            </form>
          )}

          {/* List of banners */}
          <div className="space-y-4">
            {banners.map((b) => (
              <div key={b.id} className="bg-[#1A1A1A] p-4 rounded-xl border border-white/5 flex flex-col md:flex-row gap-4 items-center justify-between">
                <img
                  src={b.image}
                  alt=""
                  className="w-full md:w-32 h-20 object-cover rounded-lg border border-white/5"
                />
                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-bold text-white font-serif tracking-wide">{b.title}</h5>
                  <p className="text-[11px] text-gray-400 line-clamp-1 mt-1">{b.subtitle}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingBanner(b);
                      setIsAddingBanner(false);
                      setBannerForm({ title: b.title, subtitle: b.subtitle, image: b.image, ctaText: b.ctaText });
                    }}
                    className="p-1 px-3 rounded bg-blue-950/40 text-blue-400 border border-blue-500/10 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>تعديل</span>
                  </button>

                  <button
                    onClick={() => deleteBanner(b.id)}
                    className="p-1 px-3 rounded bg-red-950/40 text-red-400 border border-red-500/10 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Trash className="w-3.5 h-3.5" />
                    <span>حذف</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          <div className="border-b border-white/5 pb-3">
            <h4 className="text-sm font-bold text-white font-serif">الآراء والمراجعات المكتوبة من قبل المتسوقين</h4>
            <p className="text-xs text-gray-400 mt-1">تظهر التقييمات تلقائيًا في صفحات المنتجات المخصصة لها.</p>
          </div>

          <div className="space-y-3">
            {reviews.length === 0 ? (
              <div className="p-8 text-center text-gray-500 bg-[#1A1A1A] rounded-xl border border-white/5">
                لا توجد مراجعات متبقية في السجلات حاليًا.
              </div>
            ) : (
              reviews.map((rev) => {
                const associatedProduct = products.find((p) => p.id === rev.productId);
                return (
                  <div key={rev.id} className="bg-[#1A1A1A] p-4 rounded-xl border border-white/5 flex justify-between items-start">
                    <div className="space-y-1.5 flex-1 min-w-0 pr-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white font-sans">{rev.customerName}</span>
                        <div className="flex gap-0.5 text-xs">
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
                      <p className="text-xs text-gray-300 leading-relaxed font-sans">{rev.comment}</p>
                      
                      {/* Product context indicator */}
                      {associatedProduct && (
                        <div className="inline-flex items-center gap-1 bg-black px-2 py-0.5 rounded border border-white/5 text-[9px] text-[#D4AF37] font-mono">
                          <span>المنتج:</span>
                          <span className="truncate max-w-[200px]">{associatedProduct.name}</span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => deleteReview(rev.id)}
                      className="p-1 px-2 rounded hover:bg-red-500/10 text-red-400 hover:text-white transition-all border border-red-500/15 cursor-pointer"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 5: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="border-b border-white/5 pb-3 flex justify-between items-center">
            <div>
              <h4 className="text-sm font-bold text-white font-serif">أرشيف الطلبات المستلمة عبر النظام</h4>
              <p className="text-xs text-gray-400 mt-1">تؤرشف المعاملات المدخلة قبل تحويل الزبائن إلى الواتساب.</p>
            </div>
            
            {orders.length > 0 && (
              <button
                onClick={() => {
                  if (confirm('تصفير وحذف جميع سجلات الطلبات المحفوظة بشكل كامل؟')) {
                    onSaveOrders([]);
                  }
                }}
                className="text-xs text-red-400 hover:text-red-300 hover:underline cursor-pointer"
              >
                مسح الأرشيف بالكامل
              </button>
            )}
          </div>

          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="p-12 text-center text-gray-500 bg-[#1A1A1A] rounded-xl border border-white/5">
                قائمة الفواتير فارغة. لم يستقبل المتجر أي نقرات "طلب" بعد.
              </div>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="bg-[#1A1A1A] border-2 border-white/5 rounded-xl overflow-hidden shadow-md">
                  {/* Underlay head details */}
                  <div className="bg-[#050505] p-4 flex flex-col md:flex-row items-center justify-between border-b border-white/5 gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-mono bg-[#D4AF37]/10 text-[#D4AF37] px-2.5 py-1 rounded font-bold">
                        {ord.id}
                      </span>
                      <span className="text-xs text-gray-400 font-mono">بتاريخ: {ord.date}</span>
                    </div>

                    {/* Status selection widget */}
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-gray-400 uppercase font-mono">حالة المعاملة:</span>
                      <select
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as any)}
                        className={`text-xs rounded px-2.5 py-1 outline-none font-bold ${
                          ord.status === 'completed' ? 'bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30' :
                          ord.status === 'canceled' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                          'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30'
                        }`}
                      >
                        <option value="pending" className="bg-black text-[#D4AF37]">قيد الانتظار</option>
                        <option value="completed" className="bg-black text-[#25D366]">تم التسليم</option>
                        <option value="canceled" className="bg-black text-red-500">ملغي</option>
                      </select>

                      <button
                        onClick={() => deleteOrder(ord.id)}
                        className="p-1 hover:bg-white/5 text-gray-500 hover:text-red-400 rounded transition-all cursor-pointer"
                        title="حذف السجل"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Body of order bills */}
                  <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-sans">
                    {/* Customer section */}
                    <div className="space-y-1.5 border-l border-white/5 pl-4">
                      <h5 className="text-xs font-serif font-bold text-[#D4AF37] uppercase">بيانات الزبون</h5>
                      <p className="text-white font-bold">{ord.customerName}</p>
                      <p className="text-xs text-gray-300 font-mono">الهاتف: {ord.phone}</p>
                      <p className="text-xs text-gray-300">المدينة: {ord.city}</p>
                      <p className="text-xs text-gray-400">العنوان: {ord.address}</p>
                    </div>

                    {/* Product requested section */}
                    <div className="space-y-1.5 border-l border-white/5 pl-4">
                      <h5 className="text-xs font-serif font-bold text-[#D4AF37] uppercase">تأكيد المشتريات</h5>
                      <p className="text-white font-bold line-clamp-1">{ord.productName}</p>
                      <p className="text-xs text-gray-400 font-mono">سعر المنتج: {ord.productPrice} درهم</p>
                      <p className="text-xs text-gray-300 font-mono">الكمية: {ord.quantity}</p>
                    </div>

                    {/* Pricing, notes, and actions */}
                    <div className="space-y-2">
                      <h5 className="text-xs font-serif font-bold text-[#D4AF37] uppercase">المبالغ والملاحظات</h5>
                      <div className="bg-[#0D0D0D] px-3 py-1.5 rounded border border-white/5 inline-block">
                        <span className="text-xs text-gray-400">المجموع المستحق: </span>
                        <span className="text-[#D4AF37] font-bold font-mono">{ord.totalPrice} درهم</span>
                      </div>
                      <p className="text-[11px] text-gray-400 italic">
                        الملاحظة: {ord.notes || 'لا يوجد ملاحظات مرفقة.'}
                      </p>

                      {/* Quick WhatsApp chat teleport */}
                      <a
                        href={`https://wa.me/${ord.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#25D366] hover:underline"
                      >
                        فتح مراسلة الزبون على واتساب
                      </a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 6: BRANDING & GENERAL SETTINGS */}
      {activeTab === 'settings' && (
        <div className="space-y-8 bg-black/30 p-6 rounded-2xl border border-white/5">
          <div className="flex border-b border-[#D4AF37]/20 pb-4 justify-between items-center flex-wrap gap-4">
            <div>
              <h4 className="text-base font-serif font-extrabold text-[#D4AF37]">تخصيص هوية وعناصر المتجر الإلكتروني</h4>
              <p className="text-xs text-gray-400 mt-1">تحكّم بجميع النصوص، الألوان، الأرقام وتفاصيل العداد التنازلي وتصميم المتجر فوراً وبدون تعديل الكود.</p>
            </div>
            
            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSettingsForm({ ...settings });
                  alert('تم إلغاء التغييرات واستعادة الإعدادات المحفوظة حالياً.');
                }}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1A1A1A] text-gray-300 border border-white/10 hover:bg-white/5 transition-all text-center cursor-pointer"
              >
                إلغاء التعديلات
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveSettings(settingsForm);
                  alert('تم حفظ إعدادات وهوية المتجر بنجاح! يتم الآن تفعيل المظهر الجديد فوراً.');
                }}
                className="px-5 py-2 text-xs font-bold rounded-lg bg-[#D4AF37] text-black hover:scale-105 transition-all text-center shadow-[0_0_15px_rgba(212,175,55,0.25)] cursor-pointer"
              >
                حفظ التغييرات وتطبيق الهوية ⚡
              </button>
            </div>
          </div>

          {/* Quick presets area */}
          <div className="bg-[#1A1A1A] p-5 rounded-xl border border-[#D4AF37]/15 space-y-4">
            <h5 className="text-sm font-bold text-[#D4AF37] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
              نظام القوالب الاحترافي الترويجي (8 قوالب جاهزة بنقرة واحدة)
            </h5>
            <p className="text-xs text-gray-300">
              اختر قالب المتجر بنقرة واحدة لتغيير الألوان، الخطوط، شكل الأزرار والتنسيق مباشرة وبشكل متجاوب وفوري:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-1">
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setSettingsForm(prev => ({
                      ...prev,
                      themeId: preset.id,
                      primaryColor: preset.primaryColor,
                      mainBg: preset.mainBg,
                      secondaryBg: preset.secondaryBg,
                      textColor: preset.textColor,
                      fontFamily: preset.fontFamily,
                      buttonShape: preset.buttonShape
                    }));
                  }}
                  className={`relative p-4 rounded-xl text-right border transition-all flex flex-col justify-between cursor-pointer ${
                    settingsForm.themeId === preset.id
                      ? 'bg-[#D4AF37]/10 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                      : 'bg-black/40 border-white/5 hover:border-white/20 hover:bg-black/60'
                  }`}
                >
                  {settingsForm.themeId === preset.id && (
                    <span className="absolute top-2 left-2 bg-[#D4AF37] text-black text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                      نشط حالياً
                    </span>
                  )}
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white block leading-5">{preset.nameAr}</span>
                    <span className="text-[10px] text-gray-400 block font-mono">{preset.name}</span>
                  </div>
                  <div className="flex justify-between items-center w-full mt-3">
                    <p className="text-[10px] text-gray-500 line-clamp-2 pl-2 flex-1">{preset.desc}</p>
                    <div className="flex gap-1">
                      <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: preset.primaryColor }} title="اللون الأساسي"></span>
                      <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: preset.mainBg }} title="الخلفية"></span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Col 1: Store Information, Whatsapp, Colors */}
            <div className="space-y-6">
              
              {/* Section: Basic Settings */}
              <div className="bg-[#1A1A1A] p-5 rounded-xl border border-white/5 space-y-4">
                <span className="text-xs font-bold text-white border-r-2 border-[#D4AF37] pr-2 block">معلومات المتجر الأساسية</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">اسم المتجر (الرئيسي):</label>
                    <input
                      type="text"
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none"
                      value={settingsForm.storeName}
                      onChange={(e) => setSettingsForm({ ...settingsForm, storeName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">شعار المتجر الفرعي (بالعربية):</label>
                    <input
                      type="text"
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none"
                      value={settingsForm.storeNameAr}
                      onChange={(e) => setSettingsForm({ ...settingsForm, storeNameAr: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">حرف الشعار الدائري (اللوجو):</label>
                    <input
                      type="text"
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none"
                      maxLength={3}
                      value={settingsForm.logoText}
                      onChange={(e) => setSettingsForm({ ...settingsForm, logoText: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">رقم الواتساب لاستقبال الطلبات:</label>
                    <input
                      type="text"
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none font-mono"
                      placeholder="مثال: 212684372242"
                      value={settingsForm.whatsappNumber}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                    />
                    <p className="text-[9px] text-gray-500 mt-1">اكتب الرقم كود الدولة مباشرة بدون (+ أو 00) بالإنجليزية.</p>
                  </div>
                </div>
              </div>

              {/* Section: Palette Color Editor */}
              <div className="bg-[#1A1A1A] p-5 rounded-xl border border-white/5 space-y-4">
                <span className="text-xs font-bold text-white border-r-2 border-[#D4AF37] pr-2 block">تخصيص الألوان التفاعلية (لوحة التحكم السحرية)</span>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">اللون الأساسي (الذهب):</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                        value={settingsForm.primaryColor}
                        onChange={(e) => setSettingsForm({ ...settingsForm, primaryColor: e.target.value })}
                      />
                      <input
                        type="text"
                        className="w-full bg-black text-[10px] text-white border border-white/10 px-2 py-1 rounded font-mono"
                        value={settingsForm.primaryColor}
                        onChange={(e) => setSettingsForm({ ...settingsForm, primaryColor: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">الخلفية الكبرى للمتجر:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                        value={settingsForm.mainBg}
                        onChange={(e) => setSettingsForm({ ...settingsForm, mainBg: e.target.value })}
                      />
                      <input
                        type="text"
                        className="w-full bg-black text-[10px] text-white border border-white/10 px-2 py-1 rounded font-mono"
                        value={settingsForm.mainBg}
                        onChange={(e) => setSettingsForm({ ...settingsForm, mainBg: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">الخلفية الفرعية (البانيوهات):</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                        value={settingsForm.secondaryBg}
                        onChange={(e) => setSettingsForm({ ...settingsForm, secondaryBg: e.target.value })}
                      />
                      <input
                        type="text"
                        className="w-full bg-black text-[10px] text-white border border-white/10 px-2 py-1 rounded font-mono"
                        value={settingsForm.secondaryBg}
                        onChange={(e) => setSettingsForm({ ...settingsForm, secondaryBg: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">لون الخط والنصوص:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                        value={settingsForm.textColor}
                        onChange={(e) => setSettingsForm({ ...settingsForm, textColor: e.target.value })}
                      />
                      <input
                        type="text"
                        className="w-full bg-black text-[10px] text-white border border-white/10 px-2 py-1 rounded font-mono"
                        value={settingsForm.textColor}
                        onChange={(e) => setSettingsForm({ ...settingsForm, textColor: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">لون الواتساب المساعد:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                        value={settingsForm.whatsappColor}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsappColor: e.target.value })}
                      />
                      <input
                        type="text"
                        className="w-full bg-black text-[10px] text-white border border-white/10 px-2 py-1 rounded font-mono"
                        value={settingsForm.whatsappColor}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsappColor: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Additional controls for Fonts and Button Shapes in the settings UI */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/5">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">خط نصوص الموقع (Font Family):</label>
                    <select
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none cursor-pointer"
                      value={settingsForm.fontFamily || 'Cairo'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, fontFamily: e.target.value })}
                    >
                      <option value="Cairo">Cairo (خط ديناميكي حديث)</option>
                      <option value="Tajawal">Tajawal (خط تجاري أنيق)</option>
                      <option value="Amiri">Amiri (خط كلاسيكي ملكي فخم)</option>
                      <option value="Inter">Inter (خط تقني بسيط وعصري)</option>
                      <option value="Almarai">Almarai (خط ناعم سريع القراءة)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">شكل وحواف أزرار الموقع (Button Shape):</label>
                    <select
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none cursor-pointer"
                      value={settingsForm.buttonShape || 'rounded-xl'}
                      onChange={(e) => setSettingsForm({ ...settingsForm, buttonShape: e.target.value as any })}
                    >
                      <option value="rounded-none">حواف حادة بالكامل (rounded-none)</option>
                      <option value="rounded">حواف دائرية بسيطة (rounded)</option>
                      <option value="rounded-lg">دائرية متوسطة (rounded-lg)</option>
                      <option value="rounded-xl">دائرية فخمة (rounded-xl)</option>
                      <option value="rounded-full">دائرية بيضاوية بالكامل (rounded-full)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Col 2: Countdown Timer, Custom Text and CTAs */}
            <div className="space-y-6">
              
              {/* Section: Countdown properties */}
              <div className="bg-[#1A1A1A] p-5 rounded-xl border border-white/5 space-y-4 font-sans">
                <span className="text-xs font-bold text-white border-r-2 border-[#D4AF37] pr-2 block">العداد التنازلي الحصري للعروض (Countdown)</span>
                
                <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg border border-white/5 font-sans">
                  <input
                    type="checkbox"
                    id="showCountdown"
                    className="w-4 h-4 text-[#D4AF37] bg-transparent focus:ring-0 border-white/10 rounded cursor-pointer"
                    checked={settingsForm.showCountdown}
                    onChange={(e) => setSettingsForm({ ...settingsForm, showCountdown: e.target.checked })}
                  />
                  <label htmlFor="showCountdown" className="text-xs font-bold text-white cursor-pointer select-none">
                    تفعيل وإظهار العداد التنازلي الترويجي بالمتجر
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">وقت/تاريخ انتهاء العد التنازلي:</label>
                    <input
                      type="datetime-local"
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none font-sans"
                      value={settingsForm.countdownTarget ? settingsForm.countdownTarget.substring(0, 16) : ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, countdownTarget: e.target.value })}
                    />
                    <p className="text-[9px] text-gray-500 mt-1">سيختفي العداد تلقائياً فور انتهاء وتجاوز هذا التاريخ الكوني.</p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">العنوان الترويجي المرافق للعداد:</label>
                    <input
                      type="text"
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none"
                      value={settingsForm.countdownTitle}
                      onChange={(e) => setSettingsForm({ ...settingsForm, countdownTitle: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Section: Customizable Web Texts */}
              <div className="bg-[#1A1A1A] p-5 rounded-xl border border-white/5 space-y-4">
                <span className="text-xs font-bold text-white border-r-2 border-[#D4AF37] pr-2 block">النصوص والأزرار والخطابات الترويجية</span>
                
                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1">شريط الإشعارات العلوي المتحرك:</label>
                    <textarea
                      rows={2}
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] p-2 rounded outline-none resize-none"
                      value={settingsForm.announcementText}
                      onChange={(e) => setSettingsForm({ ...settingsForm, announcementText: e.target.value })}
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1">نص أزرار الموقع الرئيسي (مثال: زر الطلب الفوري عبر واتساب):</label>
                    <input
                      type="text"
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-2 rounded outline-none"
                      value={settingsForm.orderButtonText}
                      onChange={(e) => setSettingsForm({ ...settingsForm, orderButtonText: e.target.value })}
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-[10px] text-gray-500 self-center">مقترحات شائعة:</span>
                      {["اشترِ الآن", "اطلب الآن", "تسوق الآن", "اطلب عبر الواتساب", "Buy Now", "Order Now"].map((btnText) => (
                        <button
                          key={btnText}
                          type="button"
                          onClick={() => setSettingsForm({ ...settingsForm, orderButtonText: btnText })}
                          className={`text-[9px] px-2 py-0.5 rounded border transition-all cursor-pointer ${
                            settingsForm.orderButtonText === btnText
                              ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold'
                              : 'bg-black/60 text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {btnText}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1">النبذة التعاريفية بالفوتر (عن المعرض):</label>
                    <textarea
                      rows={2}
                      className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] p-2 rounded outline-none resize-none"
                      value={settingsForm.footerDescription}
                      onChange={(e) => setSettingsForm({ ...settingsForm, footerDescription: e.target.value })}
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 mb-1">رسالة الطلب الناجح (Toast):</label>
                      <input
                        type="text"
                        className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-1.5 rounded outline-none"
                        value={settingsForm.orderSuccessMessage}
                        onChange={(e) => setSettingsForm({ ...settingsForm, orderSuccessMessage: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-1">دعوة تواصل الفوتر المباشر:</label>
                      <input
                        type="text"
                        className="w-full bg-black text-xs text-white border border-white/10 focus:border-[#D4AF37] px-3 py-1.5 rounded outline-none"
                        value={settingsForm.contactPrompt}
                        onChange={(e) => setSettingsForm({ ...settingsForm, contactPrompt: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
