import { useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';

export function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pb-8" dir="rtl">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg border-b border-gray-200/50">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowRight size={24} />
          </button>
          <h1 className="font-semibold text-gray-900">سياسة الخصوصية</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">جمع المعلومات</h2>
          <p className="text-gray-700 leading-relaxed">
            نقوم بجمع المعلومات التي تقدمها لنا عند إنشاء حساب أو حجز خدمة، بما في ذلك الاسم ورقم الهاتف والبريد الإلكتروني والعنوان.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">استخدام المعلومات</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            نستخدم المعلومات التي نجمعها للأغراض التالية:
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-2"></div>
              <span className="text-gray-700">تقديم وتحسين خدماتنا</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-2"></div>
              <span className="text-gray-700">التواصل معك بخصوص الحجوزات</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-2"></div>
              <span className="text-gray-700">إرسال تحديثات وعروض خاصة</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">حماية المعلومات</h2>
          <p className="text-gray-700 leading-relaxed">
            نحن ملتزمون بحماية معلوماتك الشخصية ونستخدم إجراءات أمنية مناسبة لحمايتها من الوصول غير المصرح به.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">مشاركة المعلومات</h2>
          <p className="text-gray-700 leading-relaxed">
            لن نقوم بمشاركة معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التي يتطلبها القانون أو لتقديم الخدمة المطلوبة.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">حقوقك</h2>
          <p className="text-gray-700 leading-relaxed">
            لديك الحق في الوصول إلى معلوماتك الشخصية وتصحيحها أو حذفها في أي وقت عبر إعدادات الحساب أو بالتواصل معنا.
          </p>
        </div>

        <div className="bg-cyan-50 rounded-2xl p-5 border border-cyan-100">
          <p className="text-sm text-cyan-900 leading-relaxed">
            آخر تحديث: 25 مارس 2026
          </p>
        </div>
      </div>
    </div>
  );
}
