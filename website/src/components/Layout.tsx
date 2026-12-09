import { Outlet, useNavigate, useLocation } from 'react-router';
import { Home, Monitor, Package, User } from 'lucide-react';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/app', icon: Home, label: 'الرئيسية' },
    { path: '/app/builds', icon: Monitor, label: 'الأجهزة' },
    { path: '/app/tracking', icon: Package, label: 'الطلبات' },
    { path: '/app/profile', icon: User, label: 'الملف' },
  ];

  return (
    <div className="min-h-screen bg-gray-950" dir="rtl">
      <div className="max-w-[470px] mx-auto bg-black min-h-screen pb-20 relative">
        <Outlet />
        
        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[470px] bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 z-50">
          <div className="px-6 py-3">
            <div className="flex items-center justify-around">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex flex-col items-center gap-1 transition-all ${
                      isActive 
                        ? 'text-violet-400' 
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}