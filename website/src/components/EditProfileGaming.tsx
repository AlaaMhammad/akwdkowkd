import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, User, Mail, Phone, Camera, Save } from 'lucide-react';
import { motion } from 'motion/react';
import userImg from 'figma:asset/52197a67df60589c6c38ef33ba445ca718a57759.png';

export function EditProfileGaming() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'ايمن المجبور',
    email: 'demo@akwdkowkd.shop',
    phone: '+966 50 123 4567'
  });

  const handleSave = () => {
    // يمكن إضافة منطق حفظ البيانات هنا
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="px-6 py-5 flex items-center gap-4">
          <button
            onClick={() => navigate('/profile')}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <ArrowRight size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">تعديل الحساب</h1>
            <p className="text-sm text-gray-400">تحديث بياناتك الشخصية</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Profile Picture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-violet-500/50">
              <img 
                src={userImg} 
                alt="ايمن المجبور" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 w-12 h-12 rounded-full bg-gradient-to-l from-violet-600 to-blue-600 flex items-center justify-center shadow-lg hover:shadow-violet-500/50 transition-all">
              <Camera size={20} className="text-white" />
            </button>
          </div>
          <p className="text-sm text-gray-400">اضغط لتغيير الصورة الشخصية</p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          {/* Name Field */}
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-2 pr-2">
              الاسم الكامل
            </label>
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <User size={20} className="text-violet-400" />
              </div>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 rounded-2xl pr-12 pl-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 transition-all"
                placeholder="أدخل اسمك الكامل"
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-2 pr-2">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Mail size={20} className="text-blue-400" />
              </div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 rounded-2xl pr-12 pl-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 transition-all"
                placeholder="example@email.com"
              />
            </div>
          </div>

          {/* Phone Field */}
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-2 pr-2">
              رقم الجوال
            </label>
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Phone size={20} className="text-green-400" />
              </div>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 rounded-2xl pr-12 pl-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 transition-all"
                placeholder="+966 XX XXX XXXX"
              />
            </div>
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={handleSave}
          className="w-full bg-gradient-to-l from-violet-600 via-blue-600 to-violet-600 text-white py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-violet-500/50 transition-all flex items-center justify-center gap-2"
        >
          <Save size={20} />
          <span>حفظ التغييرات</span>
        </motion.button>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-blue-900/20 border border-blue-500/30 rounded-2xl p-4"
        >
          <p className="text-sm text-blue-300 text-center leading-relaxed">
            ⚡ سيتم حفظ التغييرات فوراً وتحديث ملفك الشخصي
          </p>
        </motion.div>
      </div>
    </div>
  );
}
