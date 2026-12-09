import { useState } from 'react';
import { ChevronRight, Camera } from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner@2.0.3';
import profileImage from 'figma:asset/f956e1a41fa93f1d422fab841a790204b5ac1201.png';

export function AccountSettings() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'انور احمد',
    email: 'demo@sahraacommerce.shop',
    phone: '+966 XX XXX XXXX',
    address: 'الرياض، المملكة العربية السعودية'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('تم حفظ التغييرات بنجاح');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-white pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-200/50">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronRight size={24} className="text-gray-900" />
          </button>
          <h1 className="text-2xl font-black text-gray-900">معلومات الحساب</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Profile Picture */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-cyan-400/20">
                <img
                  src={profileImage}
                  alt="انور احمد"
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 bg-gray-900 text-white p-2 rounded-full hover:bg-gray-800 transition-colors">
                <Camera size={16} />
              </button>
            </div>
            <h3 className="text-lg font-bold text-gray-900">الصورة الشخصية</h3>
            <p className="text-sm text-gray-500">انقر لتغيير الصورة</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الاسم الكامل
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Email */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Phone */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              رقم الهاتف
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Address */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              العنوان
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Password Change */}
          <button
            type="button"
            className="w-full bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between"
          >
            <span className="font-medium text-gray-900">تغيير كلمة المرور</span>
            <ChevronRight size={20} className="text-gray-400" />
          </button>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-cyan-700 transition-all shadow-lg hover:shadow-xl mt-6"
          >
            حفظ التغييرات
          </button>
        </form>

        {/* Account Info */}
        <div className="mt-6 bg-gradient-to-br from-gray-50 to-gray-100/50 border border-gray-200 rounded-2xl p-5">
          <h4 className="text-sm font-bold text-gray-900 mb-3">معلومات الحساب</h4>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>تاريخ الانضمام:</span>
              <span className="font-medium">يناير 2026</span>
            </div>
            <div className="flex justify-between">
              <span>إجمالي الطلبات:</span>
              <span className="font-medium">12 طلب</span>
            </div>
            <div className="flex justify-between">
              <span>الحالة:</span>
              <span className="font-medium text-cyan-600">عضو نشط</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}