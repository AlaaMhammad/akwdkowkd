export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  healthScore: {
    battery: number;
    screen: number;
    overall: number;
  };
  storage: string;
  ram: string;
  condition: 'ممتاز' | 'جيد جداً' | 'جيد';
  grade: 'A+' | 'A' | 'B+' | 'B';
  color: string;
  warranty: string;
  featured: boolean;
  inStock: boolean;
  refurbishedDetails: {
    batteryReplaced: boolean;
    screenReplaced: boolean;
    inspectionPoints: number;
    refurbishedDate: string;
    certifiedBy: string;
  };
  whatWasRefurbished: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 14 Pro Max',
    brand: 'Apple',
    model: 'iPhone 14 Pro Max',
    price: 3299,
    originalPrice: 5499,
    discount: 40,
    image: 'https://images.unsplash.com/photo-1661534894578-6e66ef182103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZ1cmJpc2hlZCUyMGlwaG9uZSUyMHByZW1pdW0lMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzczMjM1MzczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    healthScore: {
      battery: 95,
      screen: 98,
      overall: 96,
    },
    storage: '256GB',
    ram: '6GB',
    condition: 'ممتاز',
    grade: 'A+',
    color: 'أسود فاخر',
    warranty: 'ضمان سنة',
    featured: true,
    inStock: true,
    refurbishedDetails: {
      batteryReplaced: true,
      screenReplaced: false,
      inspectionPoints: 52,
      refurbishedDate: 'فبراير 2026',
      certifiedBy: 'فريق SAHRAA المعتمد',
    },
    whatWasRefurbished: [
      'استبدال البطارية بأخرى أصلية 100%',
      'تنظيف عميق للدوائر الداخلية',
      'فحص وإصلاح جميع الأزرار',
      'تلميع الهيكل الخارجي',
      'تحديث النظام لآخر إصدار',
      'اختبار الكاميرات والشاشة',
    ],
  },
  {
    id: '2',
    name: 'Samsung Galaxy S23 Ultra',
    brand: 'Samsung',
    model: 'S23 Ultra',
    price: 2899,
    originalPrice: 4999,
    discount: 42,
    image: 'https://images.unsplash.com/photo-1696041756125-257354c459a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZ1cmJpc2hlZCUyMHNhbXN1bmclMjBwaG9uZSUyMHdoaXRlfGVufDF8fHx8MTc3MzIzNTM3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    healthScore: {
      battery: 92,
      screen: 95,
      overall: 93,
    },
    storage: '512GB',
    ram: '12GB',
    condition: 'ممتاز',
    grade: 'A',
    color: 'أخضر فانتوم',
    warranty: 'ضمان سنة',
    featured: true,
    inStock: true,
    refurbishedDetails: {
      batteryReplaced: true,
      screenReplaced: true,
      inspectionPoints: 52,
      refurbishedDate: 'مارس 2026',
      certifiedBy: 'فريق SAHRAA المعتمد',
    },
    whatWasRefurbished: [
      'استبدال الشاشة بأخرى أصلية',
      'استبدال البطارية الأصلية',
      'تنظيف شامل للمكونات',
      'فحص منافذ الشحن والسماعات',
      'إصلاح الخدوش الخارجية',
      'معايرة القلم الإلكتروني S-Pen',
    ],
  },
  {
    id: '3',
    name: 'iPhone 13 Pro',
    brand: 'Apple',
    model: 'iPhone 13 Pro',
    price: 2499,
    originalPrice: 4299,
    discount: 42,
    image: 'https://images.unsplash.com/photo-1704699175212-117f10d5b3b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwc2NyZWVuJTIwZGlzcGxheXxlbnwxfHx8fDE3NzMyMjA4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    healthScore: {
      battery: 88,
      screen: 92,
      overall: 90,
    },
    storage: '128GB',
    ram: '6GB',
    condition: 'جيد جداً',
    grade: 'B+',
    color: 'أزرق سييرا',
    warranty: 'ضمان 6 أشهر',
    featured: false,
    inStock: true,
    refurbishedDetails: {
      batteryReplaced: false,
      screenReplaced: false,
      inspectionPoints: 52,
      refurbishedDate: 'يناير 2026',
      certifiedBy: 'فريق SAHRAA المعتمد',
    },
    whatWasRefurbished: [
      'تنظيف داخلي شامل',
      'فحص جميع الوظائف',
      'تلميع الهيكل',
      'اختبار الكاميرا الثلاثية',
      'فحص Face ID',
    ],
  },
  {
    id: '4',
    name: 'Samsung Galaxy S22',
    brand: 'Samsung',
    model: 'S22',
    price: 1799,
    originalPrice: 3499,
    discount: 49,
    image: 'https://images.unsplash.com/photo-1758348844306-5a0ba556db03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc21hcnRwaG9uZSUyMGNhbWVyYSUyMGNsb3NlLXVwfGVufDF8fHx8MTc3MzIzNTM3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    healthScore: {
      battery: 85,
      screen: 90,
      overall: 87,
    },
    storage: '256GB',
    ram: '8GB',
    condition: 'جيد جداً',
    grade: 'B',
    color: 'أبيض فانتوم',
    warranty: 'ضمان 6 أشهر',
    featured: false,
    inStock: true,
    refurbishedDetails: {
      batteryReplaced: true,
      screenReplaced: false,
      inspectionPoints: 52,
      refurbishedDate: 'ديسمبر 2025',
      certifiedBy: 'فريق SAHRAA المعتمد',
    },
    whatWasRefurbished: [
      'استبدال البطارية',
      'تنظيف عميق',
      'فحص الكاميرات',
      'معايرة الشاشة',
    ],
  },
  {
    id: '5',
    name: 'iPhone 12',
    brand: 'Apple',
    model: 'iPhone 12',
    price: 1899,
    originalPrice: 3299,
    discount: 42,
    image: 'https://images.unsplash.com/photo-1592919347498-69564e361791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwaW50ZXJuYWwlMjBjaXJjdWl0JTIwYm9hcmQlMjB0ZWNofGVufDF8fHx8MTc3MzIzNTM3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    healthScore: {
      battery: 83,
      screen: 88,
      overall: 85,
    },
    storage: '128GB',
    ram: '4GB',
    condition: 'جيد',
    grade: 'B',
    color: 'أحمر',
    warranty: 'ضمان 3 أشهر',
    featured: false,
    inStock: true,
    refurbishedDetails: {
      batteryReplaced: false,
      screenReplaced: false,
      inspectionPoints: 52,
      refurbishedDate: 'نوفمبر 2025',
      certifiedBy: 'فريق SAHRAA المعتمد',
    },
    whatWasRefurbished: [
      'تنظيف شامل',
      'فحص الوظائف',
      'تحديث النظام',
    ],
  },
];