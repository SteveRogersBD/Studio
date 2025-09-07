import React from 'react';
import StatCard from '../components/StatCard';
import NeonTile from '../components/NeonTile';
import NoteCard from '../components/NoteCard';
import { 
  FileText, 
  CreditCard, 
  Clock, 
  Camera, 
  Mic, 
  Youtube, 
  Brain,
  Star,
  ArrowRight
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Notes Created',
      value: '47',
      subtitle: 'This week',
      icon: FileText,
      trend: { value: '12%', isPositive: true },
    },
    {
      title: 'Flashcards',
      value: '234',
      subtitle: 'Ready to review',
      icon: CreditCard,
      trend: { value: '8%', isPositive: true },
    },
    {
      title: 'Study Hours',
      value: '14.5h',
      subtitle: 'This week',
      icon: Clock,
      trend: { value: '2h', isPositive: true },
    },
  ];

  const quickActions = [
    { title: 'Snap Notes', icon: Camera, gradient: 'teal' as const },
    { title: 'Record Lecture', icon: Mic, gradient: 'purple' as const },
    { title: 'YouTube → Notes', icon: Youtube, gradient: 'orange' as const },
    { title: 'Flashcards / Quiz', icon: Brain, gradient: 'green' as const },
  ];

  const recentNotes = [
    {
      title: 'Quantum Mechanics Fundamentals',
      subject: 'Physics',
      createdAt: '2 hours ago',
      preview: 'Wave-particle duality, uncertainty principle, and quantum superposition form the foundation of quantum mechanics...',
    },
    {
      title: 'Machine Learning Algorithms',
      subject: 'Computer Science',
      createdAt: '1 day ago',
      preview: 'Supervised learning algorithms including linear regression, decision trees, and neural networks...',
    },
    {
      title: 'Organic Chemistry Reactions',
      subject: 'Chemistry',
      createdAt: '2 days ago',
      preview: 'Substitution and elimination reactions, stereochemistry, and reaction mechanisms...',
    },
    {
      title: 'European History 1800-1900',
      subject: 'History',
      createdAt: '3 days ago',
      preview: 'Industrial revolution, nationalism, and political changes across European nations...',
    },
  ];

  const pinnedNotes = [
    {
      title: 'Final Exam Study Guide',
      subject: 'Mathematics',
      createdAt: '1 week ago',
      preview: 'Comprehensive review of calculus, linear algebra, and differential equations...',
      isPinned: true,
    },
    {
      title: 'Research Paper Draft',
      subject: 'Literature',
      createdAt: '3 days ago',
      preview: 'Analysis of modernist themes in 20th century American literature...',
      isPinned: true,
    },
  ];

  const handleQuickAction = (action: string) => {
    console.log(`Clicked: ${action}`);
  };

  return (
    <div className="space-y-8">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Hi, Alex 👋
          </h1>
          <p className="text-lg text-text-secondary">Ready to study?</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-orange rounded-2xl">
          <span className="text-white text-lg">🔥</span>
          <span className="text-white font-semibold">3-day streak</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <NeonTile
              key={index}
              title={action.title}
              icon={action.icon}
              gradient={action.gradient}
              onClick={() => handleQuickAction(action.title)}
            />
          ))}
        </div>
      </div>

      {/* Pinned Notes */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Star className="h-5 w-5 text-neon-orange" />
          <h2 className="text-xl font-semibold text-text-primary">Pinned Notes</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {pinnedNotes.map((note, index) => (
            <NoteCard key={index} {...note} />
          ))}
        </div>
      </div>

      {/* Recent Notes */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Recent Notes</h2>
          <button className="flex items-center gap-2 text-sm font-medium text-neon-teal hover:text-neon-aqua transition-colors">
            View All
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {recentNotes.map((note, index) => (
            <NoteCard key={index} {...note} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;