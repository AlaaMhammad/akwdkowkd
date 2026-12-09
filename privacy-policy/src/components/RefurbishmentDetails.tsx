import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Calendar, Award } from 'lucide-react';
import { Product } from '../lib/products';

interface RefurbishmentDetailsProps {
  product: Product;
}

export function RefurbishmentDetails({ product }: RefurbishmentDetailsProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-6 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
          <CheckCircle2 className="text-white" size={20} />
        </div>
        <h3 className="text-lg font-bold text-gray-900">تفاصيل التجديد</h3>
      </div>

      {/* Refurbishment Info */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-emerald-600" />
            <span className="text-sm font-medium text-gray-900">تاريخ التجديد</span>
          </div>
          <span className="text-sm font-bold text-emerald-600">{product.refurbishedDetails.refurbishedDate}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-cyan-50 rounded-xl">
          <div className="flex items-center gap-2">
            <Award size={18} className="text-cyan-600" />
            <span className="text-sm font-medium text-gray-900">معتمد من</span>
          </div>
          <span className="text-sm font-bold text-cyan-600">{product.refurbishedDetails.certifiedBy}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-purple-600" />
            <span className="text-sm font-medium text-gray-900">نقاط الفحص</span>
          </div>
          <span className="text-sm font-bold text-purple-600">{product.refurbishedDetails.inspectionPoints}+ نقطة</span>
        </div>
      </div>

      {/* Components Replaced */}
      <div className="mb-4">
        <h4 className="text-sm font-bold text-gray-900 mb-3">القطع المُستبدلة</h4>
        <div className="grid grid-cols-2 gap-2">
          <div className={`flex items-center gap-2 p-2 rounded-lg ${
            product.refurbishedDetails.batteryReplaced 
              ? 'bg-emerald-50 border border-emerald-200' 
              : 'bg-gray-50 border border-gray-200'
          }`}>
            {product.refurbishedDetails.batteryReplaced ? (
              <CheckCircle2 size={16} className="text-emerald-600" />
            ) : (
              <XCircle size={16} className="text-gray-400" />
            )}
            <span className={`text-xs font-medium ${
              product.refurbishedDetails.batteryReplaced ? 'text-emerald-700' : 'text-gray-600'
            }`}>
              البطارية
            </span>
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-lg ${
            product.refurbishedDetails.screenReplaced 
              ? 'bg-emerald-50 border border-emerald-200' 
              : 'bg-gray-50 border border-gray-200'
          }`}>
            {product.refurbishedDetails.screenReplaced ? (
              <CheckCircle2 size={16} className="text-emerald-600" />
            ) : (
              <XCircle size={16} className="text-gray-400" />
            )}
            <span className={`text-xs font-medium ${
              product.refurbishedDetails.screenReplaced ? 'text-emerald-700' : 'text-gray-600'
            }`}>
              الشاشة
            </span>
          </div>
        </div>
      </div>

      {/* What Was Done */}
      <div>
        <h4 className="text-sm font-bold text-gray-900 mb-3">ما تم عمله في التجديد</h4>
        <div className="space-y-2">
          {product.whatWasRefurbished.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-2 text-sm"
            >
              <CheckCircle2 size={16} className="text-cyan-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700 leading-relaxed">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
