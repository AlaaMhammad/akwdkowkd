import { useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';

export function TermsAndConditions() {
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
          <h1 className="font-semibold text-gray-900">الشروط والأحكام</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">قبول الشروط</h2>
          <p className="text-gray-700 leading-relaxed">
            باستخدامك لخدمات GTKB SERVICES، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام خدماتنا.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">الخدمات المقدمة</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            نقدم خدمات تلميع وتنظيف السيارات بشكل متنقل. تشمل خدماتنا:
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-2"></div>
              <span className="text-gray-700">تلميع الجسم الخارجي</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-2"></div>
              <span className="text-gray-700">التنظيف الداخلي</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-2"></div>
              <span className="text-gray-700">طبقات الحماية</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">الحجز والدفع</h2>
          <p className="text-gray-700 leading-relaxed">
            يجب تأكيد الحجز قبل 24 ساعة على الأقل. الأسعار المعلنة شاملة لجميع الخدمات ضمن الباقة المختارة. يتم الدفع بعد إتمام الخدمة.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">الإلغاء والاسترجاع</h2>
          <p className="text-gray-700 leading-relaxed">
            يمكن إلغاء الحجز قبل 12 ساعة من الموعد المحدد دون أي رسوم. الإلغاء المتأخر قد يخضع لرسوم إلغاء.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">المسؤولية</h2>
          <p className="text-gray-700 leading-relaxed">
            نحن نتعامل مع سيارتك بأقصى درجات العناية والاحترافية. في حالة حدوث أي ضرر نتيجة خطأ من فريقنا، سنتحمل المسؤولية الكاملة.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">التعديلات</h2>
          <p className="text-gray-700 leading-relaxed">
            نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إخطارك بأي تغييرات جوهرية.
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
