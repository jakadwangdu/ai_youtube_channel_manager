import React from 'react';
import Button from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const QuickActions = ({ className = "" }) => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'generate-video',
      title: 'Generate Video',
      description: 'Create AI-powered video content',
      icon: 'Video',
      variant: 'default',
      path: '/video-generation',
      color: 'bg-primary text-primary-foreground'
    },
    {
      id: 'research-trends',
      title: 'Research Trends',
      description: 'Discover trending topics and keywords',
      icon: 'TrendingUp',
      variant: 'outline',
      path: '/trend-research',
      color: 'bg-secondary/10 text-secondary border-secondary/20'
    },
    {
      id: 'schedule-content',
      title: 'Schedule Content',
      description: 'Plan and schedule video publishing',
      icon: 'Calendar',
      variant: 'outline',
      path: '/dashboard',
      color: 'bg-accent/10 text-accent border-accent/20'
    }
  ];

  const handleActionClick = (path) => {
    navigate(path);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {quickActions?.map((action) => (
          <div
            key={action?.id}
            className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-elevation-1 cursor-pointer ${action?.color}`}
            onClick={() => handleActionClick(action?.path)}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Button
                  variant="ghost"
                  size="icon"
                  iconName={action?.icon}
                  iconSize={20}
                  className="w-10 h-10 hover:bg-white/10"
                />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-sm">{action?.title}</h4>
                <p className="text-xs opacity-80 mt-1">{action?.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-4 border-t border-border">
        <Button
          variant="ghost"
          fullWidth
          onClick={() => navigate('/channel-analytics')}
          iconName="BarChart3"
          iconPosition="left"
          iconSize={16}
        >
          View Analytics
        </Button>
      </div>
    </div>
  );
};

export default QuickActions;