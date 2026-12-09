import { motion } from 'motion/react';
import { 
  RefreshCw, 
  Battery, 
  Smartphone, 
  ClipboardCheck, 
  Sparkles, 
  HardDrive,
  Clock,
  CheckCircle2,
  ArrowLeft,
  Filter
} from 'lucide-react';
import { services } from '../lib/services';
import { useState } from 'react';
import { useNavigate } from 'react-router';

const iconMap = {
  RefreshCw,
  Battery,
  Smartphone,
  ClipboardCheck,
  Sparkles,
  HardDrive,
};

export function Services() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  
  const categories = ['الكل', 'تجديد', 'إصلاح', 'صيانة', 'ترقية'];
  
  const filteredServices = selectedCategory === 'الكل' 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-200/50">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-black text-gray-900 mb-1">الخدمات المقدمة</h1>
          <p className="text-sm text-gray-500">خدمات التجديد والصيانة الاحترافية</p>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="max-w-md mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-3xl p-6 shadow-xl"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <RefreshCw className="text-white" size={24} />
                <span className="text-white text-xs font-semibold uppercase tracking-wider">
                  SAHRAA Services
                </span>
              </div>
              <h2 className="text-2xl font-black text-white mb-2 leading-tight">
                خدمات تجديد
                <br />
                احترافية
              </h2>
              <p className="text-sm text-cyan-50">
                فريق متخصص وقطع أصلية 100%
              </p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <div className="text-2xl font-black text-white">52+</div>
              <div className="text-[10px] text-cyan-50">نقطة فحص</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section className="max-w-md mx-auto px-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-br from-cyan-500 to-cyan-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-cyan-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-md mx-auto px-4 pb-6">
        <div className="space-y-4">
          {filteredServices.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex gap-4 p-4">
                  {/* Service Image */}
                  <div className="relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {service.popular && (
                      <div className="absolute top-2 right-2">
                        <div className="bg-gradient-to-br from-amber-400 to-amber-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                          الأكثر طلباً
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Service Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 mb-1">
                      <div className="flex-shrink-0 w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                        <Icon className="text-cyan-600" size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 text-sm leading-tight mb-0.5 line-clamp-1">
                          {service.name}
                        </h3>
                        <div className="flex items-center gap-2 text-[10px] text-gray-500">
                          <span className="bg-gray-100 px-2 py-0.5 rounded-full">
                            {service.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 mb-2 line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-lg font-black text-gray-900">
                          {service.price} ر.س
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-gray-500">
                          <Clock size={10} />
                          <span>{service.duration}</span>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => navigate('/booking')}
                        className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:from-cyan-600 hover:to-cyan-700 transition-all shadow-md hover:shadow-lg flex items-center gap-1"
                      >
                        <span>احجز الآن</span>
                        <ArrowLeft size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Features Preview */}
                <div className="px-4 pb-4 pt-2 border-t border-gray-100">
                  <div className="flex flex-wrap gap-1.5">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-1 text-[10px] text-gray-600 bg-gray-50 px-2 py-1 rounded-lg"
                      >
                        <CheckCircle2 size={10} className="text-cyan-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <div className="text-[10px] text-cyan-600 font-semibold px-2 py-1">
                        +{service.features.length - 3} المزيد
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-md mx-auto px-4 py-6 mb-4">
        <h3 className="text-xl font-black text-gray-900 mb-4 text-center">لماذا خدماتنا؟</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-gray-200 rounded-2xl p-4 text-center shadow-sm">
            <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="text-cyan-600" size={24} />
            </div>
            <div className="text-xs font-bold text-gray-900 mb-1">قطع أصلية 100%</div>
            <div className="text-[10px] text-gray-500">ضمان الجودة</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 text-center shadow-sm">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <RefreshCw className="text-emerald-600" size={24} />
            </div>
            <div className="text-xs font-bold text-gray-900 mb-1">فريق محترف</div>
            <div className="text-[10px] text-gray-500">خبرة 10+ سنوات</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 text-center shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Clock className="text-purple-600" size={24} />
            </div>
            <div className="text-xs font-bold text-gray-900 mb-1">خدمة سريعة</div>
            <div className="text-[10px] text-gray-500">إنجاز احترافي</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 text-center shadow-sm">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Sparkles className="text-amber-600" size={24} />
            </div>
            <div className="text-xs font-bold text-gray-900 mb-1">ضمان شامل</div>
            <div className="text-[10px] text-gray-500">حتى 6 أشهر</div>
          </div>
        </div>
      </section>
    </div>
  );
}