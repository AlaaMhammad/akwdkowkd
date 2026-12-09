export interface Order {
  id: string;
  serviceId: string;
  serviceName: string;
  deviceName: string;
  deviceImage: string;
  price: number;
  status: 'قيد الانتظار' | 'جاري العمل' | 'مكتمل' | 'ملغي';
  orderDate: string;
  completionDate?: string;
  trackingSteps: {
    step: string;
    completed: boolean;
    date?: string;
  }[];
}

export const orders: Order[] = [
  {
    id: 'ORD-2026-001',
    serviceId: '1',
    serviceName: 'تجديد شامل للجهاز',
    deviceName: 'iPhone 14 Pro Max',
    deviceImage: 'https://images.unsplash.com/photo-1661534894578-6e66ef182103?w=200',
    price: 450,
    status: 'جاري العمل',
    orderDate: '2026-03-08',
    trackingSteps: [
      { step: 'استلام الجهاز', completed: true, date: '2026-03-08' },
      { step: 'الفحص الأولي', completed: true, date: '2026-03-08' },
      { step: 'استبدال القطع', completed: true, date: '2026-03-09' },
      { step: 'التنظيف والتلميع', completed: false },
      { step: 'الاختبار النهائي', completed: false },
      { step: 'جاهز للتسليم', completed: false },
    ],
  },
  {
    id: 'ORD-2026-002',
    serviceId: '2',
    serviceName: 'استبدال البطارية الأصلية',
    deviceName: 'Samsung Galaxy S23 Ultra',
    deviceImage: 'https://images.unsplash.com/photo-1696041756125-257354c459a9?w=200',
    price: 250,
    status: 'مكتمل',
    orderDate: '2026-03-05',
    completionDate: '2026-03-07',
    trackingSteps: [
      { step: 'استلام الجهاز', completed: true, date: '2026-03-05' },
      { step: 'الفحص الأولي', completed: true, date: '2026-03-05' },
      { step: 'استبدال البطارية', completed: true, date: '2026-03-06' },
      { step: 'الاختبار النهائي', completed: true, date: '2026-03-06' },
      { step: 'جاهز للتسليم', completed: true, date: '2026-03-07' },
    ],
  },
  {
    id: 'ORD-2026-003',
    serviceId: '4',
    serviceName: 'فحص الجودة الكامل',
    deviceName: 'iPhone 13 Pro',
    deviceImage: 'https://images.unsplash.com/photo-1704699175212-117f10d5b3b4?w=200',
    price: 150,
    status: 'قيد الانتظار',
    orderDate: '2026-03-11',
    trackingSteps: [
      { step: 'استلام الجهاز', completed: true, date: '2026-03-11' },
      { step: 'الفحص الشامل', completed: false },
      { step: 'إعداد التقرير', completed: false },
      { step: 'جاهز للتسليم', completed: false },
    ],
  },
];
