import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';

export function Customize() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [customizations, setCustomizations] = useState({
    storage: 0, // 0 = default, 1 = +500GB, 2 = +1TB
    rgb: false,
    cooling: false, // upgrade cooling
  });

  const storagePrices = [0, 300, 500];
  const rgbPrice = 200;
  const coolingPrice = 400;

  const basePrice = id === 'budget' ? 3500 : id === 'mid' ? 6500 : 12000;

  const calculateTotal = () => {
    let total = basePrice;
    total += storagePrices[customizations.storage];
    if (customizations.rgb) total += rgbPrice;
    if (customizations.cooling) total += coolingPrice;
    return total;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <ArrowRight size={24} />
          </button>
          <div>
            <h1 className="font-bold text-white">تخصيص الجهاز</h1>
            <p className="text-xs text-gray-400">أضف الترقيات التي تريدها</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Price Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-300">السعر الأساسي</span>
            <span className="text-white font-medium">{basePrice.toLocaleString()} ريال</span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-300">الإضافات</span>
            <span className="text-violet-400 font-medium">
              +{(calculateTotal() - basePrice).toLocaleString()} ريال
            </span>
          </div>
          <div className="h-px bg-gray-700 mb-4"></div>
          <div className="flex items-center justify-between">
            <span className="text-white font-bold text-lg">الإجمالي</span>
            <span className="text-2xl font-bold text-white">{calculateTotal().toLocaleString()} ريال</span>
          </div>
        </motion.div>

        {/* Storage Options */}
        <div className="space-y-3">
          <h2 className="text-white font-bold">التخزين الإضافي</h2>
          
          <div className="space-y-3">
            {[
              { label: 'التخزين الافتراضي', value: 0, price: 0 },
              { label: 'إضافة 500GB', value: 1, price: 300 },
              { label: 'إضافة 1TB', value: 2, price: 500 },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setCustomizations({ ...customizations, storage: option.value })}
                className={`w-full bg-gray-900 border rounded-2xl p-5 text-right transition-all ${
                  customizations.storage === option.value
                    ? 'border-violet-500 bg-violet-900/20'
                    : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium mb-1">{option.label}</div>
                    {option.price > 0 && (
                      <div className="text-sm text-violet-400">+{option.price} ريال</div>
                    )}
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 ${
                    customizations.storage === option.value
                      ? 'border-violet-500 bg-violet-500'
                      : 'border-gray-600'
                  } flex items-center justify-center`}>
                    {customizations.storage === option.value && (
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* RGB Upgrade */}
        <div className="space-y-3">
          <h2 className="text-white font-bold">إضاءة RGB متقدمة</h2>
          
          <button
            onClick={() => setCustomizations({ ...customizations, rgb: !customizations.rgb })}
            className={`w-full bg-gray-900 border rounded-2xl p-5 transition-all ${
              customizations.rgb
                ? 'border-violet-500 bg-violet-900/20'
                : 'border-gray-800 hover:border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-right">
                <div className="text-white font-medium mb-1">إضاءة RGB احترافية</div>
                <div className="text-sm text-gray-400 mb-2">مراوح RGB + شريط LED داخلي</div>
                <div className="text-sm text-violet-400">+{rgbPrice} ريال</div>
              </div>
              <div className={`w-14 h-8 rounded-full transition-all ${
                customizations.rgb ? 'bg-violet-500' : 'bg-gray-700'
              } relative`}>
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                  customizations.rgb ? 'right-1' : 'left-1'
                }`}></div>
              </div>
            </div>
          </button>
        </div>

        {/* Cooling Upgrade */}
        <div className="space-y-3">
          <h2 className="text-white font-bold">ترقية التبريد</h2>
          
          <button
            onClick={() => setCustomizations({ ...customizations, cooling: !customizations.cooling })}
            className={`w-full bg-gray-900 border rounded-2xl p-5 transition-all ${
              customizations.cooling
                ? 'border-violet-500 bg-violet-900/20'
                : 'border-gray-800 hover:border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-right">
                <div className="text-white font-medium mb-1">تبريد مائي متقدم</div>
                <div className="text-sm text-gray-400 mb-2">أداء حراري أفضل + صوت أقل</div>
                <div className="text-sm text-violet-400">+{coolingPrice} ريال</div>
              </div>
              <div className={`w-14 h-8 rounded-full transition-all ${
                customizations.cooling ? 'bg-violet-500' : 'bg-gray-700'
              } relative`}>
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                  customizations.cooling ? 'right-1' : 'left-1'
                }`}></div>
              </div>
            </div>
          </button>
        </div>

        {/* Info */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-2">💡 معلومة</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            جميع الترقيات اختيارية. الجهاز الأساسي يأتي بمواصفات ممتازة ويمكنك ترقيته لاحقاً.
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate(`/order/${id}`, { state: { customizations, totalPrice: calculateTotal() } })}
          className="w-full bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all"
        >
          متابعة الطلب ({calculateTotal().toLocaleString()} ريال)
        </button>
      </div>
    </div>
  );
}
