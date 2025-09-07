import React from 'react';
import ReviewCard from './ReviewCard';
import { Clock, FileText, Brain, Download } from 'lucide-react';

const RightRail: React.FC = () => {
  const reviewCards = [
    {
      term: 'Machine Learning',
      definition: 'A method of data analysis that automates analytical model building...',
      subject: 'AI/CS',
    },
    {
      term: 'Neural Networks',
      definition: 'Computing systems inspired by biological neural networks...',
      subject: 'AI/CS',
    },
    {
      term: 'Photosynthesis',
      definition: 'The process by which green plants and some organisms use sunlight...',
      subject: 'Biology',
    },
    {
      term: 'Calculus',
      definition: 'Mathematical study of continuous change...',
      subject: 'Math',
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'note',
      title: 'Created "Quantum Physics Notes"',
      time: '2 hours ago',
      icon: FileText,
    },
    {
      id: 2,
      type: 'quiz',
      title: 'Generated Biology Quiz',
      time: '4 hours ago',
      icon: Brain,
    },
    {
      id: 3,
      type: 'export',
      title: 'Exported Math Study Guide',
      time: '6 hours ago',
      icon: Download,
    },
    {
      id: 4,
      type: 'note',
      title: 'Updated Chemistry Notes',
      time: '1 day ago',
      icon: FileText,
    },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Review from Yesterday */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-neon-purple rounded-full"></div>
          <h2 className="text-lg font-semibold text-text-primary">Review from Yesterday</h2>
        </div>
        <div className="space-y-3">
          {reviewCards.map((card, index) => (
            <ReviewCard key={index} {...card} />
          ))}
        </div>
        <button className="w-full mt-4 py-2 px-4 bg-gradient-purple text-white font-medium rounded-2xl hover:shadow-lg transition-all duration-200 glow-hover-purple">
          Review All Cards
        </button>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-neon-teal rounded-full"></div>
          <h2 className="text-lg font-semibold text-text-primary">Recent Activity</h2>
        </div>
        <div className="space-y-3">
          {recentActivities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex items-start gap-3 p-3 bg-card-elevated rounded-xl border border-border hover:bg-opacity-80 transition-colors cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="h-4 w-4 text-neon-teal" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {activity.title}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3 text-text-secondary" />
                    <span className="text-xs text-text-secondary">{activity.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RightRail;