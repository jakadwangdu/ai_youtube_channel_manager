import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ className = "" }) => {
  const [notifications, setNotifications] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Simulate real-time notifications
    const mockNotifications = [
      {
        id: 1,
        type: 'success',
        title: 'Video Processing Complete',
        message: '"Top 10 AI Tools 2024" has been successfully generated and is ready for review.',
        timestamp: new Date(Date.now() - 300000),
        action: { label: 'Review Video', onClick: () => {} }
      },
      {
        id: 2,
        type: 'trend',
        title: 'Trending Opportunity',
        message: 'The keyword "AI productivity" is trending up 45% in your niche.',
        timestamp: new Date(Date.now() - 900000),
        action: { label: 'Create Content', onClick: () => {} }
      },
      {
        id: 3,
        type: 'warning',
        title: 'Upload Schedule Conflict',
        message: 'Two videos are scheduled for the same time slot on March 15th.',
        timestamp: new Date(Date.now() - 1800000),
        action: { label: 'Resolve Conflict', onClick: () => {} }
      }
    ];

    setNotifications(mockNotifications);
    
    // Show notifications panel briefly when new notifications arrive
    const timer = setTimeout(() => {
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 5000);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return 'CheckCircle';
      case 'trend':
        return 'TrendingUp';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      case 'info':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'text-success bg-success/10 border-success/20';
      case 'trend':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'warning':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'error':
        return 'text-error bg-error/10 border-error/20';
      case 'info':
        return 'text-primary bg-primary/10 border-primary/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev?.filter(notification => notification?.id !== id));
  };

  const dismissAll = () => {
    setNotifications([]);
  };

  if (notifications?.length === 0) {
    return null;
  }

  return (
    <div className={`fixed top-20 right-4 z-100 w-80 max-w-[calc(100vw-2rem)] ${className}`}>
      <div className={`
        bg-card border border-border rounded-lg shadow-elevation-3 
        transform transition-all duration-300 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-95'}
      `}>
        <div className="flex items-center justify-between p-3 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={16} color="var(--color-primary)" />
            <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
            <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
              {notifications?.length}
            </span>
          </div>
          <Button
            variant="ghost"
            size="xs"
            onClick={dismissAll}
            iconName="X"
            iconSize={12}
          />
        </div>

        <div className="max-h-96 overflow-y-auto">
          {notifications?.map((notification) => (
            <div
              key={notification?.id}
              className={`
                p-3 border-l-4 border-b border-border last:border-b-0
                hover:bg-muted/30 transition-colors duration-200
                ${getNotificationColor(notification?.type)}
              `}
            >
              <div className="flex items-start space-x-3">
                <Icon 
                  name={getNotificationIcon(notification?.type)} 
                  size={16} 
                  className="mt-0.5 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {notification?.title}
                    </h4>
                    <button
                      onClick={() => dismissNotification(notification?.id)}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200 ml-2"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
                    {notification?.message}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatTimeAgo(notification?.timestamp)}
                    </span>
                    {notification?.action && (
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={notification?.action?.onClick}
                        className="text-xs"
                      >
                        {notification?.action?.label}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-border bg-muted/30">
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            iconName="Settings"
            iconPosition="left"
            iconSize={14}
          >
            Notification Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;