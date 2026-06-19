import { Product, Category, Banner, Review, Order, StoreSettings } from './types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BANNERS, INITIAL_REVIEWS } from './data';

export const getStoredProducts = (): Product[] => {
  if (typeof window === 'undefined') return INITIAL_PRODUCTS;
  const stored = localStorage.getItem('luxe_products');
  if (!stored) {
    localStorage.setItem('luxe_products', JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(stored);
};

export const saveStoredProducts = (products: Product[]) => {
  localStorage.setItem('luxe_products', JSON.stringify(products));
};

export const getStoredCategories = (): Category[] => {
  if (typeof window === 'undefined') return INITIAL_CATEGORIES;
  const stored = localStorage.getItem('luxe_categories');
  if (!stored) {
    localStorage.setItem('luxe_categories', JSON.stringify(INITIAL_CATEGORIES));
    return INITIAL_CATEGORIES;
  }
  return JSON.parse(stored);
};

export const saveStoredCategories = (categories: Category[]) => {
  localStorage.setItem('luxe_categories', JSON.stringify(categories));
};

export const getStoredBanners = (): Banner[] => {
  if (typeof window === 'undefined') return INITIAL_BANNERS;
  const stored = localStorage.getItem('luxe_banners');
  if (!stored) {
    localStorage.setItem('luxe_banners', JSON.stringify(INITIAL_BANNERS));
    return INITIAL_BANNERS;
  }
  return JSON.parse(stored);
};

export const saveStoredBanners = (banners: Banner[]) => {
  localStorage.setItem('luxe_banners', JSON.stringify(banners));
};

export const getStoredReviews = (): Review[] => {
  if (typeof window === 'undefined') return INITIAL_REVIEWS;
  const stored = localStorage.getItem('luxe_reviews');
  if (!stored) {
    localStorage.setItem('luxe_reviews', JSON.stringify(INITIAL_REVIEWS));
    return INITIAL_REVIEWS;
  }
  return JSON.parse(stored);
};

export const saveStoredReviews = (reviews: Review[]) => {
  localStorage.setItem('luxe_reviews', JSON.stringify(reviews));
};

export const getStoredOrders = (): Order[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('luxe_orders');
  return stored ? JSON.parse(stored) : [];
};

export const saveStoredOrders = (orders: Order[]) => {
  localStorage.setItem('luxe_orders', JSON.stringify(orders));
};

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: "LUXE D'OR",
  storeNameAr: "لوكس دور",
  logoText: "L",
  primaryColor: "#D4AF37",
  secondaryBg: "#1A1A1A",
  mainBg: "#0D0D0D",
  whatsappColor: "#25D366",
  textColor: "#FFFFFF",
  whatsappNumber: "212684372242",
  showCountdown: true,
  countdownTarget: "2026-07-28T00:00:00",
  countdownTitle: "ينتهي العرض الاستثنائي خلال",
  announcementText: "بمناسبة موسم الصيف الفاخر: توصيل مجاني سريع لكافة المدن والدفع عند معاينة الطلب بالمنزل!",
  orderButtonText: "اطلب الآن - التوصيل مجاني بالكامل",
  footerDescription: "البوابة الشرقية الأكثر تميزاً لتسوق الساعات، العطور وحقائب الجلد الإيطالي الفاخرة. نسعى لاختيار أدق التفاصيل لنمنحك حضوراً مفعماً بالجاذبية والهيبة.",
  orderSuccessMessage: "تهانينا الكريمة! تم توجيهك إلى واتساب لإتمام إجراءات الشحن مجاناً.",
  contactPrompt: "يسعد مستشارنا الإجابة عن أي تساؤل خاص بالمنتجات أو الشحن هاتفياً أو عبر الواتساب على الرقم المباشر:",
  themeId: "luxury",
  fontFamily: "Cairo",
  buttonShape: "rounded-xl"
};

export const THEME_PRESETS = [
  {
    id: "amazon",
    name: "Amazon Style",
    nameAr: "قالب أمازون الأبيض",
    desc: "تصميم تجاري منظم، خلفية بيضاء لمنتجات واضحة واحترافية عالية.",
    primaryColor: "#FF9900",
    mainBg: "#F3F4F6",
    secondaryBg: "#FFFFFF",
    textColor: "#111827",
    fontFamily: "Cairo",
    buttonShape: "rounded-lg" as const
  },
  {
    id: "alibaba",
    name: "Alibaba Style",
    nameAr: "قالب علي بابا للتجارة الكثيفة",
    desc: "طابع تجاري نشط، مثالي لتصفح سريع وتصميم ممتد المساحات وكثيف التفاصيل.",
    primaryColor: "#FF6A00",
    mainBg: "#F5F5F5",
    secondaryBg: "#FFFFFF",
    textColor: "#222222",
    fontFamily: "Tajawal",
    buttonShape: "rounded-full" as const
  },
  {
    id: "luxury",
    name: "Luxury Black & Gold",
    nameAr: "الأسود والذهبي الفخم",
    desc: "واجهة ملكية مظلمة بلمسات ذهب براقة، تناسب أفخم الساعات والعطور والمجوهرات.",
    primaryColor: "#D4AF37",
    mainBg: "#0D0D0D",
    secondaryBg: "#1A1A1A",
    textColor: "#FFFFFF",
    fontFamily: "Cairo",
    buttonShape: "rounded-xl" as const
  },
  {
    id: "nike",
    name: "Nike Style",
    nameAr: "قالب نايكي الرياضي الداكن",
    desc: "طابع رياضي جريء، أثري وثاقب مع خطوط حديثة وحواف حادة للمنتجات الرياضية والشبابية.",
    primaryColor: "#D2FC38",
    mainBg: "#111111",
    secondaryBg: "#222222",
    textColor: "#FFFFFF",
    fontFamily: "Cairo",
    buttonShape: "rounded-none" as const
  },
  {
    id: "minimal",
    name: "Minimal Store",
    nameAr: "القالب البسيط فائق السرعة",
    desc: "تصميم ناصع وراقٍ وبسيط جداً، يركز بالكامل على صور المنتج ويقصي العناصر المشتتة.",
    primaryColor: "#000000",
    mainBg: "#FFFFFF",
    secondaryBg: "#F4F4F5",
    textColor: "#000000",
    fontFamily: "Inter",
    buttonShape: "rounded-lg" as const
  },
  {
    id: "fashion",
    name: "Fashion Trend",
    nameAr: "قالب موضة وأزياء عصرية",
    desc: "ألوان ناعمة ومخملية دافئة تلائم محلات الألبسة الأنيقة، العناية، والجمال واللمسات النسائية الرائعة.",
    primaryColor: "#8D5A75",
    mainBg: "#FAF3F0",
    secondaryBg: "#FFFDF9",
    textColor: "#2C2C2C",
    fontFamily: "Cairo",
    buttonShape: "rounded-xl" as const
  },
  {
    id: "mobile",
    name: "Mobile Store",
    nameAr: "قالب مخصص ومحسن للهواتف",
    desc: "عناصر بصرية دائرية وجذابة، متناسقة ومريحة وتصميم يشبه تماماً تطبيقات الهواتف الذكية.",
    primaryColor: "#0284C7",
    mainBg: "#F8FAFC",
    secondaryBg: "#FFFFFF",
    textColor: "#0F172A",
    fontFamily: "Cairo",
    buttonShape: "rounded-xl" as const
  },
  {
    id: "supersale",
    name: "Super Sale",
    nameAr: "قالب العروض والتخفيضات القوية",
    desc: "ألوان حمراء حيوية ومثيرة مخصصة لجذب الانتباه ومثالية لصفحات الهبوط المباشرة وكثرة العروض السريعة.",
    primaryColor: "#E53E3E",
    mainBg: "#FFF5F5",
    secondaryBg: "#FFFFFF",
    textColor: "#1A0505",
    fontFamily: "Cairo",
    buttonShape: "rounded-lg" as const
  }
];

export const getStoredSettings = (): StoreSettings => {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  const stored = localStorage.getItem('luxe_settings');
  if (!stored) {
    localStorage.setItem('luxe_settings', JSON.stringify(DEFAULT_SETTINGS));
    return DEFAULT_SETTINGS;
  }
  try {
    const parsed = JSON.parse(stored);
    // Merge defaults to handle schema expansion
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveStoredSettings = (settings: StoreSettings) => {
  localStorage.setItem('luxe_settings', JSON.stringify(settings));
};

