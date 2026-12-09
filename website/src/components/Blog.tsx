import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Clock, ArrowLeft } from 'lucide-react';
import logoImg from 'figma:asset/b06d24300f93942f8b98ff522b19211fc7b6ac5a.png';

export function Blog() {
  const navigate = useNavigate();

  const posts = [
    {
      id: 1,
      title: 'كيف تبني تطبيق موبايل احترافي: دليل شامل من Hoska Dev',
      excerpt: 'دليل شامل لتطوير تطبيقات الموبايل الاحترافية مع أفضل الممارسات والتقنيات الحديثة من خبراء Hoska Dev',
      date: '15 مارس 2026',
      readTime: '8 دقائق',
      category: 'تطوير التطبيقات',
      image: '📱'
    },
    {
      id: 2,
      title: 'أفضل الممارسات في تطوير تطبيقات Gaming: خبرة Hoska Dev',
      excerpt: 'تعرف على أسرار تطوير تطبيقات الألعاب الناجحة وكيف تبني تجربة مستخدم استثنائية',
      date: '20 مارس 2026',
      readTime: '10 دقائق',
      category: 'Gaming',
      image: '🎮'
    },
    {
      id: 3,
      title: 'من الفكرة إلى التطبيق: رحلة تطوير مع Hoska Dev',
      excerpt: 'قصة نجاح تطوير تطبيق akwdkowkd وكيف حولنا الفكرة إلى تطبيق احترافي كامل',
      date: '26 مارس 2026',
      readTime: '12 دقيقة',
      category: 'قصص نجاح',
      image: '🚀'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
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

      {/* Header */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-l from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                المدونة
              </span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              مقالات وأفكار حول تطوير التطبيقات والبرمجة من فريق Hoska Dev
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12 px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => navigate(`/blog/${post.id}`)}
                className="bg-gradient-to-br from-gray-900 to-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden hover:border-violet-500/50 transition-all cursor-pointer group"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 bg-gradient-to-br from-violet-900/30 to-blue-900/30 flex items-center justify-center p-12">
                    <div className="text-8xl group-hover:scale-110 transition-transform">
                      {post.image}
                    </div>
                  </div>
                  <div className="md:w-2/3 p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-violet-600/20 text-violet-300 px-3 py-1 rounded-full text-sm font-bold">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {post.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime}
                        </div>
                      </div>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-violet-400 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-400 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-violet-400 font-bold group-hover:gap-3 transition-all">
                      <span>اقرأ المزيد</span>
                      <ArrowLeft className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              هل تحتاج إلى تطوير تطبيقك؟
            </h2>
            <p className="text-gray-400 mb-8">
              تواصل مع Hoska Dev لتحويل فكرتك إلى تطبيق احترافي
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-l from-violet-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-violet-500/50 transition-all"
            >
              تواصل مع Hoska Dev
            </a>
          </motion.div>
        </div>
      </section>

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
