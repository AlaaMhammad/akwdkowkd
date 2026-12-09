import { useNavigate } from 'react-router';
import { ArrowRight, Phone, Mail, MessageCircle, Clock } from 'lucide-react';

export function Support() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-8" dir="rtl">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg border-b border-gray-200/50">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowRight size={24} />
          </button>
          <h1 className="font-semibold text-gray-900">المساعدة والدعم</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">تواصل معنا</h2>
          <p className="text-gray-600 mb-6">نحن هنا لمساعدتك في أي استفسار</p>

          <div className="space-y-4">
            {/* Phone */}
            <a
              href="tel:0501234567"
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:border-cyan-300 transition-all"
            >
              <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                <Phone size={24} className="text-cyan-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 mb-1">الاتصال الهاتفي</div>
                <div className="text-sm text-gray-600" dir="ltr">0501234567</div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:support@gtkb.com"
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:border-cyan-300 transition-all"
            >
              <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                <Mail size={24} className="text-cyan-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 mb-1">البريد الإلكتروني</div>
                <div className="text-sm text-gray-600">support@gtkb.com</div>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/966501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:border-cyan-300 transition-all"
            >
              <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                <MessageCircle size={24} className="text-cyan-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 mb-1">واتساب</div>
                <div className="text-sm text-gray-600">تواصل فوري</div>
              </div>
            </a>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Clock size={24} className="text-cyan-600" />
            <h3 className="font-semibold text-gray-900">ساعات العمل</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-900 font-medium">8:00 ص - 10:00 م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-900 font-medium">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">كم تستغرق الخدمة؟</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                تختلف المدة حسب الباقة المختارة من ساعة إلى 3 ساعات
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">هل الخدمة متنقلة؟</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                نعم، نأتي إلى موقعك في أي مكان داخل المدينة
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-2">ما هي طرق الدفع المتاحة؟</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                نقبل الدفع النقدي والتحويل البنكي بعد إتمام الخدمة
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
