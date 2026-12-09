import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowRight, MapPin, Phone, User, Calendar, Clock } from 'lucide-react';

export function QuickBooking() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPackage = location.state?.package || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    date: '',
    time: '',
    package: selectedPackage,
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      navigate('/profile');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-10 h-10 border-4 border-cyan-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">تم الحجز بنجاح</h2>
          <p className="text-gray-600">سيتم التواصل معك قريبًا</p>
        </motion.div>
      </div>
    );
  }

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
          <h1 className="font-semibold text-gray-900">حجز سريع</h1>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 py-8 space-y-5">
        {/* Package Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            اختر الباقة
          </label>
          <select
            value={formData.package}
            onChange={(e) => setFormData({ ...formData, package: e.target.value })}
            className="w-full h-14 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
            required
          >
            <option value="">اختر الباقة</option>
            <option value="باقة سريعة">باقة سريعة - 150 ريال</option>
            <option value="باقة متوسطة">باقة متوسطة - 300 ريال</option>
            <option value="باقة احترافية">باقة احترافية - 500 ريال</option>
          </select>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <User size={16} className="inline ml-2" />
            الاسم الكامل
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="أدخل اسمك الكامل"
            className="w-full h-14 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Phone size={16} className="inline ml-2" />
            رقم الهاتف
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="05XXXXXXXX"
            className="w-full h-14 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
            required
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar size={16} className="inline ml-2" />
            التاريخ المفضل
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full h-14 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
            required
          />
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Clock size={16} className="inline ml-2" />
            الوقت المفضل
          </label>
          <select
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full h-14 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
            required
          >
            <option value="">اختر الوقت</option>
            <option value="08:00">08:00 صباحًا</option>
            <option value="10:00">10:00 صباحًا</option>
            <option value="12:00">12:00 ظهرًا</option>
            <option value="14:00">02:00 مساءً</option>
            <option value="16:00">04:00 مساءً</option>
            <option value="18:00">06:00 مساءً</option>
          </select>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin size={16} className="inline ml-2" />
            العنوان
          </label>
          <textarea
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="أدخل عنوانك بالتفصيل"
            rows={3}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 resize-none"
            required
          />
        </div>

        {/* Info Box */}
        <div className="bg-cyan-50 rounded-2xl p-4 border border-cyan-100">
          <p className="text-sm text-cyan-900 leading-relaxed">
            سيتم التواصل معك خلال 24 ساعة لتأكيد الموعد
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-l from-cyan-500 to-cyan-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          تأكيد الحجز
        </button>
      </form>
    </div>
  );
}