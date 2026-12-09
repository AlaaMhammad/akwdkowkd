import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Cpu, Zap, TrendingUp } from 'lucide-react';

interface Build {
  id: string;
  name: string;
  level: string;
  image: string;
  cpu: string;
  gpu: string;
  ram: string;
  price: string;
  performance: string;
  color: string;
}

export function Builds() {
  const navigate = useNavigate();

  const builds: Build[] = [
    {
      id: 'budget',
      name: 'جهاز المبتدئين',
      level: 'اقتصادي',
      image: 'https://images.unsplash.com/photo-1760708825878-9e7ecf31565a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBkZXNrdG9wJTIwY29tcHV0ZXIlMjBjYXNlfGVufDF8fHx8MTc3NDUxNTA0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      cpu: 'Intel i5 / Ryzen 5',
      gpu: 'RTX 3060',
      ram: '16GB DDR4',
      price: '3,500 ريال',
      performance: '1080p • 60+ FPS',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      id: 'mid',
      name: 'جهاز المحترفين',
      level: 'متوسط',
      image: 'https://images.unsplash.com/photo-1760114333188-a1a8b50b5d94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwYyUyMGJ1aWxkJTIwYmx1ZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzQ1MTUwNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      cpu: 'Intel i7 / Ryzen 7',
      gpu: 'RTX 4070',
      ram: '32GB DDR5',
      price: '6,500 ريال',
      performance: '1440p • 120+ FPS',
      color: 'from-violet-600 to-purple-600',
    },
    {
      id: 'pro',
      name: 'جهاز الأبطال',
      level: 'احترافي',
      image: 'https://images.unsplash.com/photo-1760999896198-b7e780e42500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb21wdXRlciUyMHNldHVwJTIwcHVycGxlfGVufDF8fHx8MTc3NDUxNTA0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      cpu: 'Intel i9 / Ryzen 9',
      gpu: 'RTX 4090',
      ram: '64GB DDR5',
      price: '12,000 ريال',
      performance: '4K • 144+ FPS',
      color: 'from-pink-600 to-rose-600',
    },
  ];

  const getLevelIcon = (level: string) => {
    if (level === 'اقتصادي') return Cpu;
    if (level === 'متوسط') return Zap;
    return TrendingUp;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="px-6 py-5">
          <h1 className="text-2xl font-bold text-white mb-1">اختر جهازك</h1>
          <p className="text-sm text-gray-400">جميع الأجهزة مجمعة باحترافية</p>
        </div>
      </div>

      {/* Builds Grid */}
      <div className="px-6 pt-6 space-y-6">
        {builds.map((build, index) => {
          const Icon = getLevelIcon(build.level);
          
          return (
            <motion.div
              key={build.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/build/${build.id}`)}
              className="group relative bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-violet-500/50 transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={build.image}
                  alt={build.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                
                {/* Level Badge */}
                <div className={`absolute top-4 right-4 bg-gradient-to-l ${build.color} px-4 py-2 rounded-full flex items-center gap-2`}>
                  <Icon size={16} className="text-white" />
                  <span className="text-sm font-bold text-white">{build.level}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">{build.name}</h3>

                {/* Specs */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-violet-400"></div>
                    <span className="text-gray-400">معالج:</span>
                    <span className="text-white font-medium">{build.cpu}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <span className="text-gray-400">كرت شاشة:</span>
                    <span className="text-white font-medium">{build.gpu}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-pink-400"></div>
                    <span className="text-gray-400">رام:</span>
                    <span className="text-white font-medium">{build.ram}</span>
                  </div>
                </div>

                {/* Performance */}
                <div className="flex items-center justify-between mb-4 p-3 bg-gray-800/50 rounded-xl border border-gray-700">
                  <span className="text-xs text-gray-400">الأداء المتوقع</span>
                  <span className="text-sm font-bold text-violet-400">{build.performance}</span>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">السعر</div>
                    <div className="text-2xl font-bold text-white">{build.price}</div>
                  </div>
                  <button className={`bg-gradient-to-l ${build.color} text-white px-6 py-3 rounded-xl font-bold shadow-lg group-hover:shadow-xl transition-all`}>
                    عرض التفاصيل
                  </button>
                </div>
              </div>

              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-t ${build.color} opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none`}></div>
            </motion.div>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="px-6 pt-6">
        <div className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-2">💡 نصيحة</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            جميع الأجهزة قابلة للتخصيص. يمكنك إضافة تحسينات بعد اختيار الجهاز المناسب.
          </p>
        </div>
      </div>
    </div>
  );
}
