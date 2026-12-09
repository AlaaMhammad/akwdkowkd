import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Experience() {
  const reviews = [
    {
      id: 1,
      name: 'أحمد العتيبي',
      rating: 5,
      comment: 'السيارة أصبحت جديدة تمامًا، اللمعان مذهل والخدمة احترافية جدًا',
      date: '2026-03-20',
      package: 'باقة احترافية',
    },
    {
      id: 2,
      name: 'محمد السالم',
      rating: 5,
      comment: 'لم أتوقع هذا الفرق الواضح، التلميع فاق توقعاتي',
      date: '2026-03-18',
      package: 'باقة متوسطة',
    },
    {
      id: 3,
      name: 'فهد القحطاني',
      rating: 5,
      comment: 'خدمة سريعة ونتيجة ممتازة، السيارة لامعة كالمرآة',
      date: '2026-03-15',
      package: 'باقة احترافية',
    },
    {
      id: 4,
      name: 'عبدالله المطيري',
      rating: 5,
      comment: 'التعامل راقي والنتيجة أكثر من رائعة، أنصح الجميع',
      date: '2026-03-12',
      package: 'باقة متوسطة',
    },
    {
      id: 5,
      name: 'خالد الدوسري',
      rating: 5,
      comment: 'باقة سريعة لكن النتيجة ممتازة، مناسبة للصيانة الدورية',
      date: '2026-03-10',
      package: 'باقة سريعة',
    },
    {
      id: 6,
      name: 'سعود الشمري',
      rating: 5,
      comment: 'طبقة الحماية السيراميك جعلت السيارة تلمع بشكل مستمر',
      date: '2026-03-08',
      package: 'باقة احترافية',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-6 pb-8">
      {/* Header */}
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">تجارب العملاء</h1>
        <p className="text-sm text-gray-500">آراء حقيقية من عملائنا</p>
      </div>

      {/* Stats */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="text-center mb-4">
            <div className="text-5xl font-bold text-gray-900 mb-2">4.9</div>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={20}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>
            <div className="text-sm text-gray-500">من أصل 500+ تقييم</div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="px-6 space-y-4">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-5 shadow-md border border-gray-100"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-semibold text-gray-900 mb-1">{review.name}</div>
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      className={`${
                        star <= review.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-xs text-gray-500">{review.package}</div>
              </div>
              <div className="text-xs text-gray-400">
                {new Date(review.date).toLocaleDateString('ar-SA')}
              </div>
            </div>

            {/* Comment */}
            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}