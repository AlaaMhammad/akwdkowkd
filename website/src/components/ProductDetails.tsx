import { useState } from 'react';
import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router';
import { 
  ArrowRight, 
  Heart, 
  ShoppingCart, 
  Sparkles,
  Shield,
  Truck,
  RefreshCw,
  Check,
  Battery,
  Smartphone,
  Cpu,
  HardDrive,
  Award,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { products } from '../lib/products';
import { HealthScore } from './HealthScore';
import { RefurbishmentDetails } from './RefurbishmentDetails';

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-200/50">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors"
            >
              <ArrowRight size={20} />
            </button>
            
            <h1 className="text-lg font-bold text-gray-900">تفاصيل الجهاز المُجدد</h1>
            
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isWishlisted 
                  ? 'bg-red-50 text-red-500' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </header>

      {/* Product Image */}
      <section className="max-w-md mx-auto px-4 py-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl overflow-hidden shadow-xl aspect-square"
        >
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          
          {/* Grade Badge */}
          <div className="absolute top-4 right-4">
            <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
              Grade {product.grade}
            </div>
          </div>

          {/* Refurbished Badge */}
          <div className="absolute top-4 left-4">
            <div className="bg-emerald-500 text-white text-xs font-bold px-3 py-2 rounded-full shadow-lg flex items-center gap-1.5">
              <RefreshCw size={14} />
              <span>جهاز مُجدد</span>
            </div>
          </div>
          
          {/* Condition Badge */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl text-center shadow-lg">
              <div className="text-xs text-gray-600 mb-0.5">الحالة</div>
              <div className="text-sm font-bold text-gray-900">{product.condition}</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Product Info */}
      <section className="max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Brand & Name */}
          <div className="mb-4">
            <div className="text-sm text-gray-500 font-medium mb-1">{product.brand}</div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>{product.storage}</span>
              <span>•</span>
              <span>{product.ram} RAM</span>
              <span>•</span>
              <span>{product.color}</span>
            </div>
          </div>

          {/* Price */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-5 mb-6 shadow-xl">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-sm text-gray-400 mb-1">السعر الأصلي</div>
                <div className="text-lg text-gray-500 line-through">{product.originalPrice} ر.س</div>
              </div>
              <div className="text-left">
                <div className="text-sm text-cyan-400 mb-1">السعر الحالي</div>
                <div className="text-3xl font-black text-white">{product.price} ر.س</div>
              </div>
            </div>
          </div>

          {/* Health Score Section */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-cyan-500" size={20} />
              <h3 className="text-lg font-bold text-gray-900">تقرير الحالة الصحية</h3>
            </div>
            
            <div className="flex items-center justify-around mb-4">
              <HealthScore 
                score={product.healthScore.battery} 
                label="البطارية" 
                size="lg" 
              />
              <div className="w-px h-24 bg-gray-200" />
              <HealthScore 
                score={product.healthScore.screen} 
                label="الشاشة" 
                size="lg" 
              />
            </div>
            
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100/50 rounded-2xl p-4 text-center border border-cyan-200/50">
              <div className="text-xs text-cyan-700 font-medium mb-1">التقييم الشامل</div>
              <div className="text-3xl font-black text-cyan-600 mb-1">{product.healthScore.overall}%</div>
              <div className="text-xs text-cyan-700">جودة استثنائية</div>
            </div>
          </div>

          {/* Specifications */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">المواصفات التقنية</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <HardDrive className="text-cyan-600" size={20} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-500">السعة التخزينية</div>
                  <div className="text-sm font-bold text-gray-900">{product.storage}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Cpu className="text-emerald-600" size={20} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-500">ذاكرة الوصول العشوائي</div>
                  <div className="text-sm font-bold text-gray-900">{product.ram}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Smartphone className="text-purple-600" size={20} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-500">الموديل</div>
                  <div className="text-sm font-bold text-gray-900">{product.model}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Battery className="text-amber-600" size={20} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-500">صحة البطارية</div>
                  <div className="text-sm font-bold text-gray-900">{product.healthScore.battery}% - ممتازة</div>
                </div>
              </div>
            </div>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-3 text-center shadow-sm">
              <Shield className="text-cyan-600 mx-auto mb-2" size={24} />
              <div className="text-[10px] font-semibold text-gray-900 mb-0.5">{product.warranty}</div>
              <div className="text-[9px] text-gray-500">شامل</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-3 text-center shadow-sm">
              <Truck className="text-emerald-600 mx-auto mb-2" size={24} />
              <div className="text-[10px] font-semibold text-gray-900 mb-0.5">شحن مجاني</div>
              <div className="text-[9px] text-gray-500">2-3 أيام</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-3 text-center shadow-sm">
              <RefreshCw className="text-purple-600 mx-auto mb-2" size={24} />
              <div className="text-[10px] font-semibold text-gray-900 mb-0.5">استرجاع</div>
              <div className="text-[9px] text-gray-500">14 يوم</div>
            </div>
          </div>

          {/* What's Included */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">محتويات العلبة</h3>
            
            <div className="space-y-2">
              {['الجهاز المجدد', 'شاحن أصلي', 'سلك USB-C', 'دبوس SIM', 'كتيب الضمان'].map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 bg-cyan-100 rounded-full flex items-center justify-center">
                    <Check className="text-cyan-600" size={14} />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Refurbishment Details */}
          <RefurbishmentDetails product={product} />
        </motion.div>
      </section>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="max-w-md mx-auto px-4 py-4">
          <button className="w-full bg-gradient-to-br from-cyan-500 to-cyan-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:from-cyan-600 hover:to-cyan-700 transition-all flex items-center justify-center gap-2">
            <ShoppingCart size={22} />
            <span>احجز الجهاز المُجدد</span>
          </button>
        </div>
      </div>
    </div>
  );
}