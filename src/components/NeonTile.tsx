import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface NeonTileProps {
  title: string;
  icon: LucideIcon;
  gradient: 'teal' | 'purple' | 'orange' | 'green';
  onClick: () => void;
}

const NeonTile: React.FC<NeonTileProps> = ({ title, icon: Icon, gradient, onClick }) => {
  const gradientClasses = {
    teal: 'border-gradient-teal glow-hover-teal',
    purple: 'border-gradient-purple glow-hover-purple',
    orange: 'border-gradient-orange glow-hover-orange',
    green: 'border-gradient-green glow-hover-green',
  };

  return (
    <button
      onClick={onClick}
      className={`
        relative w-full aspect-square rounded-2xl p-6 
        transition-all duration-300 ease-out hover:scale-105 
        ${gradientClasses[gradient]}
        group focus-ring
      `}
    >
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
        <div className="relative">
          <Icon className="h-12 w-12 text-text-primary group-hover:scale-110 transition-transform duration-200" />
        </div>
        <span className="text-base font-semibold text-text-primary group-hover:text-white transition-colors">
          {title}
        </span>
      </div>
    </button>
  );
};

export default NeonTile;