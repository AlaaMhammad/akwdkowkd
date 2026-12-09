import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router';
import { ArrowRight } from 'lucide-react';

export function CaseDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [sliderPosition, setSliderPosition] = useState(50);

  const caseData = {
    before: 'https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    after: 'https://images.unsplash.com/photo-1773236321529-fe13541e95f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBnbG9zc3klMjBzaGluZSUyMHJlZmxlY3Rpb258ZW58MXx8fHwxNzc0NDU2NDcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'باقة احترافية',
    duration: '3 ساعات',
    description: 'تلميع كامل للجسم الخارجي مع معالجة الخدوش وحماية السيراميك',
    services: [
      'غسيل خارجي وداخلي شامل',
      'إزالة الخدوش السطحية',
      'تلميع بالمرحلتين',
      'طبقة حماية سيراميك',
      'تنظيف الجنوط والإطارات',
      'تلميع الزجاج والمرايا',
    ],
  };

  return (
    <div className="min-h-screen bg-white pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg border-b border-gray-200/50">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowRight size={24} />
          </button>
          <div>
            <h1 className="font-semibold text-gray-900">تفاصيل الحالة</h1>
            <p className="text-xs text-gray-500">#{id}</p>
          </div>
        </div>
      </div>

      {/* Before/After Slider */}
      <div className="px-6 py-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative h-96 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* After Image */}
          <div className="absolute inset-0">
            <img
              src={caseData.after}
              alt="بعد التلميع"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-cyan-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
              بعد التلميع
            </div>
          </div>

          {/* Before Image */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img
              src={caseData.before}
              alt="قبل التلميع"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-gray-700 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
              قبل التلميع
            </div>
          </div>

          {/* Slider */}
          <div className="absolute inset-0 flex items-center">
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="w-full cursor-ew-resize opacity-0"
            />
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
              style={{ right: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center">
                <div className="flex gap-1">
                  <div className="w-0.5 h-4 bg-gray-400"></div>
                  <div className="w-0.5 h-4 bg-gray-400"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Details */}
      <div className="px-6 pb-8">
        {/* Info Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-2xl p-4">
            <div className="text-xs text-gray-500 mb-1">نوع الباقة</div>
            <div className="font-semibold text-gray-900">{caseData.type}</div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4">
            <div className="text-xs text-gray-500 mb-1">المدة الزمنية</div>
            <div className="font-semibold text-gray-900">{caseData.duration}</div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">الوصف</h3>
          <p className="text-gray-600 leading-relaxed">{caseData.description}</p>
        </div>

        {/* Services List */}
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-3">الخدمات المقدمة</h3>
          <div className="space-y-2">
            {caseData.services.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-gray-50 rounded-xl p-3"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-600"></div>
                <span className="text-sm text-gray-700">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate('/packages')}
          className="w-full bg-gradient-to-l from-cyan-500 to-cyan-600 text-white py-4 rounded-2xl font-semibold shadow-lg"
        >
          احجز نفس الباقة
        </button>
      </div>
    </div>
  );
}