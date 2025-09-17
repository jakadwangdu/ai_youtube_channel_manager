import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ activities = [], onViewAll }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'video_generated':
        return 'Video';
      case 'video_published':
        return 'Upload';
      case 'trend_alert':
        return 'TrendingUp';
      case 'processing_complete':
        return 'CheckCircle';
      case 'processing_failed':
        return 'XCircle';
      case 'schedule_updated':
        return 'Calendar';
      default:
        return 'Bell';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'video_generated': case'video_published': case'processing_complete':
        return 'text-success';
      case 'trend_alert':
        return 'text-warning';
      case 'processing_failed':
        return 'text-error';
      case 'schedule_updated':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewAll}
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={14}
        >
          View All
        </Button>
      </div>
      <div className="divide-y divide-border max-h-96 overflow-y-auto">
        {activities?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Activity" size={32} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
            <p className="text-muted-foreground">No recent activity</p>
            <p className="text-sm text-muted-foreground mt-1">
              Your content generation and publishing activities will appear here
            </p>
          </div>
        ) : (
          activities?.map((activity) => (
            <div key={activity?.id} className="p-4 hover:bg-muted/30 transition-colors duration-200">
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center ${getActivityColor(activity?.type)}`}>
                  <Icon name={getActivityIcon(activity?.type)} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">
                      {activity?.title}
                    </p>
                    <span className="text-xs text-muted-foreground ml-2">
                      {formatTimeAgo(activity?.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {activity?.description}
                  </p>
                  {activity?.action && (
                    <div className="mt-2">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={activity?.action?.onClick}
                        iconName={activity?.action?.icon}
                        iconPosition="left"
                        iconSize={12}
                      >
                        {activity?.action?.label}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;