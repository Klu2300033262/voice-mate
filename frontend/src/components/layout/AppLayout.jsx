import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import MobileNavigation from './MobileNavigation.jsx';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-charcoal-950 bg-[radial-gradient(ellipse_at_top,rgba(182,245,75,0.06),transparent_55%)]">
      <Sidebar />
      <div className="lg:pl-64">
        <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-6 sm:px-8 lg:pb-16 lg:pt-10">
          <Outlet />
        </main>
      </div>
      <MobileNavigation />
    </div>
  );
}
