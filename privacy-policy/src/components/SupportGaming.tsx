import { useNavigate } from 'react-router';
import { ArrowRight, MessageCircle, Phone, Mail, Clock, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function SupportGaming() {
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
          <h1 className="font-bold text-white">المساعدة والدعم</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-l from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-2xl p-6 text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle size={32} className="text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">كيف يمكننا مساعدتك؟</h2>
          <p className="text-sm text-gray-400">
            نحن هنا للإجابة على جميع استفساراتك
          </p>
        </motion.div>

        {/* Contact Methods */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-400 px-2">تواصل معنا</h3>

          {/* WhatsApp */}
          <a
            href="https://wa.me/966500000000"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-green-500/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center">
                <MessageCircle size={24} className="text-green-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold mb-1">واتساب</h4>
                <p className="text-sm text-gray-400">تواصل فوري عبر واتساب</p>
              </div>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+966500000000"
            className="block bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-blue-500/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center">
                <Phone size={24} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold mb-1">اتصال هاتفي</h4>
                <p className="text-sm text-gray-400" dir="ltr">+966 50 000 0000</p>
              </div>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:support@akwdkowkd.site"
            className="block bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-violet-500/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-violet-600/20 flex items-center justify-center">
                <Mail size={24} className="text-violet-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-bold mb-1">البريد الإلكتروني</h4>
                <p className="text-sm text-gray-400">support@akwdkowkd.site</p>
              </div>
            </div>
          </a>
        </div>

        {/* Working Hours */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-600/20 flex items-center justify-center flex-shrink-0">
              <Clock size={20} className="text-yellow-400" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">ساعات العمل</h4>
              <div className="space-y-1 text-sm text-gray-400">
                <p>السبت - الخميس: 9:00 ص - 10:00 م</p>
                <p>الجمعة: 2:00 م - 10:00 م</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-400 px-2">الأسئلة الشائعة</h3>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h4 className="text-white font-bold mb-2">كم يستغرق تجميع الجهاز؟</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              عادةً يستغرق التجميع من 3-5 أيام عمل، حسب توفر القطع والتخصيصات المطلوبة.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h4 className="text-white font-bold mb-2">هل يمكنني تعديل طلبي؟</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              نعم، يمكنك تعديل الطلب قبل البدء بالتجميع. تواصل معنا مباشرة لإجراء التعديلات.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h4 className="text-white font-bold mb-2">ما هو الضمان المتوفر؟</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              جميع القطع تأتي بضمان الوكيل. كل قطعة لها فترة ضمان خاصة (من سنة إلى 3 سنوات حسب القطعة).
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h4 className="text-white font-bold mb-2">هل التوصيل مجاني؟</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              نعم، التوصيل مجاني داخل المدن الرئيسية. قد تطبق رسوم رمزية للمناطق البعيدة.
            </p>
          </div>
        </div>

        {/* Help Note */}
        <div className="bg-gradient-to-l from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-2">💡 نصيحة</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            للحصول على رد أسرع، تواصل معنا عبر واتساب. فريق الدعم متاح لمساعدتك في أي وقت!
          </p>
        </div>
      </div>
    </div>
  );
}
