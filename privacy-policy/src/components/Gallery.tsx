import { motion } from 'motion/react';

export function Gallery() {
  const galleryItems = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1618352926724-69e5e4215eef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwYyUyMFJHQiUyMGxpZ2h0cyUyMGRhcmt8ZW58MXx8fHwxNzc0NTE1MDQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Build احترافي',
      specs: 'RTX 4080 • i7-13700K',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1698512475067-74ed7c956c8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwYyUyMFJHQiUyMGluc2lkZXxlbnwxfHx8fDE3NzQ1MTUwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'RGB Premium',
      specs: 'Full RGB Sync',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1632603093711-0d93a0bcc6cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGRhcmslMjByb29tfGVufDF8fHx8MTc3NDUxNTA0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Setup كامل',
      specs: 'Gaming Station',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1760999896198-b7e780e42500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb21wdXRlciUyMHNldHVwJTIwcHVycGxlfGVufDF8fHx8MTc3NDUxNTA0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Purple Beast',
      specs: 'RTX 4090 • i9',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1760114333188-a1a8b50b5d94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwYyUyMGJ1aWxkJTIwYmx1ZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzQ1MTUwNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Blue Warrior',
      specs: 'Custom Build',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1760708825878-9e7ecf31565a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBkZXNrdG9wJTIwY29tcHV0ZXIlMjBjYXNlfGVufDF8fHx8MTc3NDUxNTA0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Clean Build',
      specs: 'Minimalist Style',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="px-6 py-5">
          <h1 className="text-2xl font-bold text-white mb-1">معرض الأعمال</h1>
          <p className="text-sm text-gray-400">أجهزة تم تجميعها باحترافية</p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="px-6 pt-6">
        <div className="grid grid-cols-2 gap-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-gray-800 hover:border-violet-500/50 transition-all cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-white font-bold mb-1">{item.title}</div>
                  <div className="text-xs text-gray-300">{item.specs}</div>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 pt-8">
        <div className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-6">
          <h3 className="text-white font-bold mb-4 text-center">إنجازاتنا</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-violet-400 mb-1">200+</div>
              <div className="text-xs text-gray-400">جهاز مجمع</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">50+</div>
              <div className="text-xs text-gray-400">عميل سعيد</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-400 mb-1">4.9</div>
              <div className="text-xs text-gray-400">التقييم</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pt-6">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
          <h3 className="text-white font-bold mb-2">جاهز لجهازك؟</h3>
          <p className="text-sm text-gray-400 mb-4">اختر الجهاز المناسب وابدأ رحلتك</p>
          <button
            onClick={() => window.location.href = '/builds'}
            className="w-full bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white py-3 rounded-xl font-bold"
          >
            تصفح الأجهزة
          </button>
        </div>
      </div>
    </div>
  );
}
