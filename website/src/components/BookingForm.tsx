import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { 
  ArrowRight, 
  Smartphone, 
  User, 
  Phone, 
  MapPin, 
  Calendar,
  Clock,
  MessageSquare,
  CheckCircle2,
  RefreshCw,
  Shield,
  Award
} from 'lucide-react';

export function BookingForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    deviceType: '',
    brand: '',
    model: '',
    issue: '',
    fullName: '',
    phoneNumber: '',
    city: '',
    address: '',
    preferredDate: '',
    preferredTime: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const deviceTypes = ['iPhone', 'Samsung', 'Huawei', 'Xiaomi', 'Oppo', 'Vivo', 'أخرى'];
  const issues = [
    'تجديد كامل',
    'استبدال البطارية',
    'إصلاح الشاشة',
    'تحديث النظام',
    'فحص شامل',
    'صيانة عامة'
  ];
  const cities = ['الرياض', 'جدة', 'الدمام', 'مكة', 'المدينة', 'الطائف', 'تبوك', 'أخرى'];
  const timeSlots = ['9:00 ص - 12:00 م', '12:00 م - 3:00 م', '3:00 م - 6:00 م', '6:00 م - 9:00 م'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // محاكاة إرسال البيانات
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);

    // إعادة التوجيه بعد 3 ثواني
    setTimeout(() => {
      navigate('/orders');
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-white flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white border border-gray-200 rounded-3xl p-8 shadow-2xl text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="text-white" size={40} />
          </div>
          
          <h2 className="text-2xl font-black text-gray-900 mb-2">تم الحجز بنجاح!</h2>
          <p className="text-gray-600 mb-6">
            شكراً لك! سيتواصل معك فريقنا خلال 24 ساعة لتأكيد موعد الخدمة
          </p>

          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100/50 rounded-2xl p-4 mb-6">
            <div className="text-sm text-cyan-700 font-medium mb-1">رقم الحجز</div>
            <div className="text-2xl font-black text-cyan-600">
              #{Math.floor(Math.random() * 90000) + 10000}
            </div>
          </div>

          <p className="text-sm text-gray-500">
            جاري التحويل إلى صفحة طلباتك...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-200/50">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors"
            >
              <ArrowRight size={20} />
            </button>
            
            <div>
              <h1 className="text-lg font-bold text-gray-900">احجز خدمة التجديد</h1>
              <p className="text-xs text-gray-500">املأ البيانات وسنتواصل معك</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-md mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-6 shadow-2xl mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw size={20} className="text-cyan-400" />
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              خدمة احترافية
            </span>
          </div>
          
          <h2 className="text-xl font-black text-white mb-4">
            احجز موعدك الآن
          </h2>

          <div className="grid grid-cols-3 gap-3">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <Shield className="text-cyan-400 mx-auto mb-1" size={20} />
              <div className="text-[10px] text-gray-300">ضمان شامل</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <RefreshCw className="text-emerald-400 mx-auto mb-1" size={20} />
              <div className="text-[10px] text-gray-300">قطع أصلية</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <Award className="text-amber-400 mx-auto mb-1" size={20} />
              <div className="text-[10px] text-gray-300">فريق محترف</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Booking Form */}
      <section className="max-w-md mx-auto px-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Device Information */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="text-cyan-600" size={20} />
              <h3 className="text-lg font-bold text-gray-900">معلومات الجهاز</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  نوع الجهاز <span className="text-red-500">*</span>
                </label>
                <select
                  name="deviceType"
                  value={formData.deviceType}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                >
                  <option value="">اختر نوع الجهاز</option>
                  {deviceTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  الموديل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  required
                  placeholder="مثال: iPhone 13 Pro Max"
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  الخدمة المطلوبة <span className="text-red-500">*</span>
                </label>
                <select
                  name="issue"
                  value={formData.issue}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                >
                  <option value="">اختر الخدمة</option>
                  {issues.map(issue => (
                    <option key={issue} value={issue}>{issue}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <User className="text-cyan-600" size={20} />
              <h3 className="text-lg font-bold text-gray-900">معلوماتك الشخصية</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  الاسم الكامل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="أدخل اسمك الكامل"
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  رقم الجوال <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                    placeholder="05xxxxxxxx"
                    className="w-full h-12 pr-12 pl-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Location Information */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="text-cyan-600" size={20} />
              <h3 className="text-lg font-bold text-gray-900">معلومات التوصيل</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  المدينة <span className="text-red-500">*</span>
                </label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                >
                  <option value="">اختر المدينة</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  العنوان بالتفصيل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="الحي، الشارع، رقم المبنى"
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Appointment Information */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="text-cyan-600" size={20} />
              <h3 className="text-lg font-bold text-gray-900">موعد مفضل</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  التاريخ المفضل <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  الوقت المفضل <span className="text-red-500">*</span>
                </label>
                <select
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all"
                >
                  <option value="">اختر الوقت المفضل</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="text-cyan-600" size={20} />
              <h3 className="text-lg font-bold text-gray-900">ملاحظات إضافية</h3>
            </div>

            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="أي تفاصيل إضافية تود إضافتها..."
              rows={4}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/30 transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 -mx-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-br from-cyan-500 to-cyan-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:from-cyan-600 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw size={22} className="animate-spin" />
                  <span>جاري إرسال الطلب...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={22} />
                  <span>تأكيد الحجز</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
