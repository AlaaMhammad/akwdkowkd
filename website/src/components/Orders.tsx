import { motion } from 'motion/react';
import { 
  ClipboardList, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Package,
  ChevronLeft,
  Calendar,
  Wrench
} from 'lucide-react';
import { orders } from '../lib/orders';
import { useState } from 'react';

export function Orders() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مكتمل':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'جاري العمل':
        return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      case 'قيد الانتظار':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'ملغي':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'مكتمل':
        return <CheckCircle2 size={16} />;
      case 'جاري العمل':
        return <Wrench size={16} />;
      case 'قيد الانتظار':
        return <Clock size={16} />;
      case 'ملغي':
        return <XCircle size={16} />;
      default:
        return <Package size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-200/50">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-black text-gray-900 mb-1">سجل الطلبات</h1>
          <p className="text-sm text-gray-500">{orders.length} طلب نشط</p>
        </div>
      </header>

      {/* Stats */}
      <section className="max-w-md mx-auto px-4 py-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl p-4 text-center shadow-lg">
            <div className="text-2xl font-black text-white mb-1">
              {orders.filter(o => o.status === 'جاري العمل').length}
            </div>
            <div className="text-xs text-cyan-50">جاري العمل</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-4 text-center shadow-lg">
            <div className="text-2xl font-black text-white mb-1">
              {orders.filter(o => o.status === 'مكتمل').length}
            </div>
            <div className="text-xs text-emerald-50">مكتمل</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-4 text-center shadow-lg">
            <div className="text-2xl font-black text-white mb-1">
              {orders.filter(o => o.status === 'قيد الانتظار').length}
            </div>
            <div className="text-xs text-amber-50">قيد الانتظار</div>
          </div>
        </div>
      </section>

      {/* Orders List */}
      <section className="max-w-md mx-auto px-4 pb-6">
        <div className="space-y-4">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg"
            >
              {/* Order Header */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-start gap-3 mb-3">
                  {/* Device Image */}
                  <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-xl overflow-hidden">
                    <img 
                      src={order.deviceImage} 
                      alt={order.deviceName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Order Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="font-bold text-gray-900 text-sm leading-tight mb-0.5">
                          {order.serviceName}
                        </h3>
                        <p className="text-xs text-gray-600">{order.deviceName}</p>
                      </div>
                      <div className="text-left flex-shrink-0">
                        <div className="text-base font-black text-gray-900">{order.price} ر.س</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span>{order.status}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-[10px] text-gray-500">
                        <Calendar size={10} />
                        <span>{order.orderDate}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order ID */}
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">رقم الطلب: {order.id}</span>
                  <button 
                    onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                    className="text-cyan-600 font-semibold flex items-center gap-1 hover:text-cyan-700"
                  >
                    <span>تتبع الطلب</span>
                    <ChevronLeft size={14} className={`transition-transform ${selectedOrder === order.id ? 'rotate-90' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Tracking Steps - Collapsible */}
              {selectedOrder === order.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="p-4 bg-gray-50"
                >
                  <h4 className="text-sm font-bold text-gray-900 mb-3">تتبع الطلب</h4>
                  
                  <div className="space-y-3">
                    {order.trackingSteps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start gap-3">
                        {/* Step Icon */}
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          step.completed 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          {step.completed ? (
                            <CheckCircle2 size={16} />
                          ) : (
                            <div className="w-2 h-2 bg-current rounded-full" />
                          )}
                        </div>

                        {/* Step Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-sm font-semibold ${
                              step.completed ? 'text-gray-900' : 'text-gray-500'
                            }`}>
                              {step.step}
                            </span>
                            {step.date && (
                              <span className="text-[10px] text-gray-500">{step.date}</span>
                            )}
                          </div>
                        </div>

                        {/* Connector Line */}
                        {stepIndex < order.trackingSteps.length - 1 && (
                          <div className={`absolute right-[34px] w-0.5 h-6 mt-8 ${
                            step.completed ? 'bg-emerald-300' : 'bg-gray-200'
                          }`} style={{ marginRight: '18px' }} />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Contact Support */}
                  {order.status === 'جاري العمل' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <button className="w-full bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors">
                        تواصل مع الدعم
                      </button>
                    </div>
                  )}

                  {/* Completion Info */}
                  {order.status === 'مكتمل' && order.completionDate && (
                    <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                      <CheckCircle2 className="text-emerald-600 mx-auto mb-1" size={20} />
                      <div className="text-xs font-semibold text-emerald-700 mb-0.5">
                        تم إكمال الطلب بنجاح
                      </div>
                      <div className="text-[10px] text-emerald-600">
                        {order.completionDate}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Empty State (if no orders) */}
      {orders.length === 0 && (
        <div className="max-w-md mx-auto px-4 py-20 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardList size={40} className="text-cyan-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد طلبات</h3>
          <p className="text-gray-500 mb-6">لم تقم بحجز أي خدمة بعد</p>
          <button className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white px-8 py-3 rounded-xl font-semibold">
            تصفح الخدمات
          </button>
        </div>
      )}
    </div>
  );
}
