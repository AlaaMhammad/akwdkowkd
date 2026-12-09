import { useNavigate } from 'react-router';
import { Shield, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';
import userImg from 'figma:asset/52197a67df60589c6c38ef33ba445ca718a57759.png';

export function ProfileGaming() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="px-6 py-5">
          <h1 className="text-2xl font-bold text-white mb-1">الملف الشخصي</h1>
          <p className="text-sm text-gray-400">إدارة حسابك</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* User Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-violet-500/50">
              <img 
                src={userImg} 
                alt="ايمن المجبور" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">ايمن المجبور</h2>
              <p className="text-sm text-gray-400">demo@akwdkowkd.shop</p>
            </div>
          </div>
        </motion.div>

        {/* Support & Legal */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-400 px-2">الدعم والقانونية</h3>

          {/* Privacy Policy */}
          <button
            onClick={() => navigate('/privacy-policy')}
            className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-violet-500/50 transition-all text-right"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
                  <Shield size={20} className="text-violet-400" />
                </div>
                <span className="text-white font-medium">سياسة الخصوصية</span>
              </div>
              <ChevronLeft size={20} className="text-gray-500" />
            </div>
          </button>
        </div>

        {/* App Info */}
        <div className="text-center pt-4">
          <img 
            src={logoImg} 
            alt="akwdkowkd" 
            className="h-8 mx-auto mb-2 opacity-50"
          />
          <p className="text-xs text-gray-600">النسخة 1.0.0</p>
        </div>
      </div>
    </div>
  );
}