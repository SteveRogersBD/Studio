import React from 'react';
import { Play, Star } from 'lucide-react';

interface ReviewCardProps {
  term: string;
  definition: string;
  subject: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ term, definition, subject }) => {
  return (
    <div className="bg-card-elevated border border-border rounded-xl p-4 hover:border-neon-teal/30 transition-colors group">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary text-sm mb-1">{term}</h3>
          <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
            {definition}
          </p>
        </div>
        <button className="ml-2 p-1 text-neon-teal opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neon-teal/10 rounded-md">
          <Star className="h-3 w-3" />
        </button>
      </div>
      
      <div className="flex items-center justify-between mt-3">
        <span className="text-xs font-medium px-2 py-1 bg-background text-neon-teal rounded-full">
          {subject}
        </span>
        <button className="flex items-center gap-1 text-xs font-medium text-neon-teal hover:text-neon-aqua transition-colors">
          <Play className="h-3 w-3" />
          Review
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;