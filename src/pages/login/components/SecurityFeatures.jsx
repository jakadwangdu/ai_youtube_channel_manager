import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: 'Your data is protected with 256-bit SSL encryption'
    },
    {
      icon: 'Lock',
      title: 'Secure Authentication',
      description: 'OAuth 2.0 integration with YouTube API'
    },
    {
      icon: 'Eye',
      title: 'Privacy Protected',
      description: 'We never store your YouTube credentials'
    },
    {
      icon: 'CheckCircle',
      title: 'Google Certified',
      description: 'Verified YouTube API partner application'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="space-y-4">
        {/* Trust Header */}
        <div className="text-center">
          <h3 className="text-sm font-semibold text-foreground mb-2">
            Trusted by 10,000+ Content Creators
          </h3>
          <div className="flex items-center justify-center space-x-2">
            <div className="flex -space-x-1">
              {[1, 2, 3, 4, 5]?.map((i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={14}
                  color="currentColor"
                  className="text-warning fill-current"
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">4.9/5 rating</span>
          </div>
        </div>

        {/* Security Features Grid */}
        <div className="grid grid-cols-2 gap-3">
          {securityFeatures?.map((feature, index) => (
            <div
              key={index}
              className="p-3 bg-muted/30 border border-border rounded-lg"
            >
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon
                    name={feature?.icon}
                    size={14}
                    color="currentColor"
                    className="text-primary"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">
                    {feature?.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 leading-tight">
                    {feature?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compliance Badges */}
        <div className="flex items-center justify-center space-x-4 pt-2">
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} color="currentColor" className="text-success" />
            <span className="text-xs text-muted-foreground">GDPR Compliant</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Lock" size={12} color="currentColor" className="text-success" />
            <span className="text-xs text-muted-foreground">SOC 2 Certified</span>
          </div>
        </div>

        {/* Data Protection Notice */}
        <div className="p-3 bg-success/5 border border-success/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="ShieldCheck" size={14} color="currentColor" className="text-success mt-0.5" />
            <div className="text-xs text-success/80">
              <p className="font-medium text-success mb-1">Your Data is Safe</p>
              <p>
                We use industry-standard security measures and never access your 
                personal YouTube content without explicit permission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityFeatures;