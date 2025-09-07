import React, { useState } from 'react';
import TopBar from './TopBar';
import SidebarNav from './SidebarNav';
import RightRail from './RightRail';
import { Menu, X } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRightRailOpen, setIsRightRailOpen] = useState(false);

  return (
    <div className="min-h-screen bg-studia">
      <TopBar 
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        onRightRailToggle={() => setIsRightRailOpen(!isRightRailOpen)}
      />
      
      <div className="xl:grid xl:grid-cols-[280px,1fr,320px] lg:grid lg:grid-cols-[280px,1fr] gap-0">
        {/* Mobile overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`
          fixed lg:sticky top-16 left-0 h-screen-safe w-80 lg:w-auto z-50 lg:z-auto
          transform lg:transform-none transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <SidebarNav onItemClick={() => setIsMobileMenuOpen(false)} />
        </div>
        
        {/* Main Content */}
        <main className="min-h-screen-safe overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
        
        {/* Right Rail - Desktop */}
        <div className="hidden xl:block sticky top-16 h-screen-safe overflow-y-auto">
          <RightRail />
        </div>
        
        {/* Right Rail - Mobile/Tablet Drawer */}
        {isRightRailOpen && (
          <div className="fixed inset-0 bg-black/50 z-40 xl:hidden" onClick={() => setIsRightRailOpen(false)}>
            <div 
              className="absolute right-0 top-0 h-full w-80 bg-background border-l border-border p-6 overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary">Activity</h2>
                <button
                  onClick={() => setIsRightRailOpen(false)}
                  className="p-2 text-text-secondary hover:text-text-primary focus-ring rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <RightRail />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Layout;