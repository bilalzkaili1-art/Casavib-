import { Product, Category, Banner, Review } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل' },
  { id: 'watches', name: 'ساعات فاخرة' },
  { id: 'perfumes', name: 'عطور ملكية' },
  { id: 'bags', name: 'حقائب جلدية' },
  { id: 'jewelry', name: 'مجوهرات راقية' },
  { id: 'accessories', name: 'إكسسوارات النخبة' }
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'b1',
    title: 'أناقة تليق بحضورك الفريد',
    subtitle: 'اكتشف التشكيلة الملكية الحصرية من الساعات والعطور المصممة بأعلى معايير الدقة والجمال الجذاب.',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1600&auto=format&fit=crop&q=80',
    ctaText: 'استكشف المجموعة المميزة'
  },
  {
    id: 'b2',
    title: 'عطور ملكية نادرة',
    subtitle: 'انغمس في عالم العطور الفريدة المستخلصة من أندر مكونات الطبيعية والعود الفاخر لتمنحك حضوراً سينمائياً وتأثيراً لا ينسى.',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1600&auto=format&fit=crop&q=80',
    ctaText: 'تسوّق الآن'
  },
  {
    id: 'b3',
    title: 'حقائب ومصنوعات جلدية إيطالية',
    subtitle: 'مجموعة من الحقائب الفاخرة المصنعة يدوياً بأجود الجلود الطبيعية تعكس الرقي والأناقة الكلاسيكية الدائمة.',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1600&auto=format&fit=crop&q=80',
    ctaText: 'شاهد التشكيلة الفاخرة'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'ساعة رويال كليبر الذهبية الإصدار الخاص',
    nameEn: 'Royal Calibre Gold Special Edition',
    price: 3499,
    originalPrice: 4800,
    category: 'watches',
    mainImage: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'ساعة ملكية فاخرة مصنوعة من الفولاذ المقاوم للصدأ المطلي بالذهب عيار 24 قيراط. تتميز بآلية حركة ميكانيكية سويسرية ذاتية الدفع مع واجهة زجاجية من السفير المقاوم للخدش. حزام الساعة مصنوع من الجلد الطبيعي الممتاز مع مشبك ذهبي منقوش بشعار النخبة. ساعة تجمع بين الهيبة والعملية لتليق بأبرز مناسباتك.',
    rating: 4.9,
    reviewsCount: 142,
    featured: true,
    isNew: true,
    inStock: true
  },
  {
    id: 'p2',
    name: 'عطر عود ملوكي ملكي مركز - 100 مل',
    nameEn: 'Royal Oud Impérial Perfume',
    price: 1290,
    originalPrice: 1750,
    category: 'perfumes',
    mainImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'عطر ملكي استثنائي يجسد فخامة الشرق بمزيج ساحر من دهن العود الكمبودي النادر، أخشاب الصندل الدافئة وفانيلا مدغشقر. تركيز عالي يدوم لأكثر من 48 ساعة ليترك أثراً مليئاً بالرجولة والفخامة في كل خطوة تخطوها. يأتي العطر في زجاجة كريستالية فاخرة بقطعة غطاء مطلية بالذهب.',
    rating: 4.8,
    reviewsCount: 94,
    featured: true,
    isNew: false,
    inStock: true
  },
  {
    id: 'p3',
    name: 'حقيبة كلاسيك فينيسيا من الجلد الطبيعي',
    nameEn: 'Venezia Classic Leather Handbag',
    price: 1850,
    originalPrice: 2400,
    category: 'bags',
    mainImage: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'حقيبة يد نسائية مصنوعة يدوياً من أفخم جلود العجل الطبيعي في مصانعنا بفلورنسا الإيطالية. تتميز بتفاصيل معدنية ذهبية مقاومة للصدأ، ومساحة داخلية مقسمة لسهولة الاستخدام مع بطانة فاخرة من الشمواه المخملي. تصميم يمنحك التوازن المثالي بين اللمسات الكلاسيكية وأناقة الحاضر.',
    rating: 5.0,
    reviewsCount: 61,
    featured: true,
    isNew: false,
    inStock: true
  },
  {
    id: 'p4',
    name: 'خاتم سولتير ديوركس المرصع بالياقوت الأزرق عيار 18',
    nameEn: 'Dioré Solitaire Blue Sapphire Ring',
    price: 4990,
    originalPrice: 6500,
    category: 'jewelry',
    mainImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'تحفة صياغة باهرة، مصممة من الذهب الأبيض عيار 18 المزين بمصفوفة متلألئة من قطع الألماس الصغيرة النقية وحجر ياقوت أزرق فاخر في المركز بوزن 2.5 قيراط. يجسد هذا الخاتم معاني التفرد والوعود الأبدية بهندستها المبتكرة التي تجعله ينبض بالجمال والبريق الأخاذ.',
    rating: 4.9,
    reviewsCount: 38,
    featured: false,
    isNew: true,
    inStock: true
  },
  {
    id: 'p5',
    name: 'نظارة شمسية كارتييه جولد فينتيدج الطبية المظللة',
    nameEn: 'Cartier Gold Vintage Sunglasses',
    price: 990,
    originalPrice: 1500,
    category: 'accessories',
    mainImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'نظارة شمسية فاخرة وخفيفة الوزن في تصميم كلاسيكي جذاب بإطارات معدنية مشبكة ممتازة مطلية بالذهب ومقاومة للعرق والتآكل. العدسات بولارايزد 100% لتوفير حماية كاملة من الأشعة فوق البنفسجية UV400 مع وضوح بصري غير مسبوق في الإضاءة الساطعة.',
    rating: 4.7,
    reviewsCount: 52,
    featured: false,
    isNew: false,
    inStock: true
  },
  {
    id: 'p6',
    name: 'بروش أذن اللؤلؤ الطبيعي المزخرف ببتلات الذهب',
    nameEn: 'Natural Baroque Pearl Gold Earrings',
    price: 1590,
    originalPrice: 2200,
    category: 'jewelry',
    mainImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'أقراط دانتيلية أنيقة مستوحاة من الطبيعة الخلابة، تجمع بين رونق اللؤلؤ الباروكي الطبيعي الدافئ المشكل عضوياً ولمسات من الذهب الأصفر عيار 18 عالي اللمعان. خفيفة جداً ومريحة تعكس الضوء بطريقة ناعمة ومخملية تُسحر الأبصار.',
    rating: 4.8,
    reviewsCount: 29,
    featured: false,
    isNew: true,
    inStock: true
  },
  {
    id: 'p7',
    name: 'محفظة جيب لورد الجلدية الفاخرة لبطاقات النخبة',
    nameEn: 'The Lord Premium Leather Wallet',
    price: 550,
    originalPrice: 850,
    category: 'bags',
    mainImage: 'https://images.unsplash.com/photo-1627124112125-e4236d3c0f5e?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1627124112125-e4236d3c0f5e?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'محفظة جيب مدمجة فائقة النحافة تم خياطتها بعناية فائقة وتشتمل على تقنية حجب الـ RFID لحماية بطاقاتك المصرفية من السرقة اللاسلكية. صممت من جلد السافيانو المقاوم للخدوش وتتسع لـ 8 بطاقات إضافة إلى قسم مخصص للنقود الورقية.',
    rating: 4.9,
    reviewsCount: 88,
    featured: false,
    isNew: false,
    inStock: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    productId: 'p1',
    customerName: 'عبد الرحمن الصالح',
    rating: 5,
    comment: 'الساعة خارقة في الجودة، لمعان الذهب عيار 24 مبهر ويختلف عن الساعات المقلدة. التعبئة وصندوق الساعة فاخر جداً والخدمة سريعة.',
    date: '15-06-2026'
  },
  {
    id: 'r2',
    productId: 'p1',
    customerName: 'فهد المطيري',
    rating: 5,
    comment: 'تستحق كل درهم صراحة. الوزن والتفاصيل دقيقة مثل الساعات العالمية المشهورة الميكانيكية.',
    date: '10-06-2026'
  },
  {
    id: 'r3',
    productId: 'p2',
    customerName: 'أميرة الشهري',
    rating: 5,
    comment: 'عطر خيالي وفواح لأقصى درجة، رائحة العود مع الصندل والعود مفعمة بالفخامة وثباته استمر معي لثلاثة أيام في الملابس.',
    date: '18-06-2026'
  },
  {
    id: 'r4',
    productId: 'p3',
    customerName: 'نورة الدوسري',
    rating: 5,
    comment: 'الحقيبة جلدها طبيعي حقيقي وبرائحة الجلد الأصلي الفاخر، الخياطة ممتازة ومثالية جداً للمناسبات والسهرات الراقية.',
    date: '12-06-2026'
  }
];
