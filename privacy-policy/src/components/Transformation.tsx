import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sparkles, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/408ec429dac05fbdec09f4d73f4d0f33891a00e6.png';

export function Transformation() {
  const navigate = useNavigate();
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-8">
      {/* Header */}
      <header className="px-6 py-6">
        <img src={logo} alt="GTKB SERVICES" className="w-40 h-auto mb-4" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">التحول المذهل</h1>
          <p className="text-sm text-gray-500">شاهد الفرق قبل وبعد</p>
        </div>
      </header>

      {/* Hero - Before/After Comparison */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="px-6 mb-8"
      >
        <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl">
          {/* After Image (Background) */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1773236321529-fe13541e95f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBnbG9zc3klMjBzaGluZSUyMHJlZmxlY3Rpb258ZW58MXx8fHwxNzc0NDU2NDcyfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="بعد التلميع"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-cyan-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
              بعد
            </div>
          </div>

          {/* Before Image (Sliding) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="قبل التلميع"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-gray-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
              قبل
            </div>
          </div>

          {/* Slider Control */}
          <div className="absolute inset-0 flex items-center">
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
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
        </div>

        {/* Main CTA */}
        <div className="mt-8 text-center space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">شاهد الفرق</h2>
          <p className="text-gray-600 max-w-xs mx-auto leading-relaxed">
            تحويل سيارتك من عادية إلى لامعة كالجديدة
          </p>
          
          <button
            onClick={() => navigate('/packages')}
            className="w-full bg-gradient-to-l from-cyan-500 to-cyan-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            احجز الآن
          </button>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="px-6 mb-8">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-cyan-600 mb-1">500+</div>
            <div className="text-xs text-gray-600">سيارة مُلمّعة</div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-cyan-600 mb-1">4.9</div>
            <div className="text-xs text-gray-600">تقييم العملاء</div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <div className="text-2xl font-bold text-cyan-600 mb-1">24/7</div>
            <div className="text-xs text-gray-600">خدمة متنقلة</div>
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div className="px-6 space-y-3 mb-8">
        <button
          onClick={() => navigate('/gallery')}
          className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-right hover:border-cyan-300 transition-all"
        >
          <div className="font-semibold text-gray-900 mb-1">معرض النتائج</div>
          <div className="text-sm text-gray-500">شاهد أعمالنا السابقة</div>
        </button>

        <button
          onClick={() => navigate('/experience')}
          className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-right hover:border-cyan-300 transition-all"
        >
          <div className="font-semibold text-gray-900 mb-1">تجارب العملاء</div>
          <div className="text-sm text-gray-500">اقرأ آراء عملائنا</div>
        </button>
      </div>
    </div>
  );
}