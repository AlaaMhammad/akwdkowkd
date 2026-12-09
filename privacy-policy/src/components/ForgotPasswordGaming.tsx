import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';

export function ForgotPasswordGaming() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      navigate('/login');
    }, 3000);
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-violet-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">تم الإرسال بنجاح</h2>
          <p className="text-gray-400 leading-relaxed">
            تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <button
          onClick={() => navigate('/login')}
          className="text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowRight size={24} />
        </button>

        <div className="text-center mb-8">
          <img 
            src={logoImg} 
            alt="akwdkowkd" 
            className="h-10 mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-white mb-3">نسيت كلمة المرور؟</h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            أدخل بريدك الإلكتروني وسنرسل لك رابط لإعادة تعيين كلمة المرور
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full h-14 pr-12 pl-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-2xl shadow-violet-500/50 hover:shadow-violet-500/80 transition-all"
          >
            إرسال رابط الاستعادة
          </button>

          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-violet-400 hover:text-violet-300 transition-colors text-sm"
            >
              العودة إلى تسجيل الدخول
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}