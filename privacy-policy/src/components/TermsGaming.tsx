import { useNavigate } from 'react-router';
import { ArrowRight, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function TermsGaming() {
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
          <h1 className="font-bold text-white">الشروط والأحكام</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-l from-blue-900/20 to-violet-900/20 border border-blue-500/30 rounded-2xl p-6 text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText size={32} className="text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">شروط استخدام الخدمة</h2>
          <p className="text-sm text-gray-400">
            يرجى قراءة الشروط والأحكام بعناية قبل استخدام خدماتنا
          </p>
        </motion.div>

        {/* Content */}
        <div className="space-y-5">
          {/* Section 1 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle size={20} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2">قبول الشروط</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  باستخدامك لخدمات akwdkowkd، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من الشروط، يرجى عدم استخدام الخدمة.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-3">الخدمات المقدمة</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>تجميع أجهزة كمبيوتر Gaming حسب الطلب</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>استخدام قطع أصلية ومضمونة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>فحص شامل للجهاز قبل التسليم</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>توصيل آمن للجهاز</span>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-3">الأسعار والدفع</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">
              الأسعار المعروضة شاملة لتكلفة القطع والتجميع. قد تتغير الأسعار حسب توفر القطع في السوق.
            </p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>الدفع عند التسليم متاح</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>يمكن الدفع بالتحويل البنكي المسبق</span>
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-green-600/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle size={20} className="text-green-400" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2">الضمان</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  نوفر ضمان الوكيل على جميع القطع. كل قطعة لها فترة ضمان خاصة بها حسب الشركة المصنعة.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-yellow-600/20 flex items-center justify-center flex-shrink-0">
                <AlertCircle size={20} className="text-yellow-400" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2">الإلغاء والاسترجاع</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  يمكن إلغاء الطلب قبل البدء بالتجميع. بعد بدء التجميع، يتم تطبيق رسوم إلغاء. لا يمكن استرجاع الأجهزة بعد التسليم إلا في حالات العيوب المصنعية.
                </p>
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-3">مسؤولية العميل</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>تقديم معلومات صحيحة عند الطلب</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>التواجد عند التسليم أو تفويض شخص آخر</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>فحص الجهاز عند الاستلام</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-400 mt-1">•</span>
                <span>الحفاظ على فواتير الشراء للضمان</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-l from-blue-900/20 to-violet-900/20 border border-blue-500/30 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-2">استفسارات</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              للأسئلة حول الشروط والأحكام، تواصل معنا عبر صفحة الدعم.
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
