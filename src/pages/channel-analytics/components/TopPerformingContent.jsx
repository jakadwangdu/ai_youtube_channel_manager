import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TopPerformingContent = ({ videos, onVideoSelect }) => {
  const [sortBy, setSortBy] = useState('views');
  const [timeRange, setTimeRange] = useState('30d');

  const sortOptions = [
    { value: 'views', label: 'Views', icon: 'Eye' },
    { value: 'engagement', label: 'Engagement', icon: 'Heart' },
    { value: 'revenue', label: 'Revenue', icon: 'DollarSign' },
    { value: 'retention', label: 'Retention', icon: 'Clock' }
  ];

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000)?.toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000)?.toFixed(1)}K`;
    }
    return num?.toLocaleString();
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  const getPerformanceIndicator = (performance) => {
    if (performance >= 80) return { color: 'text-success', bg: 'bg-success/10', icon: 'TrendingUp' };
    if (performance >= 60) return { color: 'text-warning', bg: 'bg-warning/10', icon: 'Minus' };
    return { color: 'text-error', bg: 'bg-error/10', icon: 'TrendingDown' };
  };

  const sortedVideos = [...videos]?.sort((a, b) => {
    switch (sortBy) {
      case 'views':
        return b?.views - a?.views;
      case 'engagement':
        return b?.engagementRate - a?.engagementRate;
      case 'revenue':
        return b?.revenue - a?.revenue;
      case 'retention':
        return b?.avgViewDuration - a?.avgViewDuration;
      default:
        return 0;
    }
  });

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Top Performing Content</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Your best performing videos ranked by selected metric
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {timeRangeOptions?.map(option => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {sortOptions?.map(option => (
              <option key={option?.value} value={option?.value}>
                Sort by {option?.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Video List */}
      <div className="space-y-4">
        {sortedVideos?.slice(0, 10)?.map((video, index) => {
          const performance = getPerformanceIndicator(video?.performanceScore);
          
          return (
            <div
              key={video?.id}
              onClick={() => onVideoSelect(video)}
              className="flex items-start space-x-4 p-4 bg-background rounded-lg border border-border hover:shadow-elevation-1 transition-all duration-200 cursor-pointer group"
            >
              {/* Rank */}
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-primary">#{index + 1}</span>
              </div>
              {/* Thumbnail */}
              <div className="flex-shrink-0 w-24 h-16 bg-muted rounded-lg overflow-hidden">
                <Image
                  src={video?.thumbnail}
                  alt={video?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              {/* Content */}
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-200">
                      {video?.title}
                    </h4>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                      <span>{video?.publishedAt}</span>
                      <span>•</span>
                      <span>{formatDuration(video?.duration)}</span>
                    </div>
                  </div>
                  
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${performance?.bg}`}>
                    <Icon 
                      name={performance?.icon} 
                      size={12} 
                      color="currentColor"
                      className={performance?.color}
                    />
                    <span className={`text-xs font-medium ${performance?.color}`}>
                      {video?.performanceScore}%
                    </span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Eye" size={14} color="currentColor" className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {formatNumber(video?.views)}
                      </div>
                      <div className="text-xs text-muted-foreground">Views</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="Heart" size={14} color="currentColor" className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {video?.engagementRate}%
                      </div>
                      <div className="text-xs text-muted-foreground">Engagement</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={14} color="currentColor" className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {video?.avgViewDuration}%
                      </div>
                      <div className="text-xs text-muted-foreground">Retention</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="DollarSign" size={14} color="currentColor" className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        ${formatNumber(video?.revenue)}
                      </div>
                      <div className="text-xs text-muted-foreground">Revenue</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Action Button */}
              <div className="flex-shrink-0">
                <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-200">
                  <Icon name="ExternalLink" size={16} color="currentColor" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {/* Load More */}
      <div className="flex justify-center mt-6">
        <button className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 hover:bg-primary/5 rounded-lg transition-colors duration-200">
          Load More Videos
        </button>
      </div>
    </div>
  );
};

export default TopPerformingContent;