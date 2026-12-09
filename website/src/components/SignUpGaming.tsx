import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { User, Mail, Lock, Phone, Eye, EyeOff, ArrowRight, Home } from 'lucide-react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';

export function SignUpGaming() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black py-8 px-6">
      {/* Back to Website Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group z-50"
      >
        <Home size={20} className="group-hover:scale-110 transition-transform" />
        <span className="text-sm font-medium">العودة للموقع</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/login')}
            className="text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowRight size={24} />
          </button>
          
          <img 
            src={logoImg} 
            alt="akwdkowkd" 
            className="h-10 mb-4"
          />
          <h1 className="text-3xl font-bold text-white mb-2">
            انضم إلينا
          </h1>
          <p className="text-sm text-gray-400">أنشئ حسابك وابدأ رحلة Gaming</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              الاسم الكامل
            </label>
            <div className="relative">
              <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أدخل اسمك"
                className="w-full h-14 pr-12 pl-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full h-14 pr-12 pl-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              رقم الهاتف
            </label>
            <div className="relative">
              <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="05XXXXXXXX"
                className="w-full h-14 pr-12 pl-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              كلمة المرور
            </label>
            <div className="relative">
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="أدخل كلمة المرور"
                className="w-full h-14 pr-12 pl-12 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-2xl shadow-violet-500/50 hover:shadow-violet-500/80 transition-all"
          >
            إنشاء الحساب
          </button>

          {/* Login Link */}
          <div className="text-center pt-4">
            <span className="text-gray-400 text-sm">لديك حساب بالفعل؟ </span>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
            >
              تسجيل الدخول
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}