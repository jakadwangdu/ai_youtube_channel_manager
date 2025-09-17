import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationSteps = ({ currentStep = 1 }) => {
  const steps = [
    {
      number: 1,
      title: 'Create Account',
      description: 'Enter your personal information and create secure credentials',
      icon: 'UserPlus'
    },
    {
      number: 2,
      title: 'Verify Email',
      description: 'Check your inbox and click the verification link',
      icon: 'Mail'
    },
    {
      number: 3,
      title: 'Connect YouTube',
      description: 'Authorize access to your YouTube channel',
      icon: 'Youtube'
    },
    {
      number: 4,
      title: 'Setup Complete',
      description: 'Start creating automated content for your channel',
      icon: 'CheckCircle'
    }
  ];

  const getStepStatus = (stepNumber) => {
    if (stepNumber < currentStep) return 'completed';
    if (stepNumber === currentStep) return 'active';
    return 'pending';
  };

  const getStepStyles = (status) => {
    switch (status) {
      case 'completed':
        return {
          circle: 'bg-success text-success-foreground',
          line: 'bg-success',
          text: 'text-foreground',
          description: 'text-muted-foreground'
        };
      case 'active':
        return {
          circle: 'bg-primary text-primary-foreground ring-4 ring-primary/20',
          line: 'bg-muted',
          text: 'text-foreground font-semibold',
          description: 'text-foreground'
        };
      case 'pending':
        return {
          circle: 'bg-muted text-muted-foreground',
          line: 'bg-muted',
          text: 'text-muted-foreground',
          description: 'text-muted-foreground'
        };
      default:
        return {
          circle: 'bg-muted text-muted-foreground',
          line: 'bg-muted',
          text: 'text-muted-foreground',
          description: 'text-muted-foreground'
        };
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
        Registration Process
      </h3>
      <div className="relative">
        {steps?.map((step, index) => {
          const status = getStepStatus(step?.number);
          const styles = getStepStyles(status);
          const isLast = index === steps?.length - 1;

          return (
            <div key={step?.number} className="relative">
              {/* Step Content */}
              <div className="flex items-start space-x-4 pb-8">
                {/* Step Circle */}
                <div className="relative flex-shrink-0">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    transition-all duration-300 ${styles?.circle}
                  `}>
                    {status === 'completed' ? (
                      <Icon name="Check" size={16} />
                    ) : (
                      <Icon name={step?.icon} size={16} />
                    )}
                  </div>
                  
                  {/* Connecting Line */}
                  {!isLast && (
                    <div className={`
                      absolute top-10 left-1/2 transform -translate-x-1/2
                      w-0.5 h-8 ${styles?.line} transition-all duration-300
                    `} />
                  )}
                </div>

                {/* Step Details */}
                <div className="flex-1 min-w-0 pt-1">
                  <h4 className={`text-sm font-medium transition-all duration-300 ${styles?.text}`}>
                    {step?.title}
                  </h4>
                  <p className={`text-xs mt-1 transition-all duration-300 ${styles?.description}`}>
                    {step?.description}
                  </p>
                  
                  {/* Active Step Indicator */}
                  {status === 'active' && (
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse-subtle" />
                      <span className="text-xs text-primary font-medium">
                        Current Step
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Progress</span>
          <span>{Math.round(((currentStep - 1) / (steps?.length - 1)) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep - 1) / (steps?.length - 1)) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default RegistrationSteps;