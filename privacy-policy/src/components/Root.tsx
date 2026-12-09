import { Outlet } from 'react-router';
import { BottomNav } from './BottomNav';
import { Toaster } from 'sonner@2.0.3';

export function Root() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <main className="pb-20">
        <Outlet />
      </main>
      <BottomNav />
      <Toaster position="top-center" dir="rtl" richColors />
    </div>
  );
}