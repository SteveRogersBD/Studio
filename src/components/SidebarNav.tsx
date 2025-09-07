import React, { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  Camera, 
  Mic, 
  Youtube, 
  CreditCard, 
  Settings,
  ChevronRight
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: string;
}

interface SidebarNavProps {
  onItemClick: () => void;
}

const SidebarNav: React.FC<SidebarNavProps> = ({ onItemClick }) => {
  const [activeItem, setActiveItem] = useState('home');

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: Home, href: '#' },
    { id: 'library', label: 'Library', icon: BookOpen, href: '#', badge: '12' },
    { id: 'capture', label: 'Capture', icon: Camera, href: '#' },
    { id: 'record', label: 'Record', icon: Mic, href: '#' },
    { id: 'youtube', label: 'YouTube → Notes', icon: Youtube, href: '#' },
    { id: 'flashcards', label: 'Flashcards', icon: CreditCard, href: '#', badge: '24' },
    { id: 'settings', label: 'Settings', icon: Settings, href: '#' },
  ];

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
    onItemClick();
  };

  return (
    <div className="bg-card border-r border-border h-full w-full overflow-y-auto">
      <div className="p-6">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all duration-200 group
                  ${isActive 
                    ? 'nav-active text-text-primary' 
                    : 'nav-hover text-text-secondary hover:text-text-primary'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className="px-2 py-1 text-xs font-medium bg-card-elevated text-text-secondary rounded-full">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-50 transition-opacity" />
                </div>
              </button>
            );
          })}
        </nav>
        
        {/* Study Progress */}
        <div className="mt-8 p-4 bg-card-elevated rounded-2xl border border-border">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-neon-green rounded-full"></div>
            <span className="text-sm font-medium text-text-primary">Study Progress</span>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-text-secondary">This Week</span>
                <span className="text-text-primary">14h 30m</span>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden">
                <div className="h-full w-3/4 gradient-teal rounded-full"></div>
              </div>
            </div>
            <div className="text-xs text-text-secondary">
              Goal: 20 hours/week
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarNav;