import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Bank-Level Security',
      description: 'Your data is protected with 256-bit SSL encryption'
    },
    {
      icon: 'Lock',
      title: 'GDPR Compliant',
      description: 'Full compliance with data protection regulations'
    },
    {
      icon: 'CheckCircle',
      title: 'Google Certified',
      description: 'Official YouTube API partner with verified credentials'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Content Creator',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
      content: `AI YouTube Manager transformed my channel! I've grown from 1K to 50K subscribers in just 6 months with automated content creation.`,metrics: '50K subscribers gained'
    },
    {
      name: 'Mike Chen',role: 'Digital Marketer',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
      content: `Managing 15 client channels became effortless. The AI generates perfect titles and thumbnails that consistently get high CTR.`,
      metrics: '15 channels managed'
    },
    {
      name: 'Emma Rodriguez',role: 'Small Business Owner',avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',content: `Finally, a solution that handles everything from video creation to publishing. My ROI increased by 300% in the first quarter.`,metrics: '300% ROI increase'
    }
  ];

  const stats = [
    {
      number: '50K+',
      label: 'Active Creators',
      icon: 'Users'
    },
    {
      number: '2M+',
      label: 'Videos Generated',
      icon: 'Video'
    },
    {
      number: '99.9%',
      label: 'Uptime',
      icon: 'Zap'
    },
    {
      number: '24/7',
      label: 'Support',
      icon: 'HeadphonesIcon'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Security Features */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
          Enterprise-Grade Security
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name={feature?.icon} size={24} className="text-success" />
              </div>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {feature?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Platform Stats */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
          Trusted by Creators Worldwide
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name={stat?.icon} size={20} className="text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground">
                {stat?.number}
              </div>
              <div className="text-xs text-muted-foreground">
                {stat?.label}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Testimonials */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
          What Creators Are Saying
        </h3>
        <div className="space-y-6">
          {testimonials?.map((testimonial, index) => (
            <div key={index} className="border-l-4 border-primary pl-4">
              <div className="flex items-start space-x-3 mb-3">
                <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm font-semibold text-foreground">
                      {testimonial?.name}
                    </h4>
                    <span className="text-xs text-muted-foreground">
                      {testimonial?.role}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon key={i} name="Star" size={12} className="text-accent fill-current" />
                    ))}
                    <span className="text-xs text-success font-medium ml-2">
                      {testimonial?.metrics}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground italic">
                "{testimonial?.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Certifications */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
          Certifications & Partnerships
        </h3>
        <div className="flex items-center justify-center space-x-8 opacity-60">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={20} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">SOC 2 Certified</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Youtube" size={20} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">YouTube Partner</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={20} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">ISO 27001</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;