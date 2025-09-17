import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const YouTubeAuthSection = ({ onYouTubeAuth, isAuthenticating }) => {
  const permissions = [
    {
      icon: 'Video',
      title: 'Video Management',
      description: 'Upload, edit, and manage your video content'
    },
    {
      icon: 'BarChart3',
      title: 'Analytics Access',
      description: 'View channel performance and audience insights'
    },
    {
      icon: 'Calendar',
      title: 'Scheduling',
      description: 'Schedule and publish videos automatically'
    },
    {
      icon: 'Hash',
      title: 'Metadata Management',
      description: 'Optimize titles, descriptions, and tags'
    },
    {
      icon: 'Users',
      title: 'Channel Information',
      description: 'Access channel details and subscriber data'
    },
    {
      icon: 'TrendingUp',
      title: 'Trend Analysis',
      description: 'Monitor trending topics and keywords'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Youtube" size={32} className="text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Connect Your YouTube Channel
        </h3>
        <p className="text-muted-foreground">
          Authorize access to enable automated content creation and management
        </p>
      </div>
      {/* Permissions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {permissions?.map((permission, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={permission?.icon} size={16} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground">
                {permission?.title}
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                {permission?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Security Notice */}
      <div className="bg-success/10 border border-success/20 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-success flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-success mb-1">
              Secure & Private
            </h4>
            <p className="text-xs text-success/80">
              Your YouTube credentials are encrypted and stored securely. We only access the permissions you grant and never share your data with third parties.
            </p>
          </div>
        </div>
      </div>
      {/* Authorization Button */}
      <Button
        variant="default"
        size="lg"
        fullWidth
        onClick={onYouTubeAuth}
        loading={isAuthenticating}
        iconName="Youtube"
        iconPosition="left"
        disabled={isAuthenticating}
      >
        {isAuthenticating ? 'Connecting to YouTube...' : 'Connect YouTube Channel'}
      </Button>
      {/* Help Text */}
      <div className="mt-4 text-center">
        <p className="text-xs text-muted-foreground">
          You'll be redirected to YouTube to authorize access. This process is secure and managed by Google.
        </p>
      </div>
    </div>
  );
};

export default YouTubeAuthSection;