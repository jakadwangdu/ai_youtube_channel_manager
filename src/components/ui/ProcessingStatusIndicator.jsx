import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const ProcessingStatusIndicator = ({ 
  jobs = [], 
  onCancel, 
  onViewDetails,
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [processingJobs, setProcessingJobs] = useState(jobs);

  useEffect(() => {
    setProcessingJobs(jobs);
  }, [jobs]);

  useEffect(() => {
    // Simulate WebSocket connection for real-time updates
    const interval = setInterval(() => {
      setProcessingJobs(prevJobs => 
        prevJobs?.map(job => {
          if (job?.status === 'processing' && Math.random() > 0.7) {
            const newProgress = Math.min(job?.progress + Math.random() * 15, 100);
            return {
              ...job,
              progress: newProgress,
              status: newProgress >= 100 ? 'completed' : 'processing'
            };
          }
          return job;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const activeJobs = processingJobs?.filter(job => 
    job?.status === 'processing' || job?.status === 'queued'
  );

  const completedJobs = processingJobs?.filter(job => 
    job?.status === 'completed'
  );

  const failedJobs = processingJobs?.filter(job => 
    job?.status === 'failed'
  );

  if (activeJobs?.length === 0 && completedJobs?.length === 0 && failedJobs?.length === 0) {
    return null;
  }

  const handleCancel = (jobId) => {
    if (onCancel) {
      onCancel(jobId);
    }
    setProcessingJobs(prevJobs => 
      prevJobs?.filter(job => job?.id !== jobId)
    );
  };

  const handleViewDetails = (job) => {
    if (onViewDetails) {
      onViewDetails(job);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return 'Loader2';
      case 'queued':
        return 'Clock';
      case 'completed':
        return 'CheckCircle';
      case 'failed':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'text-primary';
      case 'queued':
        return 'text-warning';
      case 'completed':
        return 'text-success';
      case 'failed':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatTimeRemaining = (progress) => {
    if (progress >= 100) return 'Complete';
    const remaining = Math.ceil((100 - progress) / 10);
    return `~${remaining}m remaining`;
  };

  return (
    <div className={`fixed top-20 right-4 z-150 ${className}`}>
      {/* Compact Status Indicator */}
      <div className="bg-card border border-border rounded-lg shadow-elevation-2 overflow-hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-3 hover:bg-muted transition-colors duration-200"
        >
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Icon 
                name="Video" 
                size={20} 
                color="currentColor" 
                className="text-primary"
              />
              {activeJobs?.length > 0 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse-subtle"></div>
              )}
            </div>
            <div className="text-left">
              <div className="text-sm font-medium text-foreground">
                {activeJobs?.length > 0 
                  ? `${activeJobs?.length} Processing`
                  : completedJobs?.length > 0 
                    ? `${completedJobs?.length} Completed`
                    : `${failedJobs?.length} Failed`
                }
              </div>
              {activeJobs?.length > 0 && (
                <div className="text-xs text-muted-foreground">
                  Video generation in progress
                </div>
              )}
            </div>
          </div>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            color="currentColor"
            className="text-muted-foreground"
          />
        </button>

        {/* Expanded Status Details */}
        {isExpanded && (
          <div className="border-t border-border bg-muted/30 max-h-96 overflow-y-auto">
            <div className="p-3 space-y-3">
              {/* Active Jobs */}
              {activeJobs?.map((job) => (
                <div key={job?.id} className="bg-card rounded-lg p-3 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <Icon 
                          name={getStatusIcon(job?.status)} 
                          size={14} 
                          color="currentColor"
                          className={`${getStatusColor(job?.status)} ${
                            job?.status === 'processing' ? 'animate-spin' : ''
                          }`}
                        />
                        <span className="text-sm font-medium text-foreground truncate">
                          {job?.title}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {job?.status === 'processing' 
                          ? formatTimeRemaining(job?.progress)
                          : job?.status === 'queued' ?'Waiting in queue'
                            : job?.status
                        }
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleCancel(job?.id)}
                      iconName="X"
                      iconSize={12}
                      className="ml-2"
                    />
                  </div>
                  
                  {job?.status === 'processing' && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-foreground font-medium">
                          {Math.round(job?.progress)}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div 
                          className="bg-primary h-1.5 rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${job?.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Completed Jobs */}
              {completedJobs?.slice(0, 3)?.map((job) => (
                <div key={job?.id} className="bg-card rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 flex-1 min-w-0">
                      <Icon 
                        name="CheckCircle" 
                        size={14} 
                        color="currentColor"
                        className="text-success"
                      />
                      <span className="text-sm font-medium text-foreground truncate">
                        {job?.title}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleViewDetails(job)}
                      iconName="ExternalLink"
                      iconSize={12}
                    />
                  </div>
                  <div className="text-xs text-success mt-1">
                    Completed successfully
                  </div>
                </div>
              ))}

              {/* Failed Jobs */}
              {failedJobs?.slice(0, 2)?.map((job) => (
                <div key={job?.id} className="bg-card rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 flex-1 min-w-0">
                      <Icon 
                        name="XCircle" 
                        size={14} 
                        color="currentColor"
                        className="text-error"
                      />
                      <span className="text-sm font-medium text-foreground truncate">
                        {job?.title}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleViewDetails(job)}
                      iconName="RotateCcw"
                      iconSize={12}
                    />
                  </div>
                  <div className="text-xs text-error mt-1">
                    {job?.error || 'Processing failed'}
                  </div>
                </div>
              ))}

              {/* View All Button */}
              {(completedJobs?.length > 3 || failedJobs?.length > 2) && (
                <div className="pt-2 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    fullWidth
                    onClick={() => handleViewDetails({ type: 'all' })}
                    iconName="List"
                    iconPosition="left"
                    iconSize={14}
                  >
                    View All Jobs
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProcessingStatusIndicator;