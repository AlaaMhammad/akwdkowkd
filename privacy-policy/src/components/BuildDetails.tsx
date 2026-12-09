import { useNavigate, useParams } from 'react-router';
import { ArrowRight, Cpu, Monitor, HardDrive, Fan, Check } from 'lucide-react';
import { motion } from 'motion/react';

export function BuildDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const builds: any = {
    budget: {
      name: 'جهاز المبتدئين',
      level: 'اقتصادي',
      image: 'https://images.unsplash.com/photo-1760708825878-9e7ecf31565a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBkZXNrdG9wJTIwY29tcHV0ZXIlMjBjYXNlfGVufDF8fHx8MTc3NDUxNTA0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      cpu: 'Intel Core i5-13400F / AMD Ryzen 5 5600X',
      gpu: 'NVIDIA RTX 3060 12GB',
      ram: '16GB DDR4 3200MHz',
      storage: '500GB NVMe SSD',
      motherboard: 'B660M / B550M',
      psu: '650W 80+ Bronze',
      case: 'Mid Tower RGB',
      cooling: 'مروحة هوائية',
      price: '3,500 ريال',
      performance: '1080p • 60+ FPS',
      games: ['Fortnite', 'Valorant', 'Apex Legends', 'CS2'],
      color: 'from-blue-600 to-cyan-600',
    },
    mid: {
      name: 'جهاز المحترفين',
      level: 'متوسط',
      image: 'https://images.unsplash.com/photo-1760114333188-a1a8b50b5d94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwYyUyMGJ1aWxkJTIwYmx1ZSUyMGxpZ2h0c3xlbnwxfHx8fDE3NzQ1MTUwNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      cpu: 'Intel Core i7-13700K / AMD Ryzen 7 7700X',
      gpu: 'NVIDIA RTX 4070 12GB',
      ram: '32GB DDR5 5600MHz',
      storage: '1TB NVMe Gen4 SSD',
      motherboard: 'Z690 / X670',
      psu: '850W 80+ Gold',
      case: 'Mid Tower RGB Premium',
      cooling: 'تبريد مائي 240mm',
      price: '6,500 ريال',
      performance: '1440p • 120+ FPS',
      games: ['Cyberpunk 2077', 'Warzone', 'Red Dead 2', 'Elden Ring'],
      color: 'from-violet-600 to-purple-600',
    },
    pro: {
      name: 'جهاز الأبطال',
      level: 'احترافي',
      image: 'https://images.unsplash.com/photo-1760999896198-b7e780e42500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb21wdXRlciUyMHNldHVwJTIwcHVycGxlfGVufDF8fHx8MTc3NDUxNTA0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      cpu: 'Intel Core i9-14900K / AMD Ryzen 9 7950X',
      gpu: 'NVIDIA RTX 4090 24GB',
      ram: '64GB DDR5 6400MHz',
      storage: '2TB NVMe Gen4 SSD',
      motherboard: 'Z790 / X670E',
      psu: '1200W 80+ Platinum',
      case: 'Full Tower RGB Premium',
      cooling: 'تبريد مائي 360mm',
      price: '12,000 ريال',
      performance: '4K • 144+ FPS',
      games: ['جميع الألعاب بأقصى إعدادات', 'Ray Tracing Full', 'VR Gaming', 'Content Creation'],
      color: 'from-pink-600 to-rose-600',
    },
  };

  const build = builds[id || 'budget'];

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
          <div>
            <h1 className="font-bold text-white">{build.name}</h1>
            <p className="text-xs text-gray-400">{build.level}</p>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative h-80 overflow-hidden"
      >
        <img
          src={build.image}
          alt={build.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        
        {/* Performance Badge */}
        <div className={`absolute bottom-6 right-6 bg-gradient-to-l ${build.color} px-5 py-3 rounded-2xl backdrop-blur-sm`}>
          <div className="text-xs text-white/80 mb-1">الأداء المتوقع</div>
          <div className="text-lg font-bold text-white">{build.performance}</div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Price */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400 mb-1">السعر الإجمالي</div>
              <div className="text-3xl font-bold text-white">{build.price}</div>
            </div>
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${build.color} flex items-center justify-center`}>
              <Cpu size={32} className="text-white" />
            </div>
          </div>
        </div>

        {/* Full Specs */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white mb-4">المواصفات الكاملة</h2>

          {/* CPU */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
                <Cpu size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-1">المعالج (CPU)</div>
                <div className="text-white font-medium">{build.cpu}</div>
              </div>
            </div>
          </div>

          {/* GPU */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
                <Monitor size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-1">كرت الشاشة (GPU)</div>
                <div className="text-white font-medium">{build.gpu}</div>
              </div>
            </div>
          </div>

          {/* RAM */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-600 to-rose-600 flex items-center justify-center">
                <HardDrive size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-1">الذاكرة العشوائية (RAM)</div>
                <div className="text-white font-medium">{build.ram}</div>
              </div>
            </div>
          </div>

          {/* Storage */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center">
                <HardDrive size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-1">التخزين</div>
                <div className="text-white font-medium">{build.storage}</div>
              </div>
            </div>
          </div>

          {/* Cooling */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center">
                <Fan size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-1">نظام التبريد</div>
                <div className="text-white font-medium">{build.cooling}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Games Performance */}
        <div className="bg-gradient-to-l from-violet-900/20 to-blue-900/20 border border-violet-500/30 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-3">🎮 الألعاب المدعومة</h3>
          <div className="space-y-2">
            {build.games.map((game: string, index: number) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <Check size={16} className="text-violet-400" />
                <span className="text-gray-300">{game}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3 pt-4">
          <button
            onClick={() => navigate(`/customize/${id}`)}
            className="w-full bg-gray-800 text-white py-4 rounded-2xl font-bold border border-gray-700 hover:border-violet-500 transition-all"
          >
            تخصيص الجهاز
          </button>
          
          <button
            onClick={() => navigate(`/order/${id}`)}
            className={`w-full bg-gradient-to-l ${build.color} text-white py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all`}
          >
            طلب هذا الجهاز
          </button>
        </div>
      </div>
    </div>
  );
}