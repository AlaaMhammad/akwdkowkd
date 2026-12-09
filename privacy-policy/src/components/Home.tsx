import { useNavigate } from 'react-router';
import { Monitor, Zap, Package, Award, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Hero Section */}
      <div className="relative h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1618352926724-69e5e4215eef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwYyUyMFJHQiUyMGxpZ2h0cyUyMGRhcmt8ZW58MXx8fHwxNzc0NTE1MDQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Gaming PC"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col justify-between px-6 py-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <img 
              src={logoImg} 
              alt="akwdkowkd" 
              className="h-12 mx-auto mb-2"
            />
            <p className="text-xs text-gray-400">akwdkowkd.site</p>
          </motion.div>

          {/* Main Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-4xl font-bold text-white leading-tight">
                اختر جهازك<br />المثالي للألعاب
              </h2>
              <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">
                أجهزة Gaming مجمعة باحترافية حسب احتياجاتك
              </p>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => navigate('/builds')}
              className="group relative w-full max-w-xs mx-auto bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-2xl shadow-violet-500/50 hover:shadow-violet-500/80 transition-all overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                استعرض الأجهزة
                <ArrowLeft size={20} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>

            {/* Stats */}
            <div className="flex justify-center gap-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-violet-400">200+</div>
                <div className="text-xs text-gray-500">جهاز مجمع</div>
              </div>
              <div className="w-px bg-gray-800"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">100%</div>
                <div className="text-xs text-gray-500">قطع أصلية</div>
              </div>
              <div className="w-px bg-gray-800"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-violet-400">24/7</div>
                <div className="text-xs text-gray-500">دعم فني</div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 text-xs text-gray-500">
              <Zap size={14} className="text-violet-400" />
              <span>أداء استثنائي، تجربة لا تُنسى</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quick Features */}
      <div className="px-6 py-12 space-y-4">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          onClick={() => navigate('/gallery')}
          className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 text-right hover:border-violet-500/50 transition-all"
        >
          <div className="font-bold text-white mb-1">معرض الأعمال</div>
          <div className="text-sm text-gray-400">شاهد الأجهزة التي قمنا بتجميعها</div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          onClick={() => navigate('/tracking')}
          className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 text-right hover:border-violet-500/50 transition-all"
        >
          <div className="font-bold text-white mb-1">تتبع طلبك</div>
          <div className="text-sm text-gray-400">راقب حالة جهازك أثناء التجميع</div>
        </motion.button>
      </div>
    </div>
  );
}