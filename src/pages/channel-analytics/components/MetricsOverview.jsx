import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsOverview = ({ metrics, dateRange, onDateRangeChange }) => {
  const metricCards = [
    {
      id: 'subscribers',
      title: 'Subscribers',
      value: metrics?.subscribers?.current,
      change: metrics?.subscribers?.change,
      changePercent: metrics?.subscribers?.changePercent,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'views',
      title: 'Total Views',
      value: metrics?.views?.current,
      change: metrics?.views?.change,
      changePercent: metrics?.views?.changePercent,
      icon: 'Eye',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 'watchTime',
      title: 'Watch Time (Hours)',
      value: metrics?.watchTime?.current,
      change: metrics?.watchTime?.change,
      changePercent: metrics?.watchTime?.changePercent,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      id: 'engagement',
      title: 'Engagement Rate',
      value: `${metrics?.engagement?.current}%`,
      change: metrics?.engagement?.change,
      changePercent: metrics?.engagement?.changePercent,
      icon: 'Heart',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      id: 'revenue',
      title: 'Estimated Revenue',
      value: `$${metrics?.revenue?.current}`,
      change: metrics?.revenue?.change,
      changePercent: metrics?.revenue?.changePercent,
      icon: 'DollarSign',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      id: 'avgViewDuration',
      title: 'Avg. View Duration',
      value: metrics?.avgViewDuration?.current,
      change: metrics?.avgViewDuration?.change,
      changePercent: metrics?.avgViewDuration?.changePercent,
      icon: 'BarChart3',
      color: 'text-error',
      bgColor: 'bg-error/10'
    }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000)?.toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000)?.toFixed(1)}K`;
    }
    return num?.toLocaleString();
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className="space-y-6">
      {/* Date Range Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Channel Overview</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Performance metrics for the selected period
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange(e?.target?.value)}
            className="px-3 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
            <option value="custom">Custom range</option>
          </select>
          <button className="p-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors duration-200">
            <Icon name="Calendar" size={16} color="currentColor" />
          </button>
        </div>
      </div>
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {metricCards?.map((metric) => (
          <div
            key={metric?.id}
            className="bg-card border border-border rounded-lg p-4 hover:shadow-elevation-1 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${metric?.bgColor}`}>
                <Icon 
                  name={metric?.icon} 
                  size={20} 
                  color="currentColor"
                  className={metric?.color}
                />
              </div>
              <div className={`flex items-center space-x-1 ${getChangeColor(metric?.change)}`}>
                <Icon 
                  name={getChangeIcon(metric?.change)} 
                  size={14} 
                  color="currentColor"
                />
                <span className="text-xs font-medium">
                  {Math.abs(metric?.changePercent)}%
                </span>
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="text-2xl font-bold text-foreground">
                {typeof metric?.value === 'number' ? formatNumber(metric?.value) : metric?.value}
              </div>
              <div className="text-xs text-muted-foreground">
                {metric?.title}
              </div>
              <div className={`text-xs font-medium ${getChangeColor(metric?.change)}`}>
                {metric?.change > 0 ? '+' : ''}{formatNumber(metric?.change)} from last period
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Quick Insights */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Lightbulb" size={16} color="currentColor" className="text-warning" />
          <h3 className="text-sm font-semibold text-foreground">Quick Insights</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <span className="text-foreground font-medium">Best performing day:</span>
              <span className="text-muted-foreground ml-1">Tuesday (+23% views)</span>
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <span className="text-foreground font-medium">Top traffic source:</span>
              <span className="text-muted-foreground ml-1">YouTube Search (45%)</span>
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <span className="text-foreground font-medium">Audience retention:</span>
              <span className="text-muted-foreground ml-1">68% average (↑5%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsOverview;