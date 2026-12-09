export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  features: string[];
  popular: boolean;
  category: 'تجديد' | 'إصلاح' | 'صيانة' | 'ترقية';
  icon: string;
}

export const services: Service[] = [
  {
    id: '1',
    name: 'تجديد شامل للجهاز',
    description: 'إعادة تهيئة كاملة للجهاز مع فحص 52 نقطة واستبدال جميع القطع التالفة',
    price: 450,
    duration: '3-5 أيام',
    image: 'https://images.unsplash.com/photo-1769763227060-726b7b926bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMHJlcGFpciUyMHRlY2huaWNpYW4lMjB0b29sc3xlbnwxfHx8fDE3NzMyMzY5MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'فحص شامل 52 نقطة',
      'استبدال البطارية (إذا لزم الأمر)',
      'تنظيف عميق للدوائر',
      'فحص وإصلاح جميع الأزرار',
      'تلميع الهيكل الخارجي',
      'تحديث النظام',
      'اختبار نهائي',
      'ضمان 6 أشهر',
    ],
    popular: true,
    category: 'تجديد',
    icon: 'RefreshCw',
  },
  {
    id: '2',
    name: 'استبدال البطارية الأصلية',
    description: 'تركيب بطارية أصلية 100% مع فحص صحة البطارية والأداء',
    price: 250,
    duration: '1-2 أيام',
    image: 'https://images.unsplash.com/photo-1759294643364-2173070a3b1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXR0ZXJ5JTIwcmVwbGFjZW1lbnQlMjBzZXJ2aWNlfGVufDF8fHx8MTc3MzIzNjkxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'بطارية أصلية 100%',
      'فحص دوائر الشحن',
      'معايرة البطارية',
      'اختبار الأداء',
      'ضمان 3 أشهر على البطارية',
    ],
    popular: true,
    category: 'إصلاح',
    icon: 'Battery',
  },
  {
    id: '3',
    name: 'إصلاح واستبدال الشاشة',
    description: 'استبدال الشاشة بأخرى أصلية مع معايرة اللمس والألوان',
    price: 600,
    duration: '2-3 أيام',
    image: 'https://images.unsplash.com/photo-1731391747600-4d0f478b2184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3JlZW4lMjByZXBhaXIlMjBzbWFydHBob25lfGVufDF8fHx8MTc3MzIzNjkxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'شاشة أصلية',
      'معايرة اللمس',
      'معايرة الألوان',
      'فحص Face ID / Touch ID',
      'ضمان 3 أشهر على الشاشة',
    ],
    popular: false,
    category: 'إصلاح',
    icon: 'Smartphone',
  },
  {
    id: '4',
    name: 'فحص الجودة الكامل',
    description: 'فحص احترافي 52 نقطة لتحديد جميع المشاكل وتقرير مفصل',
    price: 150,
    duration: '1 يوم',
    image: 'https://images.unsplash.com/photo-1642229407671-7ec2ba313386?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFsaXR5JTIwaW5zcGVjdGlvbiUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc3MzIzNjkxOHww&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'فحص 52 نقطة',
      'تقرير Health Score',
      'تقييم البطارية والشاشة',
      'فحص الكاميرات',
      'فحص الأزرار والمنافذ',
      'تقرير مفصل PDF',
    ],
    popular: true,
    category: 'صيانة',
    icon: 'ClipboardCheck',
  },
  {
    id: '5',
    name: 'تنظيف وصيانة دورية',
    description: 'تنظيف عميق للدوائر الداخلية وصيانة شاملة للجهاز',
    price: 180,
    duration: '1-2 أيام',
    image: 'https://images.unsplash.com/photo-1768329234226-b95332271b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbmluZyUyMGVsZWN0cm9uaWNzJTIwc2VydmljZXxlbnwxfHx8fDE3NzMyMzY5MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'تنظيف عميق للدوائر',
      'إزالة الغبار والشوائب',
      'تنظيف منافذ الشحن',
      'تنظيف السماعات',
      'تلميع الهيكل',
      'فحص عام',
    ],
    popular: false,
    category: 'صيانة',
    icon: 'Sparkles',
  },
  {
    id: '6',
    name: 'نقل البيانات والنسخ الاحتياطي',
    description: 'نقل جميع بياناتك بأمان مع نسخة احتياطية كاملة',
    price: 120,
    duration: '1 يوم',
    image: 'https://images.unsplash.com/photo-1587401048173-456fe247f0ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwcmVjb3ZlcnklMjBiYWNrdXB8ZW58MXx8fHwxNzczMjM2OTE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'نقل جميع البيانات',
      'نسخ احتياطي كامل',
      'تشفير آمن',
      'نقل الصور والفيديوهات',
      'نقل جهات الاتصال',
      'نقل التطبيقات',
    ],
    popular: false,
    category: 'ترقية',
    icon: 'HardDrive',
  },
];
