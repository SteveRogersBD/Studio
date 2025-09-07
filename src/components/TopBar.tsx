import React from 'react';
import { Search, Menu, Activity } from 'lucide-react';

interface TopBarProps {
  onMobileMenuToggle: () => void;
  onRightRailToggle: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onMobileMenuToggle, onRightRailToggle }) => {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden p-2 text-text-secondary hover:text-text-primary focus-ring rounded-lg transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-teal flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-semibold text-text-primary hidden sm:block">Studia</span>
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-2xl mx-4 sm:mx-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search notes, flashcards, recordings..."
              className="w-full h-10 pl-12 pr-4 bg-card-elevated border border-border rounded-full text-text-primary placeholder-text-secondary focus-ring transition-all duration-200"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Streak */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gradient-orange rounded-full">
            <span className="text-white text-sm">🔥</span>
            <span className="text-white text-sm font-medium">3-day streak</span>
          </div>
          
          {/* Activity Toggle (Mobile/Tablet) */}
          <button
            onClick={onRightRailToggle}
            className="xl:hidden p-2 text-text-secondary hover:text-text-primary focus-ring rounded-lg transition-colors"
          >
            <Activity className="h-5 w-5" />
          </button>
          
          {/* Profile */}
          <div className="w-8 h-8 rounded-full bg-gradient-purple flex items-center justify-center cursor-pointer">
            <span className="text-white font-medium text-sm">A</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;