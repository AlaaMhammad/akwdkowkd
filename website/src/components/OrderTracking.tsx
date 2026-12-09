import { useNavigate } from 'react-router';
import { Clock, CheckCircle, Truck, Package } from 'lucide-react';
import { motion } from 'motion/react';

export function OrderTracking() {
  const navigate = useNavigate();

  const orders = [
    {
      id: 'ORD-2026-001',
      buildName: 'جهاز المحترفين',
      status: 'building',
      date: '2026-03-26',
      estimatedDelivery: '2026-03-30',
      progress: 60,
    },
    {
      id: 'ORD-2026-002',
      buildName: 'جهاز المبتدئين',
      status: 'completed',
      date: '2026-03-20',
      deliveredDate: '2026-03-24',
      progress: 100,
    },
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'building':
        return {
          label: 'جاري التجميع',
          color: 'text-blue-400',
          bgColor: 'bg-blue-900/20',
          borderColor: 'border-blue-500/30',
          icon: Package,
        };
      case 'testing':
        return {
          label: 'قيد الفحص',
          color: 'text-violet-400',
          bgColor: 'bg-violet-900/20',
          borderColor: 'border-violet-500/30',
          icon: Clock,
        };
      case 'ready':
        return {
          label: 'جاهز للتسليم',
          color: 'text-green-400',
          bgColor: 'bg-green-900/20',
          borderColor: 'border-green-500/30',
          icon: Truck,
        };
      case 'completed':
        return {
          label: 'تم التسليم',
          color: 'text-gray-400',
          bgColor: 'bg-gray-900/20',
          borderColor: 'border-gray-500/30',
          icon: CheckCircle,
        };
      default:
        return {
          label: 'قيد المعالجة',
          color: 'text-gray-400',
          bgColor: 'bg-gray-900/20',
          borderColor: 'border-gray-500/30',
          icon: Clock,
        };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="px-6 py-5">
          <h1 className="text-2xl font-bold text-white mb-1">تتبع الطلبات</h1>
          <p className="text-sm text-gray-400">راقب حالة أجهزتك</p>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-6 pt-6 space-y-4">
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={40} className="text-gray-600" />
            </div>
            <h3 className="text-white font-bold mb-2">لا توجد طلبات</h3>
            <p className="text-gray-400 text-sm mb-6">ابدأ بطلب جهازك الأول</p>
            <button
              onClick={() => navigate('/app/builds')}
              className="bg-gradient-to-l from-violet-600 via-purple-600 to-blue-600 text-white px-8 py-3 rounded-xl font-bold"
            >
              تصفح الأجهزة
            </button>
          </div>
        ) : (
          orders.map((order, index) => {
            const statusInfo = getStatusInfo(order.status);
            const Icon = statusInfo.icon;

            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gray-900 border ${statusInfo.borderColor} rounded-2xl p-5`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-white font-bold mb-1">{order.buildName}</div>
                    <div className="text-sm text-gray-500">{order.id}</div>
                  </div>
                  <div className={`${statusInfo.bgColor} ${statusInfo.borderColor} border px-3 py-1.5 rounded-full flex items-center gap-2`}>
                    <Icon size={16} className={statusInfo.color} />
                    <span className={`text-sm font-medium ${statusInfo.color}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                {order.status !== 'completed' && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-400">التقدم</span>
                      <span className="text-violet-400 font-medium">{order.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-l from-violet-500 to-blue-500 rounded-full transition-all"
                        style={{ width: `${order.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Timeline */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">تاريخ الطلب</span>
                    <span className="text-white">{new Date(order.date).toLocaleDateString('ar-SA')}</span>
                  </div>
                  {order.estimatedDelivery && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">التسليم المتوقع</span>
                      <span className="text-violet-400 font-medium">
                        {new Date(order.estimatedDelivery).toLocaleDateString('ar-SA')}
                      </span>
                    </div>
                  )}
                  {order.deliveredDate && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">تم التسليم</span>
                      <span className="text-green-400">
                        {new Date(order.deliveredDate).toLocaleDateString('ar-SA')}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Info */}
      {orders.length > 0 && (
        <div className="px-6 pt-6">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-bold mb-2">💡 معلومة</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              نقوم بفحص شامل لكل جهاز قبل التسليم للتأكد من جودته وأدائه.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}