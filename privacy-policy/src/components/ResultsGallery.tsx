import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export function ResultsGallery() {
  const navigate = useNavigate();

  const cases = [
    {
      id: 1,
      before: 'https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1773236321529-fe13541e95f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBnbG9zc3klMjBzaGluZSUyMHJlZmxlY3Rpb258ZW58MXx8fHwxNzc0NDU2NDcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      type: 'باقة احترافية',
      duration: '3 ساعات',
    },
    {
      id: 2,
      before: 'https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1682024608823-f604953a3cdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGNhciUyMG1pcnJvciUyMHJlZmxlY3Rpb258ZW58MXx8fHwxNzc0NDU2NDczfDA&ixlib=rb-4.1.0&q=80&w=1080',
      type: 'باقة متوسطة',
      duration: '2 ساعة',
    },
    {
      id: 3,
      before: 'https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1769180842563-51d764a3d58e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGNhciUyMHBhaW50JTIwZGV0YWlsfGVufDF8fHx8MTc3NDQ1NjQ3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      type: 'باقة سريعة',
      duration: 'ساعة واحدة',
    },
    {
      id: 4,
      before: 'https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1763165561886-a9391b2132c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwc3BvcnRzJTIwY2FyJTIwc2hpbnl8ZW58MXx8fHwxNzc0NDU2NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      type: 'باقة احترافية',
      duration: '3 ساعات',
    },
    {
      id: 5,
      before: 'https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1747867564879-a95aebc2f940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBjYXIlMjBtZXRhbGxpYyUyMHBhaW50fGVufDF8fHx8MTc3NDQ1NjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      type: 'باقة متوسطة',
      duration: '2 ساعة',
    },
    {
      id: 6,
      before: 'https://images.unsplash.com/photo-1769641156607-16833781bc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJ0eSUyMGNhciUyMGJlZm9yZSUyMHdhc2h8ZW58MXx8fHwxNzc0MzgxNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1598062730829-8f1a112e2f49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBjYXIlMjBwb2xpc2hlZCUyMGNsZWFufGVufDF8fHx8MTc3NDQ1NjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      type: 'باقة احترافية',
      duration: '3 ساعات',
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-6 pb-8">
      {/* Header */}
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">معرض النتائج</h1>
        <p className="text-sm text-gray-500">شاهد التحول الذي نقدمه لعملائنا</p>
      </div>

      {/* Gallery Grid */}
      <div className="px-6 grid grid-cols-1 gap-6">
        {cases.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(`/case/${item.id}`)}
            className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer hover:shadow-xl transition-all"
          >
            {/* Before/After Split */}
            <div className="relative h-64">
              <div className="absolute inset-0 flex">
                {/* Before */}
                <div className="w-1/2 relative overflow-hidden">
                  <img
                    src={item.before}
                    alt="قبل"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-gray-700/90 text-white px-3 py-1 rounded-full text-xs font-medium">
                    قبل
                  </div>
                </div>
                
                {/* Divider */}
                <div className="w-1 bg-white shadow-lg z-10"></div>
                
                {/* After */}
                <div className="w-1/2 relative overflow-hidden">
                  <img
                    src={item.after}
                    alt="بعد"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-cyan-600/90 text-white px-3 py-1 rounded-full text-xs font-medium">
                    بعد
                  </div>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900 mb-1">{item.type}</div>
                  <div className="text-sm text-gray-500">المدة: {item.duration}</div>
                </div>
                <div className="text-cyan-600 font-medium text-sm">عرض التفاصيل ←</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}