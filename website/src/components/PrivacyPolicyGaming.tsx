import { useNavigate } from 'react-router';
import { ArrowRight, Shield, Lock, Eye, Database } from 'lucide-react';
import { motion } from 'motion/react';

export function PrivacyPolicyGaming() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <ArrowRight size={24} />
          </button>
          <h1 className="font-bold text-white">سياسة الخصوصية</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-6 text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield size={32} className="text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">حماية بياناتك أولويتنا</h2>
          <p className="text-sm text-gray-400">
            نحن ملتزمون بحماية خصوصيتك وأمان معلوماتك
          </p>
        </motion.div>

        {/* Content */}
        <div className="space-y-5">
          {/* Section 1 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center flex-shrink-0">
                <Database size={20} className="text-violet-400" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2">جمع البيانات</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  نقوم بجمع المعلومات الضرورية فقط لتقديم خدماتنا، بما في ذلك الاسم والبريد الإلكتروني ورقم الهاتف والعنوان لتوصيل الأجهزة.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                <Lock size={20} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2">استخدام البيانات</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  نستخدم بياناتك لمعالجة طلباتك، التواصل معك، وتحسين خدماتنا. لن نشارك معلوماتك مع أطراف ثالثة دون موافقتك.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-green-600/20 flex items-center justify-center flex-shrink-0">
                <Eye size={20} className="text-green-400" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2">حماية البيانات</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  نستخدم تقنيات تشفير متقدمة لحماية بياناتك. يتم تخزين جميع المعلومات على خوادم آمنة مع نسخ احتياطية منتظمة.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-3">حقوقك</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>الوصول إلى بياناتك الشخصية في أي وقت</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>طلب تعديل أو حذف بياناتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>الانسحاب من القوائم البريدية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>تقديم شكوى في حال انتهاك الخصوصية</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-2">تواصل معنا</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              إذا كان لديك أي استفسارات حول سياسة الخصوصية، يرجى التواصل معنا عبر صفحة الدعم.
            </p>
          </div>

          {/* Last Update */}
          <div className="text-center pt-2">
            <p className="text-xs text-gray-600">آخر تحديث: مارس 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}
