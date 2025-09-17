import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const GenerationProgressModal = ({ 
  isOpen, 
  onClose, 
  onCancel,
  generationData,
  className = "" 
}) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(300); // 5 minutes in seconds
  const [elapsedTime, setElapsedTime] = useState(0);

  const generationSteps = [
    {
      id: 'analyzing',
      title: 'Analyzing Content',
      description: 'Processing your topic and parameters',
      icon: 'Search',
      duration: 30
    },
    {
      id: 'script',
      title: 'Generating Script',
      description: 'Creating AI-powered video script',
      icon: 'FileText',
      duration: 60
    },
    {
      id: 'visuals',
      title: 'Creating Visuals',
      description: 'Generating images and graphics',
      icon: 'Image',
      duration: 90
    },
    {
      id: 'audio',
      title: 'Processing Audio',
      description: 'Generating voice-over and music',
      icon: 'Volume2',
      duration: 60
    },
    {
      id: 'editing',
      title: 'Video Assembly',
      description: 'Combining all elements together',
      icon: 'Film',
      duration: 45
    },
    {
      id: 'finalizing',
      title: 'Finalizing',
      description: 'Optimizing and preparing for upload',
      icon: 'CheckCircle',
      duration: 15
    }
  ];

  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
      
      // Simulate progress
      setProgress(prev => {
        const newProgress = Math.min(prev + (Math.random() * 2), 100);
        
        // Update current step based on progress
        const stepIndex = Math.floor((newProgress / 100) * generationSteps?.length);
        setCurrentStep(Math.min(stepIndex, generationSteps?.length - 1));
        
        // Update estimated time
        if (newProgress > 0) {
          const totalEstimated = (elapsedTime / newProgress) * 100;
          setEstimatedTime(Math.max(totalEstimated - elapsedTime, 0));
        }
        
        return newProgress;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, elapsedTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-context"
        onClick={onClose}
      ></div>
      {/* Modal */}
      <div className={`
        relative bg-card border border-border rounded-lg shadow-elevation-3 
        w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden
        ${className}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Generating Your Video
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {generationData?.topic || 'AI-powered video creation in progress'}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
              iconSize={16}
            />
          </div>
        </div>

        {/* Progress Content */}
        <div className="p-6 space-y-6">
          {/* Overall Progress */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                Overall Progress
              </span>
              <span className="text-sm font-medium text-foreground">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div 
                className="bg-primary h-3 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse-subtle"></div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Elapsed: {formatTime(elapsedTime)}</span>
              <span>Estimated remaining: {formatTime(Math.round(estimatedTime))}</span>
            </div>
          </div>

          {/* Step Progress */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Generation Steps</h3>
            <div className="space-y-3">
              {generationSteps?.map((step, index) => (
                <div 
                  key={step?.id}
                  className={`
                    flex items-center space-x-4 p-3 rounded-lg transition-all duration-300
                    ${index === currentStep 
                      ? 'bg-primary/10 border border-primary/20' 
                      : index < currentStep 
                        ? 'bg-success/10 border border-success/20' :'bg-muted/50 border border-transparent'
                    }
                  `}
                >
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${index === currentStep 
                      ? 'bg-primary text-primary-foreground' 
                      : index < currentStep 
                        ? 'bg-success text-success-foreground'
                        : 'bg-muted text-muted-foreground'
                    }
                  `}>
                    {index < currentStep ? (
                      <Icon name="Check" size={16} color="currentColor" />
                    ) : index === currentStep ? (
                      <Icon 
                        name={step?.icon} 
                        size={16} 
                        color="currentColor"
                        className="animate-pulse-subtle"
                      />
                    ) : (
                      <Icon name={step?.icon} size={16} color="currentColor" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className={`
                      font-medium text-sm
                      ${index === currentStep 
                        ? 'text-primary' 
                        : index < currentStep 
                          ? 'text-success' :'text-foreground'
                      }
                    `}>
                      {step?.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {step?.description}
                    </div>
                  </div>
                  {index === currentStep && (
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Generation Details */}
          <div className="bg-muted rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-foreground text-sm">Generation Details</h4>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-muted-foreground">Type:</span>
                <span className="text-foreground ml-2 capitalize">
                  {generationData?.type || 'Tutorial'}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Duration:</span>
                <span className="text-foreground ml-2">
                  {generationData?.duration || '2-5 minutes'}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Quality:</span>
                <span className="text-foreground ml-2">1080p HD</span>
              </div>
              <div>
                <span className="text-muted-foreground">Format:</span>
                <span className="text-foreground ml-2">MP4</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Your video will be ready for review once generation is complete
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                iconName="X"
                iconPosition="left"
                iconSize={14}
              >
                Cancel Generation
              </Button>
              <Button
                variant="ghost"
                onClick={onClose}
                iconName="Minimize2"
                iconPosition="left"
                iconSize={14}
              >
                Minimize
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationProgressModal;