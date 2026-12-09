import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Monitor, Zap, Shield, Users, Star, Download, ArrowLeft, MessageCircle, Sparkles, Trophy, Rocket } from 'lucide-react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';
import { useState } from 'react';

export function LandingPage() {
  const navigate = useNavigate();
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const testimonials = [
    {
      name: 'محمد السعيد',
      role: 'لاعب محترف',
      rating: 5,
      comment: 'أفضل تطبيق لتجميع أجهزة Gaming! الخدمة ممتازة والجودة عالية جداً. حصلت على جهاز أحلامي بسعر مناسب.',
      image: '👨‍💻'
    },
    {
      name: 'سارة أحمد',
      role: 'مصممة جرافيك',
      comment: 'التطبيق سهل الاستخدام والتخصيص رائع. تمكنت من اختيار كل قطعة بدقة وكان التسليم سريع.',
      rating: 5,
      image: '👩‍🎨'
    },
    {
      name: 'عبدالله الحربي',
      role: 'مطور برمجيات',
      comment: 'جودة التجميع احترافية والدعم الفني ممتاز. التطبيق مطور بشكل احترافي من قبل Hoska Dev.',
      rating: 5,
      image: '👨‍💼'
    }
  ];

  const features = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: 'أجهزة Gaming جاهزة',
      description: '3 مستويات احترافية: البداية، الاحتراف، الأسطورة'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'تخصيص كامل',
      description: 'اختر كل قطعة بنفسك وصمم جهازك المثالي'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'ضمان شامل',
      description: 'ضمان سنتين على جميع القطع والتجميع'
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'تسليم سريع',
      description: 'توصيل مجاني خلال 3-5 أيام عمل'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <img src={logoImg} alt="akwdkowkd" className="h-10" />
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/blog')}
              className="text-gray-300 hover:text-white transition-colors font-medium"
            >
              المدونة
            </button>
            <button
              onClick={() => navigate('/app')}
              className="bg-gradient-to-l from-violet-600 to-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:shadow-lg hover:shadow-violet-500/50 transition-all"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-violet-900/30 border border-violet-500/50 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-violet-300">صُمم بواسطة Hoska Dev</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-l from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                جهاز Gaming أحلامك
              </span>
              <br />
              <span className="text-white">بين يديك الآن</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              احصل على جهاز كمبيوتر ألعاب مُجمّع باحترافية، مُخصص حسب احتياجاتك، مع ضمان شامل وتسليم سريع
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/app')}
                className="bg-gradient-to-l from-violet-600 via-blue-600 to-violet-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-lg hover:shadow-violet-500/50 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                ابدأ التجربة الآن
              </button>
              <button
                onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gray-900 border border-gray-800 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:border-violet-500/50 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                حمّل التطبيق
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-gradient-to-b from-violet-950/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">لماذا تختارنا؟</h2>
            <p className="text-gray-400 text-lg">نقدم أفضل تجربة في تجميع أجهزة Gaming</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-violet-500/50 transition-all"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">آراء عملائنا</h2>
            <p className="text-gray-400 text-lg">ما يقوله عملاؤنا عن تجربتهم معنا</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-gray-900/50 border border-gray-800 rounded-2xl p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-3xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed">{testimonial.comment}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-6 bg-gradient-to-b from-violet-950/20 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Trophy className="w-16 h-16 text-violet-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">حمّل التطبيق الآن</h2>
            <p className="text-gray-400 text-lg mb-8">
              متوفر على أجهزة أندرويد و iOS
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-black border border-gray-700 text-white px-8 py-4 rounded-2xl font-bold hover:border-violet-500/50 transition-all flex items-center justify-center gap-3">
                <div className="w-8 h-8 text-2xl">📱</div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">متوفر على</div>
                  <div className="text-lg">App Store</div>
                </div>
              </button>
              <button className="bg-black border border-gray-700 text-white px-8 py-4 rounded-2xl font-bold hover:border-violet-500/50 transition-all flex items-center justify-center gap-3">
                <div className="w-8 h-8 text-2xl">🤖</div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">متوفر على</div>
                  <div className="text-lg">Google Play</div>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <MessageCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-white mb-4">تواصل معنا</h2>
            <p className="text-gray-400 text-lg">
              لديك سؤال أو استفسار؟ نحن هنا للمساعدة
            </p>
          </div>
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleContactSubmit}
            className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 space-y-6"
          >
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2">الاسم</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50 transition-all"
                placeholder="أدخل اسمك"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50 transition-all"
                placeholder="example@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2">الرسالة</label>
              <textarea
                required
                rows={5}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50 transition-all resize-none"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-l from-violet-600 to-blue-600 text-white py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-violet-500/50 transition-all"
            >
              إرسال الرسالة
            </button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src={logoImg} alt="akwdkowkd" className="h-10 mb-4" />
              <p className="text-gray-400 text-sm leading-relaxed">
                أفضل خدمة تجميع أجهزة Gaming في المملكة
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">روابط سريعة</h3>
              <div className="space-y-2">
                <button onClick={() => navigate('/app')} className="block text-gray-400 hover:text-white transition-colors">التطبيق</button>
                <button onClick={() => navigate('/blog')} className="block text-gray-400 hover:text-white transition-colors">المدونة</button>
                <button onClick={() => navigate('/app/privacy-policy')} className="block text-gray-400 hover:text-white transition-colors">سياسة الخصوصية</button>
                <button onClick={() => navigate('/app/terms')} className="block text-gray-400 hover:text-white transition-colors">الشروط والأحكام</button>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">تواصل معنا</h3>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>demo@akwdkowkd.shop</p>
                <p>+966 50 123 4567</p>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">طوّره</h3>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors font-bold"
              >
                <Sparkles className="w-4 h-4" />
                Hoska Dev
              </a>
              <p className="text-gray-400 text-sm mt-2">شركة تطوير برمجيات احترافية</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 akwdkowkd. جميع الحقوق محفوظة. تم التطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300">Hoska Dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
