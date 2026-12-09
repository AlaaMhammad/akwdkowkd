import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, LogOut, Trash2, Shield, FileText, HelpCircle, ChevronLeft, X, Edit } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';
import userImg from 'figma:asset/52197a67df60589c6c38ef33ba445ca718a57759.png';

export function ProfileGaming() {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleLogout = () => {
    // يمكن إضافة منطق تسجيل الخروج هنا
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    // يمكن إضافة منطق حذف الحساب هنا
    setShowDeleteModal(false);
    navigate('/login');
  };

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

        {/* Account Settings */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-400 px-2">إعدادات الحساب</h3>

          {/* Edit Profile Button */}
          <button
            onClick={() => navigate('/edit-profile')}
            className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-violet-500/50 transition-all text-right"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
                  <Edit size={20} className="text-violet-400" />
                </div>
                <span className="text-white font-medium">تعديل الحساب</span>
              </div>
              <ChevronLeft size={20} className="text-gray-500" />
            </div>
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-violet-500/50 transition-all text-right"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center">
                  <LogOut size={20} className="text-blue-400" />
                </div>
                <span className="text-white font-medium">تسجيل الخروج</span>
              </div>
              <ChevronLeft size={20} className="text-gray-500" />
            </div>
          </button>

          {/* Delete Account Button */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-red-500/50 transition-all text-right"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center">
                  <Trash2 size={20} className="text-red-400" />
                </div>
                <span className="text-white font-medium">حذف الحساب</span>
              </div>
              <ChevronLeft size={20} className="text-gray-500" />
            </div>
          </button>
        </div>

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

          {/* Terms & Conditions */}
          <button
            onClick={() => navigate('/terms')}
            className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-violet-500/50 transition-all text-right"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center">
                  <FileText size={20} className="text-blue-400" />
                </div>
                <span className="text-white font-medium">الشروط والأحكام</span>
              </div>
              <ChevronLeft size={20} className="text-gray-500" />
            </div>
          </button>

          {/* Help & Support */}
          <button
            onClick={() => navigate('/support')}
            className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-violet-500/50 transition-all text-right"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-600/20 flex items-center justify-center">
                  <HelpCircle size={20} className="text-green-400" />
                </div>
                <span className="text-white font-medium">المساعدة والدعم</span>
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

      {/* Delete Account Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteModal(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-0 top-1/2 -translate-y-1/2 mx-auto max-w-[400px] z-50 px-6"
            >
              <div className="bg-gray-900 border border-red-500/30 rounded-3xl p-6">
                {/* Close Button */}
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="absolute top-4 left-4 w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>

                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-red-600/20 flex items-center justify-center mx-auto mb-4">
                  <Trash2 size={32} className="text-red-400" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white text-center mb-2">
                  تأكيد حذف الحساب
                </h3>
                <p className="text-sm text-gray-400 text-center mb-6 leading-relaxed">
                  هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وطلباتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
                </p>

                {/* Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handleDeleteAccount}
                    className="w-full bg-gradient-to-l from-red-600 to-red-700 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                  >
                    نعم، احذف حسابي
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="w-full bg-gray-800 text-white py-3 rounded-xl font-bold hover:bg-gray-700 transition-all"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}