import { Home, Wrench, ClipboardList, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'الرئيسية', path: '/' },
    { icon: Wrench, label: 'الخدمات', path: '/services' },
    { icon: ClipboardList, label: 'سجل الطلبات', path: '/orders' },
    { icon: User, label: 'حسابي', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      {/* Translucent Glass Dock */}
      <div className="max-w-md mx-auto px-4 pb-4">
        <div className="backdrop-blur-xl bg-white/70 border border-gray-200/30 rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-around px-2 py-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="relative flex flex-col items-center gap-1 px-4 py-2 transition-all duration-300"
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full" />
                  )}
                  
                  {/* Icon */}
                  <div className={`transition-all duration-300 ${
                    isActive 
                      ? 'text-cyan-500 scale-110' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}>
                    <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  
                  {/* Label */}
                  <span className={`text-[10px] font-medium transition-all duration-300 ${
                    isActive 
                      ? 'text-gray-900 font-semibold' 
                      : 'text-gray-600'
                  }`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
