import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Check } from 'lucide-react';

export function Packages() {
  const navigate = useNavigate();

  const packages = [
    {
      id: 1,
      name: 'باقة سريعة',
      duration: 'ساعة واحدة',
      price: '150 ريال',
      result: 'نظافة سريعة ولمعان أساسي',
      image: 'https://images.unsplash.com/photo-1761934658038-d0e6792378b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZXRhaWxpbmclMjBwb2xpc2glMjBjbGVhbnxlbnwxfHx8fDE3NzQ0NTY0NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'غسيل خارجي شامل',
        'تنظيف داخلي أساسي',
        'تلميع الجسم الخارجي',
        'تنظيف الإطارات',
      ],
    },
    {
      id: 2,
      name: 'باقة متوسطة',
      duration: 'ساعتان',
      price: '300 ريال',
      result: 'لمعان قوي وحماية متوسطة',
      image: 'https://images.unsplash.com/photo-1747867564879-a95aebc2f940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBjYXIlMjBtZXRhbGxpYyUyMHBhaW50fGVufDF8fHx8MTc3NDQ1NjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'كل مميزات الباقة السريعة',
        'تلميع بمرحلة واحدة',
        'تنظيف المحرك الخارجي',
        'طبقة حماية شمعية',
        'تلميع الجنوط',
      ],
      popular: true,
    },
    {
      id: 3,
      name: 'باقة احترافية',
      duration: '3 ساعات',
      price: '500 ريال',
      result: 'لمعان كالمرآة وحماية طويلة المدى',
      image: 'https://images.unsplash.com/photo-1773236321529-fe13541e95f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBnbG9zc3klMjBzaGluZSUyMHJlZmxlY3Rpb258ZW58MXx8fHwxNzc0NDU2NDcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'كل مميزات الباقة المتوسطة',
        'تلميع بمرحلتين',
        'معالجة الخدوش السطحية',
        'طبقة حماية سيراميك',
        'تلميع المصابيح',
        'تنظيف عميق للفرش',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-6 pb-8">
      {/* Header */}
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">اختر الباقة المناسبة</h1>
        <p className="text-sm text-gray-500">جميع الباقات تشمل خدمة متنقلة</p>
      </div>

      {/* Packages */}
      <div className="px-6 space-y-5">
        {packages.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative bg-white rounded-3xl shadow-lg overflow-hidden border-2 ${
              pkg.popular ? 'border-cyan-500' : 'border-gray-100'
            }`}
          >
            {/* Popular Badge */}
            {pkg.popular && (
              <div className="absolute top-4 left-4 bg-cyan-600 text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                الأكثر طلبًا
              </div>
            )}

            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 right-4 left-4">
                <h3 className="text-xl font-bold text-white mb-1">{pkg.name}</h3>
                <p className="text-sm text-white/90">{pkg.result}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Price & Duration */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                <div>
                  <div className="text-2xl font-bold text-gray-900">{pkg.price}</div>
                  <div className="text-xs text-gray-500">المدة: {pkg.duration}</div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2 mb-5">
                {pkg.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5">
                      <Check size={16} className="text-cyan-600" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={() => navigate('/booking', { state: { package: pkg.name } })}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  pkg.popular
                    ? 'bg-gradient-to-l from-cyan-500 to-cyan-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                احجز الآن
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Note */}
      <div className="px-6 mt-6">
        <div className="bg-cyan-50 rounded-2xl p-4 border border-cyan-100">
          <p className="text-sm text-cyan-900 text-center leading-relaxed">
            جميع الأسعار شاملة الخدمة المتنقلة في نطاق المدينة
          </p>
        </div>
      </div>
    </div>
  );
}