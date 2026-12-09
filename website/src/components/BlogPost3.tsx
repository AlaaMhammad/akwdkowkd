import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Clock, Share2, ExternalLink } from 'lucide-react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';

export function BlogPost3() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/blog')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ArrowRight size={24} />
            </button>
            <img src={logoImg} alt="akwdkowkd" className="h-10" />
          </div>
          <button
            onClick={() => navigate('/app')}
            className="bg-gradient-to-l from-violet-600 to-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:shadow-lg hover:shadow-violet-500/50 transition-all"
          >
            تسجيل الدخول
          </button>
        </div>
      </nav>

      {/* Article Header */}
      <article className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Meta */}
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-violet-600/20 text-violet-300 px-4 py-2 rounded-full text-sm font-bold">
                قصص نجاح
              </span>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  26 مارس 2026
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  12 دقيقة
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              من الفكرة إلى التطبيق: رحلة تطوير مع Hoska Dev
            </h1>

            {/* Featured Image */}
            <div className="bg-gradient-to-br from-violet-900/30 to-blue-900/30 rounded-2xl p-16 mb-12 text-center">
              <div className="text-9xl mb-4">🚀</div>
              <p className="text-gray-400">قصة نجاح تطبيق akwdkowkd</p>
            </div>

            {/* Content */}
            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 space-y-6 text-lg leading-relaxed">
                <p>
                  كل تطبيق ناجح يبدأ بفكرة. لكن تحويل تلك الفكرة إلى تطبيق احترافي يعمل بسلاسة ويحبه المستخدمون هو رحلة معقدة تتطلب خبرة وإتقاناً. في هذا المقال، سنأخذكم في جولة خلف الكواليس لتطوير تطبيق akwdkowkd مع <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 font-bold">Hoska Dev</a>، من الفكرة الأولى حتى الإطلاق الناجح.
                </p>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">البداية: فكرة مبتكرة</h2>

                <p>
                  كانت الفكرة بسيطة لكن قوية: إنشاء تطبيق متخصص في تجميع أجهزة كمبيوتر Gaming مخصصة، لكن بطريقة مختلفة عن الخدمات التقليدية. بدلاً من عرض "خدمات تجميع"، أردنا عرض "أجهزة Gaming جاهزة" بثلاثة مستويات مختلفة، مع إمكانية التخصيص الكامل.
                </p>

                <p>
                  عندما جاءنا العميل بهذه الفكرة في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300">Hoska Dev</a>، أدركنا على الفور إمكانيات هذا المشروع. سوق الألعاب في المنطقة ينمو بسرعة، واللاعبون يبحثون عن حلول موثوقة واحترافية لبناء أجهزتهم.
                </p>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">المرحلة الأولى: ورش العمل والتخطيط</h2>

                <p>
                  في Hoska Dev، نبدأ كل مشروع بورش عمل مكثفة مع العميل. في حالة akwdkowkd، استمرت هذه المرحلة أسبوعين كاملين، وشملت:
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">جلسات العصف الذهني</h3>

                <p>
                  جمعنا فريقاً متعدد التخصصات: مطورين، مصممين، وخبراء في تجربة المستخدم. ناقشنا جميع جوانب التطبيق:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li><strong className="text-white">الجمهور المستهدف:</strong> من هم المستخدمون المحتملون؟</li>
                  <li><strong className="text-white">الميزات الأساسية:</strong> ما الذي يجب أن يحتويه التطبيق؟</li>
                  <li><strong className="text-white">التميز التنافسي:</strong> كيف نتفوق على المنافسين؟</li>
                  <li><strong className="text-white">نموذج العمل:</strong> كيف سيحقق التطبيق الربح؟</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">تحديد الميزات</h3>

                <p>
                  بعد النقاشات المكثفة، حددنا الميزات الأساسية للتطبيق:
                </p>

                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                  <li><strong className="text-white">واجهة رئيسية جذابة:</strong> تعرض التطبيق بطريقة مثيرة</li>
                  <li><strong className="text-white">قائمة أجهزة Gaming:</strong> ثلاثة مستويات (البداية، الاحتراف، الأسطورة)</li>
                  <li><strong className="text-white">صفحة تفاصيل الجهاز:</strong> معلومات شاملة عن كل جهاز</li>
                  <li><strong className="text-white">نظام التخصيص:</strong> اختيار القطع بحرية</li>
                  <li><strong className="text-white">نموذج الطلب:</strong> عملية شراء سلسة</li>
                  <li><strong className="text-white">تتبع الطلبات:</strong> متابعة حالة الطلب لحظياً</li>
                  <li><strong className="text-white">معرض الأجهزة:</strong> إلهام المستخدمين بأجهزة مكتملة</li>
                  <li><strong className="text-white">نظام مصادقة كامل:</strong> تسجيل دخول وإنشاء حساب آمن</li>
                </ol>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">المرحلة الثانية: التصميم والنماذج الأولية</h2>

                <p>
                  بعد تحديد الميزات، بدأنا مرحلة التصميم. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 font-bold">Hoska Dev</a>، نؤمن أن التصميم الجيد هو نصف النجاح، خاصة في تطبيقات Gaming.
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">هوية بصرية Gaming</h3>

                <p>
                  أردنا أن يعكس التطبيق روح الألعاب والطاقة والحماس. لذلك اخترنا:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li><strong className="text-white">خلفية سوداء داكنة:</strong> تمنح إحساساً بالاحترافية والغموض</li>
                  <li><strong className="text-white">ألوان بنفسجي وأزرق كهربائي:</strong> تعكس طاقة وحيوية عالم Gaming</li>
                  <li><strong className="text-white">تأثيرات RGB وإضاءة:</strong> مستوحاة من إضاءة أجهزة Gaming الحقيقية</li>
                  <li><strong className="text-white">تدرجات لونية جريئة:</strong> تضيف عمقاً وجاذبية بصرية</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">Wireframes والنماذج الأولية</h3>

                <p>
                  استخدمنا Figma لإنشاء نماذج أولية تفاعلية. هذا سمح للعميل برؤية التطبيق قبل كتابة أي كود. مررنا بثلاث جولات من المراجعات حتى وصلنا للتصميم النهائي المثالي.
                </p>

                <p>
                  في Hoska Dev، نعتقد أن هذه المرحلة حاسمة - فهي توفر الكثير من الوقت والجهد في مرحلة التطوير لاحقاً.
                </p>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">المرحلة الثالثة: اختيار التقنيات</h2>

                <p>
                  بناءً على متطلبات المشروع، اخترنا مجموعة تقنيات حديثة وموثوقة:
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">Frontend</h3>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li><strong className="text-white">React Native:</strong> لتطبيق متعدد المنصات</li>
                  <li><strong className="text-white">TypeScript:</strong> لكود أكثر أماناً وقابلية للصيانة</li>
                  <li><strong className="text-white">React Router:</strong> لإدارة التنقل بين الشاشات</li>
                  <li><strong className="text-white">Framer Motion:</strong> للرسوم المتحركة السلسة</li>
                  <li><strong className="text-white">Tailwind CSS:</strong> لتصميم سريع ومتجاوب</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">Backend</h3>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li><strong className="text-white">Node.js + Express:</strong> للخدمات الخلفية</li>
                  <li><strong className="text-white">PostgreSQL:</strong> لقاعدة البيانات</li>
                  <li><strong className="text-white">JWT:</strong> للمصادقة الآمنة</li>
                  <li><strong className="text-white">AWS:</strong> للاستضافة والتخزين السحابي</li>
                </ul>

                <p>
                  في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300">Hoska Dev</a>، نختار التقنيات بناءً على احتياجات المشروع الفعلية، وليس بناءً على الصيحات العابرة.
                </p>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">المرحلة الرابعة: التطوير</h2>

                <p>
                  بدأت مرحلة التطوير الفعلية. قسمنا المشروع إلى Sprints مدة كل منها أسبوعين. هذا سمح بمراجعات منتظمة مع العميل وضمان أننا على المسار الصحيح.
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">Sprint 1-2: البنية الأساسية</h3>

                <p>
                  بنينا الهيكل الأساسي للتطبيق:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>إعداد المشروع وأدوات التطوير</li>
                  <li>إنشاء نظام التنقل (Routing)</li>
                  <li>تصميم المكونات الأساسية (Buttons, Cards, Forms)</li>
                  <li>إعداد نظام الألوان والأنماط</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">Sprint 3-4: الشاشات الرئيسية</h3>

                <p>
                  طورنا الشاشات الأساسية:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>الواجهة الرئيسية مع تأثيرات متحركة</li>
                  <li>قائمة الأجهزة الثلاثة</li>
                  <li>صفحة تفاصيل الجهاز</li>
                  <li>نظام التخصيص التفاعلي</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">Sprint 5-6: الميزات المتقدمة</h3>

                <p>
                  أضفنا الميزات الأكثر تعقيداً:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>نظام الطلبات الكامل</li>
                  <li>تتبع الطلبات في الوقت الفعلي</li>
                  <li>المعرض مع صور الأجهزة المكتملة</li>
                  <li>نظام المصادقة (تسجيل دخول، إنشاء حساب، نسيت كلمة المرور)</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">Sprint 7-8: التحسين والصقل</h3>

                <p>
                  في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 font-bold">Hoska Dev</a>، نخصص دائماً وقتاً كافياً للتحسين:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>تحسين الأداء وسرعة التحميل</li>
                  <li>إضافة الرسوم المتحركة والتأثيرات البصرية</li>
                  <li>تحسين تجربة المستخدم بناءً على الاختبارات</li>
                  <li>إصلاح الأخطاء والمشاكل الصغيرة</li>
                </ul>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">التحديات والحلول</h2>

                <p>
                  كل مشروع يواجه تحديات. في تطبيق akwdkowkd، واجهنا عدة تحديات تقنية:
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">التحدي 1: نظام التخصيص المعقد</h3>

                <p>
                  <strong className="text-white">المشكلة:</strong> كيف نسمح للمستخدمين باختيار أي قطعة، مع ضمان التوافق بين القطع؟
                </p>

                <p>
                  <strong className="text-white">الحل:</strong> أنشأنا نظام قواعد ذكي يفحص التوافق تلقائياً. إذا اختار المستخدم قطعة غير متوافقة، يظهر تحذير واضح مع اقتراحات بديلة. فريق Hoska Dev استثمر وقتاً كبيراً في جعل هذا النظام سلساً وبديهياً.
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">التحدي 2: الأداء مع الصور الكثيرة</h3>

                <p>
                  <strong className="text-white">المشكلة:</strong> التطبيق يحتوي على الكثير من الصور عالية الجودة لأجهزة Gaming، مما قد يبطئ الأداء.
                </p>

                <p>
                  <strong className="text-white">الحل:</strong> استخدمنا تقنيات متقدمة:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>Lazy loading للصور</li>
                  <li>ضغط الصور تلقائياً</li>
                  <li>استخدام CDN لتوصيل الصور بسرعة</li>
                  <li>صور placeholder أثناء التحميل</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">التحدي 3: تجربة مستخدم موحدة</h3>

                <p>
                  <strong className="text-white">المشكلة:</strong> ضمان أن التطبيق يبدو ويعمل بنفس الطريقة على جميع الأجهزة.
                </p>

                <p>
                  <strong className="text-white">الحل:</strong> في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300">Hoska Dev</a>، نختبر على أجهزة متعددة باستمرار. استخدمنا أيضاً نظام تصميم متجاوب يتكيف تلقائياً مع حجم الشاشة.
                </p>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">المرحلة الخامسة: الاختبار الشامل</h2>

                <p>
                  قبل الإطلاق، أجرينا اختبارات مكثفة:
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">الاختبار التقني</h3>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li><strong className="text-white">اختبار الوحدة:</strong> لكل مكون على حدة</li>
                  <li><strong className="text-white">اختبار التكامل:</strong> للتأكد من عمل جميع الأجزاء معاً</li>
                  <li><strong className="text-white">اختبار الأداء:</strong> قياس سرعة التطبيق واستهلاك الموارد</li>
                  <li><strong className="text-white">اختبار الأمان:</strong> فحص الثغرات الأمنية</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">اختبار المستخدم</h3>

                <p>
                  دعونا مجموعة من المستخدمين الحقيقيين لتجربة التطبيق. ملاحظاتهم كانت لا تقدر بثمن:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>اكتشفنا بعض الالتباسات في واجهة المستخدم وأصلحناها</li>
                  <li>تعلمنا أن بعض المستخدمين يفضلون خيارات أبسط</li>
                  <li>حصلنا على أفكار لميزات إضافية</li>
                </ul>

                <p>
                  في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 font-bold">Hoska Dev</a>، نؤمن أن إشراك المستخدمين الحقيقيين في مرحلة الاختبار يضمن نجاح التطبيق.
                </p>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">المرحلة السادسة: الإطلاق</h2>

                <p>
                  بعد شهور من العمل الجاد، حان وقت الإطلاق! لكن الإطلاق ليس مجرد الضغط على زر "نشر".
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">التحضير للإطلاق</h3>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>إعداد الخوادم والبنية التحتية</li>
                  <li>إعداد أنظمة المراقبة والتنبيهات</li>
                  <li>تجهيز مواد التسويق</li>
                  <li>تدريب فريق دعم العملاء</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">الإطلاق التدريجي (Soft Launch)</h3>

                <p>
                  في Hoska Dev، نفضل الإطلاق التدريجي. أطلقنا التطبيق لمجموعة محدودة من المستخدمين أولاً، ثم وسعنا تدريجياً. هذا سمح لنا بـ:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>مراقبة الأداء تحت ضغط حقيقي</li>
                  <li>اكتشاف وإصلاح أي مشاكل بسرعة</li>
                  <li>جمع ملاحظات المستخدمين الأوائل</li>
                  <li>تحسين التطبيق قبل الإطلاق الكامل</li>
                </ul>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">ما بعد الإطلاق: التحسين المستمر</h2>

                <p>
                  الإطلاق ليس النهاية، بل البداية! في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300">Hoska Dev</a>، نقدم دعماً مستمراً لجميع مشاريعنا:
                </p>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">المراقبة والتحليلات</h3>

                <p>
                  نراقب التطبيق باستمرار:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>الأداء وأوقات الاستجابة</li>
                  <li>الأخطاء والمشاكل التقنية</li>
                  <li>سلوك المستخدمين وأنماط الاستخدام</li>
                  <li>معدلات التحويل والمبيعات</li>
                </ul>

                <h3 className="text-2xl font-bold text-white mt-8 mb-4">التحديثات المنتظمة</h3>

                <p>
                  نصدر تحديثات منتظمة تتضمن:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>إصلاح الأخطاء المكتشفة</li>
                  <li>تحسينات الأداء</li>
                  <li>ميزات جديدة بناءً على طلبات المستخدمين</li>
                  <li>تحديثات الأمان</li>
                </ul>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">النتائج والنجاح</h2>

                <p>
                  بعد عدة أشهر من الإطلاق، حقق تطبيق akwdkowkd نتائج رائعة:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li><strong className="text-white">آلاف المستخدمين النشطين:</strong> تجاوز التوقعات الأولية</li>
                  <li><strong className="text-white">تقييمات ممتازة:</strong> 4.8/5 في متاجر التطبيقات</li>
                  <li><strong className="text-white">معدل تحويل عالي:</strong> نسبة كبيرة من الزوار يكملون الطلبات</li>
                  <li><strong className="text-white">عملاء راضون:</strong> تعليقات إيجابية مستمرة</li>
                </ul>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">الدروس المستفادة</h2>

                <p>
                  من تجربتنا في تطوير akwdkowkd، تعلمنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300">Hoska Dev</a> عدة دروس قيمة:
                </p>

                <ol className="list-decimal list-inside space-y-3 text-gray-300">
                  <li><strong className="text-white">التخطيط الجيد يوفر الوقت:</strong> الوقت المستثمر في التخطيط والتصميم يوفر شهوراً من إعادة التطوير</li>
                  <li><strong className="text-white">إشراك العميل باستمرار:</strong> المراجعات المنتظمة تضمن أن المنتج النهائي يطابق التوقعات</li>
                  <li><strong className="text-white">الاختبار مع مستخدمين حقيقيين:</strong> لا يمكن الاستغناء عنه</li>
                  <li><strong className="text-white">التحسين المستمر:</strong> التطبيق الناجح يتطور باستمرار</li>
                  <li><strong className="text-white">الأداء أولوية:</strong> المستخدمون لن ينتظروا تطبيقاً بطيئاً</li>
                </ol>

                <h2 className="text-3xl font-bold text-white mt-12 mb-6">الخلاصة</h2>

                <p>
                  رحلة تطوير تطبيق من الفكرة إلى الإطلاق هي رحلة معقدة ومثيرة. تتطلب فريقاً متخصصاً، تخطيطاً دقيقاً، وتنفيذاً احترافياً. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 font-bold">Hoska Dev</a>، نفخر بقدرتنا على تحويل الأفكار إلى تطبيقات ناجحة تحبها المستخدمون وتحقق أهداف الأعمال.
                </p>

                <p>
                  تطبيق akwdkowkd هو مثال على ما يمكن تحقيقه عندما تجتمع فكرة رائعة مع فريق تطوير محترف. كل تفصيل في التطبيق، من التصميم البصري إلى الأداء التقني، تم تطويره بعناية واهتمام.
                </p>

                <p>
                  إذا كانت لديك فكرة تطبيق وتبحث عن شريك تقني موثوق لتحويلها إلى واقع، <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 font-bold">Hoska Dev</a> هنا لمساعدتك. نحن نقدم:
                </p>

                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>استشارات مجانية لتقييم فكرتك</li>
                  <li>فريق متعدد التخصصات (مطورين، مصممين، مختبرين)</li>
                  <li>منهجية Agile للتطوير السريع والفعال</li>
                  <li>دعم مستمر بعد الإطلاق</li>
                  <li>أسعار تنافسية وشفافة</li>
                </ul>

                <p>
                  زر موقعنا على <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 font-bold underline">https://hoskadev.com/</a> لمعرفة المزيد عن خدماتنا ومشاريعنا السابقة، أو تواصل معنا مباشرة عبر وسائل التواصل الاجتماعي. دعنا نحول فكرتك القادمة إلى تطبيق ناجح!
                </p>

                <div className="bg-gradient-to-br from-violet-900/30 to-blue-900/30 border border-violet-500/30 rounded-2xl p-8 mt-12">
                  <h3 className="text-2xl font-bold text-white mb-4">ابدأ مشروعك مع Hoska Dev</h3>
                  <p className="text-gray-300 mb-6">
                    من الفكرة إلى التطبيق - نحن معك في كل خطوة
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="https://hoskadev.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gradient-to-l from-violet-600 to-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-violet-500/50 transition-all"
                    >
                      <span>احصل على استشارة مجانية</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button className="inline-flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-700 transition-all">
                      <Share2 className="w-4 h-4" />
                      <span>شارك القصة</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2026 akwdkowkd. تم التطوير بواسطة{' '}
            <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300">
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
