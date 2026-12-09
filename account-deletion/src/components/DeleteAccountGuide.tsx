import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/b195ca128645f89ca8c41b39cc7025c74fb6523d.png";
import step2Image from "figma:asset/41b082cb1d53dfbc977d16614a99ad5aa2891653.png";
import step3Image from "figma:asset/345f175f4b8d1c8dfe92307e69837d7e996d46a4.png";
import logoImage from "figma:asset/1f36b53a86928b21a330f84375274d938255bd6d.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على صورة الحساب",
      description: "في أسفل التطبيق، اضغط على صورة الحساب (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة الملف الشخصي.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الملف الشخصي، قم بالتمرير في قائمة إعدادات الحساب، ثم اضغط على خيار "حذف الحساب" باللون الأحمر.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تأكيد الحذف. اقرأ التحذير بعناية، ثم اضغط على زر "نعم، احذف حسابي" الأحمر لإتمام العملية بشكل نهائي، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-500 to-purple-600 text-white py-16 px-4 shadow-2xl">
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="akwdkowkd Logo" 
            className="w-80 h-80 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2 font-bold">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">akwdkowkd</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-gradient-to-r from-red-900/40 to-orange-900/40 border-r-4 border-red-500 p-6 rounded-3xl mb-12 flex gap-4 shadow-xl backdrop-blur-sm">
          <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-red-300 text-lg mb-2 font-semibold">تحذير هام</h3>
            <p className="text-red-200">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك الشخصية بشكل نهائي من akwdkowkd.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-8 hover:shadow-purple-500/20 hover:shadow-2xl transition-shadow border-2 border-purple-500/30">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0 shadow-lg shadow-purple-500/50">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-purple-400" />
                    </div>
                    <h3 className="text-3xl text-white mb-4 font-bold">{step.title}</h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-3xl p-4 shadow-inner border-2 border-purple-500/30 backdrop-blur-sm">
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-2xl"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-purple-500 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
