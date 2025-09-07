import React from 'react';
import { FileText, ExternalLink, Calendar, Tag } from 'lucide-react';

interface NoteCardProps {
  title: string;
  subject: string;
  createdAt: string;
  preview?: string;
  isPinned?: boolean;
}

const NoteCard: React.FC<NoteCardProps> = ({ 
  title, 
  subject, 
  createdAt, 
  preview, 
  isPinned = false 
}) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-4 hover:border-border/60 hover:bg-card/80 transition-all duration-200 group cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="w-10 h-10 rounded-xl bg-card-elevated flex items-center justify-center flex-shrink-0">
            <FileText className="h-5 w-5 text-neon-purple" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text-primary text-sm mb-1 truncate group-hover:text-neon-teal transition-colors">
              {title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Calendar className="h-3 w-3" />
              <span>{createdAt}</span>
            </div>
          </div>
        </div>
        
        {isPinned && (
          <div className="w-2 h-2 bg-neon-orange rounded-full flex-shrink-0"></div>
        )}
      </div>
      
      {preview && (
        <p className="text-xs text-text-secondary line-clamp-2 mb-3 leading-relaxed">
          {preview}
        </p>
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Tag className="h-3 w-3 text-text-secondary" />
          <span className="text-xs font-medium px-2 py-1 bg-card-elevated text-neon-aqua rounded-full">
            {subject}
          </span>
        </div>
        
        <button className="flex items-center gap-1 text-xs font-medium text-neon-teal hover:text-neon-aqua transition-colors opacity-0 group-hover:opacity-100">
          <ExternalLink className="h-3 w-3" />
          Open PDF
        </button>
      </div>
    </div>
  );
};

export default NoteCard;