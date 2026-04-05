'use client';

import { AppProvider } from '../components/providers/AppProvider';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />

          <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
            <div className="max-w-[1400px]">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  );
}
