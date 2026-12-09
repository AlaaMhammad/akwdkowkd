import { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router';
import { ArrowRight, User, Phone, MapPin, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export function OrderForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const customizations = location.state?.customizations;
  const totalPrice = location.state?.totalPrice;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكن إرسال البيانات للخادم
    navigate('/tracking');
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
            <h1 className="font-bold text-white">إتمام الطلب</h1>
            <p className="text-xs text-gray-400">أدخل بياناتك للتواصل</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6">
        {/* Price Summary */}
        {totalPrice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-6"
          >
            <div className="text-center">
              <div className="text-sm text-gray-400 mb-2">الإجمالي</div>
              <div className="text-3xl font-bold text-white">{totalPrice.toLocaleString()} ريال</div>
            </div>
          </motion.div>
        )}

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            <User size={16} className="inline ml-2" />
            الاسم الكامل
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="أدخل اسمك"
            className="w-full h-14 px-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            <Phone size={16} className="inline ml-2" />
            رقم الهاتف
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="05XXXXXXXX"
            className="w-full h-14 px-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500"
            required
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            <MapPin size={16} className="inline ml-2" />
            الموقع / المدينة
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="الرياض، جدة، الدمام..."
            className="w-full h-14 px-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500"
            required
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            <MessageSquare size={16} className="inline ml-2" />
            ملاحظات إضافية (اختياري)
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="أي تفاصيل أو طلبات خاصة..."
            rows={4}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 resize-none"
          />
        </div>

        {/* Info */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-2">📞 سنتواصل معك</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            سيتم التواصل معك خلال 24 ساعة لتأكيد الطلب وتحديد موعد التسليم.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all"
        >
          تأكيد الطلب
        </button>
      </form>
    </div>
  );
}
