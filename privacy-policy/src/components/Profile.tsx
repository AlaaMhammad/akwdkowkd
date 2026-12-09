import { User, Phone, MapPin, Calendar, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export function Profile() {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const user = {
    name: 'أحمد العتيبي',
    phone: '0501234567',
    email: 'ahmed@example.com',
  };

  const bookings = [
    {
      id: 1,
      package: 'باقة احترافية',
      date: '2026-03-28',
      time: '10:00',
      status: 'مؤكد',
      address: 'الرياض، حي النرجس',
    },
    {
      id: 2,
      package: 'باقة متوسطة',
      date: '2026-02-15',
      time: '14:00',
      status: 'مكتمل',
      address: 'الرياض، حي الملقا',
    },
  ];

  const handleLogout = () => {
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-6 pb-8" dir="rtl">
      {/* Header */}
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">الملف الشخصي</h1>
        <p className="text-sm text-gray-500">معلوماتك وحجوزاتك</p>
      </div>

      {/* User Info */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center">
              <User size={32} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-gray-900 text-lg mb-1">{user.name}</div>
              <div className="text-sm text-gray-500">{user.email}</div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-3 text-gray-700">
              <Phone size={18} className="text-gray-400" />
              <span>{user.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings */}
      <div className="px-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">حجوزاتي</h2>
        
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-2xl p-5 shadow-md border border-gray-100"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-gray-900 mb-1">{booking.package}</div>
                  <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    booking.status === 'مؤكد'
                      ? 'bg-cyan-100 text-cyan-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {booking.status}
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <ChevronLeft size={20} />
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={16} className="text-gray-400" />
                  <span>{new Date(booking.date).toLocaleDateString('ar-SA')} - {booking.time}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={16} className="text-gray-400" />
                  <span>{booking.address}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings & Links */}
      <div className="px-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">الإعدادات والمساعدة</h2>
        
        <div className="space-y-3">
          <button
            onClick={() => navigate('/privacy')}
            className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-right hover:border-cyan-300 transition-all flex items-center justify-between"
          >
            <span className="font-medium text-gray-900">سياسة الخصوصية</span>
            <ChevronLeft size={20} className="text-gray-400" />
          </button>

          <button
            onClick={() => navigate('/terms')}
            className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-right hover:border-cyan-300 transition-all flex items-center justify-between"
          >
            <span className="font-medium text-gray-900">الشروط والأحكام</span>
            <ChevronLeft size={20} className="text-gray-400" />
          </button>

          <button
            onClick={() => navigate('/support')}
            className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-right hover:border-cyan-300 transition-all flex items-center justify-between"
          >
            <span className="font-medium text-gray-900">المساعدة والدعم</span>
            <ChevronLeft size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Logout & Delete */}
      <div className="px-6 space-y-3">
        <button
          onClick={handleLogout}
          className="w-full bg-gray-100 text-gray-900 py-4 rounded-2xl font-semibold hover:bg-gray-200 transition-all"
        >
          تسجيل الخروج
        </button>

        <button
          onClick={() => setShowDeleteModal(true)}
          className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-semibold hover:bg-red-100 transition-all"
        >
          حذف الحساب
        </button>
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-3">تأكيد حذف الحساب</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف حسابك؟ لن تتمكن من استعادة بياناتك بعد الحذف.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-gray-100 text-gray-900 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              >
                إلغاء
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-all"
              >
                حذف الحساب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}