import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, Home } from 'lucide-react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';

export function LoginGaming() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center px-6">
      {/* Back to Website Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-6 right-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
      >
        <Home size={20} className="group-hover:scale-110 transition-transform" />
        <span className="text-sm font-medium">العودة للموقع</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <img 
            src={logoImg} 
            alt="akwdkowkd" 
            className="h-12 mx-auto mb-3"
          />
          <p className="text-sm text-gray-400">مرحباً بعودتك</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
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

          {/* Forgot Password */}
          <div className="text-left">
            <button
              type="button"
              onClick={() => navigate('/forgot-password')}
              className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
            >
              نسيت كلمة المرور؟
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-2xl shadow-violet-500/50 hover:shadow-violet-500/80 transition-all"
          >
            تسجيل الدخول
          </button>

          {/* Sign Up Link */}
          <div className="text-center pt-4">
            <span className="text-gray-400 text-sm">ليس لديك حساب؟ </span>
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
            >
              إنشاء حساب
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}