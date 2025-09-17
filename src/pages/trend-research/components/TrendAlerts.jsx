import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const TrendAlerts = ({ 
  alerts = [], 
  onCreateAlert,
  onUpdateAlert,
  onDeleteAlert,
  onToggleAlert 
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newAlert, setNewAlert] = useState({
    keyword: '',
    threshold: 'high',
    frequency: 'daily',
    categories: [],
    regions: ['global'],
    isActive: true
  });

  const thresholdOptions = [
    { value: 'low', label: 'Low Activity (10K+ searches)' },
    { value: 'medium', label: 'Medium Activity (50K+ searches)' },
    { value: 'high', label: 'High Activity (100K+ searches)' },
    { value: 'viral', label: 'Viral Activity (500K+ searches)' }
  ];

  const frequencyOptions = [
    { value: 'realtime', label: 'Real-time' },
    { value: 'hourly', label: 'Hourly' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' }
  ];

  const categoryOptions = [
    { value: 'technology', label: 'Technology' },
    { value: 'gaming', label: 'Gaming' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'education', label: 'Education' },
    { value: 'lifestyle', label: 'Lifestyle' },
    { value: 'business', label: 'Business' }
  ];

  const regionOptions = [
    { value: 'global', label: 'Global' },
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' }
  ];

  const handleCreateAlert = () => {
    if (!newAlert?.keyword?.trim()) return;
    
    const alert = {
      id: Date.now()?.toString(),
      ...newAlert,
      createdAt: new Date(),
      lastTriggered: null,
      triggerCount: 0
    };
    
    onCreateAlert(alert);
    setNewAlert({
      keyword: '',
      threshold: 'high',
      frequency: 'daily',
      categories: [],
      regions: ['global'],
      isActive: true
    });
    setIsCreating(false);
  };

  const handleToggleAlert = (alertId) => {
    onToggleAlert(alertId);
  };

  const handleDeleteAlert = (alertId) => {
    onDeleteAlert(alertId);
  };

  const getThresholdColor = (threshold) => {
    switch (threshold) {
      case 'low':
        return 'text-muted-foreground bg-muted';
      case 'medium':
        return 'text-warning bg-warning/10';
      case 'high':
        return 'text-accent bg-accent/10';
      case 'viral':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getFrequencyIcon = (frequency) => {
    switch (frequency) {
      case 'realtime':
        return 'Zap';
      case 'hourly':
        return 'Clock';
      case 'daily':
        return 'Calendar';
      case 'weekly':
        return 'CalendarDays';
      default:
        return 'Bell';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon 
            name="Bell" 
            size={20} 
            color="currentColor"
            className="text-primary"
          />
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Trend Alerts
            </h3>
            <p className="text-sm text-muted-foreground">
              {alerts?.length} active alert{alerts?.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <Button
          variant="default"
          size="sm"
          onClick={() => setIsCreating(true)}
          iconName="Plus"
          iconPosition="left"
          iconSize={14}
        >
          New Alert
        </Button>
      </div>
      {/* Create Alert Form */}
      {isCreating && (
        <div className="border-b border-border bg-muted/20 p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Icon 
                name="Plus" 
                size={16} 
                color="currentColor"
                className="text-primary"
              />
              <span className="text-sm font-medium text-foreground">
                Create New Alert
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Keyword or Topic"
                placeholder="e.g., AI technology, gaming trends"
                value={newAlert?.keyword}
                onChange={(e) => setNewAlert({ ...newAlert, keyword: e?.target?.value })}
                required
              />
              <Select
                label="Alert Threshold"
                options={thresholdOptions}
                value={newAlert?.threshold}
                onChange={(value) => setNewAlert({ ...newAlert, threshold: value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Notification Frequency"
                options={frequencyOptions}
                value={newAlert?.frequency}
                onChange={(value) => setNewAlert({ ...newAlert, frequency: value })}
              />
              <Select
                label="Regions"
                options={regionOptions}
                value={newAlert?.regions?.[0]}
                onChange={(value) => setNewAlert({ ...newAlert, regions: [value] })}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Categories (Optional)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {categoryOptions?.map((category) => (
                  <Checkbox
                    key={category?.value}
                    label={category?.label}
                    checked={newAlert?.categories?.includes(category?.value)}
                    onChange={(e) => {
                      if (e?.target?.checked) {
                        setNewAlert({
                          ...newAlert,
                          categories: [...newAlert?.categories, category?.value]
                        });
                      } else {
                        setNewAlert({
                          ...newAlert,
                          categories: newAlert?.categories?.filter(c => c !== category?.value)
                        });
                      }
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCreating(false)}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleCreateAlert}
                disabled={!newAlert?.keyword?.trim()}
              >
                Create Alert
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Alerts List */}
      <div className="max-h-96 overflow-y-auto">
        {alerts?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon 
              name="BellOff" 
              size={48} 
              color="currentColor"
              className="text-muted-foreground mx-auto mb-4"
            />
            <div className="text-lg font-medium text-foreground mb-2">
              No alerts configured
            </div>
            <div className="text-sm text-muted-foreground">
              Create your first alert to monitor trending topics
            </div>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {alerts?.map((alert) => (
              <div key={alert?.id} className="p-4 hover:bg-muted/20 transition-colors duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex items-center space-x-2">
                        <Icon 
                          name={getFrequencyIcon(alert?.frequency)} 
                          size={16} 
                          color="currentColor"
                          className={alert?.isActive ? 'text-primary' : 'text-muted-foreground'}
                        />
                        <h4 className="font-medium text-foreground">
                          {alert?.keyword}
                        </h4>
                      </div>
                      <span className={`
                        inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                        ${getThresholdColor(alert?.threshold)}
                      `}>
                        {alert?.threshold}
                      </span>
                      {!alert?.isActive && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                          Paused
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>
                        {alert?.frequency} notifications
                      </span>
                      <span>
                        {alert?.regions?.join(', ')}
                      </span>
                      {alert?.categories?.length > 0 && (
                        <span>
                          {alert?.categories?.length} categor{alert?.categories?.length !== 1 ? 'ies' : 'y'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-2">
                      <span>
                        Created: {alert?.createdAt?.toLocaleDateString()}
                      </span>
                      {alert?.lastTriggered && (
                        <span>
                          Last triggered: {alert?.lastTriggered?.toLocaleDateString()}
                        </span>
                      )}
                      <span>
                        Triggered {alert?.triggerCount} time{alert?.triggerCount !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 ml-4">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleToggleAlert(alert?.id)}
                      iconName={alert?.isActive ? "Pause" : "Play"}
                      iconSize={14}
                      className={alert?.isActive ? 'text-warning' : 'text-success'}
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleDeleteAlert(alert?.id)}
                      iconName="Trash2"
                      iconSize={14}
                      className="text-error hover:text-error"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer */}
      {alerts?.length > 0 && (
        <div className="border-t border-border p-4 bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {alerts?.filter(a => a?.isActive)?.length} of {alerts?.length} alerts active
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Settings"
                iconPosition="left"
                iconSize={14}
              >
                Settings
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendAlerts;