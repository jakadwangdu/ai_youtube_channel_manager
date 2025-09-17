import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookmarkedTrends = ({ 
  bookmarkedTrends = [], 
  onRemoveBookmark,
  onTrendSelect,
  onCreateContent 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (bookmarkedTrends?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 text-center">
        <Icon 
          name="BookmarkPlus" 
          size={48} 
          color="currentColor"
          className="text-muted-foreground mx-auto mb-4"
        />
        <div className="text-lg font-medium text-foreground mb-2">
          No bookmarked trends
        </div>
        <div className="text-sm text-muted-foreground">
          Bookmark interesting trends to save them for later analysis
        </div>
      </div>
    );
  }

  const displayedTrends = isExpanded ? bookmarkedTrends : bookmarkedTrends?.slice(0, 3);

  const handleRemoveBookmark = (e, trendId) => {
    e?.stopPropagation();
    onRemoveBookmark(trendId);
  };

  const handleTrendClick = (trend) => {
    onTrendSelect(trend);
  };

  const handleCreateContent = (e, trend) => {
    e?.stopPropagation();
    onCreateContent(trend);
  };

  const getOpportunityColor = (score) => {
    if (score >= 80) return 'text-success bg-success/10';
    if (score >= 60) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000)?.toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000)?.toFixed(1) + 'K';
    }
    return num?.toString();
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon 
            name="Bookmark" 
            size={20} 
            color="currentColor"
            className="text-warning"
          />
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Bookmarked Trends
            </h3>
            <p className="text-sm text-muted-foreground">
              {bookmarkedTrends?.length} saved trend{bookmarkedTrends?.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        {bookmarkedTrends?.length > 3 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconSize={16}
          >
            {isExpanded ? 'Show Less' : `Show All (${bookmarkedTrends?.length})`}
          </Button>
        )}
      </div>
      {/* Bookmarked Trends List */}
      <div className="divide-y divide-border">
        {displayedTrends?.map((trend) => (
          <div
            key={trend?.id}
            onClick={() => handleTrendClick(trend)}
            className="p-4 hover:bg-muted/30 cursor-pointer transition-colors duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-start space-x-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-foreground truncate">
                        {trend?.topic}
                      </h4>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                        {trend?.category}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {trend?.description}
                    </p>
                    
                    {/* Metrics */}
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Icon 
                          name="TrendingUp" 
                          size={14} 
                          color="currentColor"
                          className="text-primary"
                        />
                        <span className="text-sm text-muted-foreground">
                          {formatNumber(trend?.searchVolume)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon 
                          name={trend?.trendDirection === 'up' ? 'ArrowUp' : 'ArrowDown'} 
                          size={14} 
                          color="currentColor"
                          className={trend?.trendDirection === 'up' ? 'text-success' : 'text-error'}
                        />
                        <span className={`text-sm ${
                          trend?.trendDirection === 'up' ? 'text-success' : 'text-error'
                        }`}>
                          {trend?.trendPercentage > 0 ? '+' : ''}{trend?.trendPercentage}%
                        </span>
                      </div>
                      <span className={`
                        inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                        ${getOpportunityColor(trend?.opportunityScore)}
                      `}>
                        {trend?.opportunityScore}% opportunity
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={(e) => handleCreateContent(e, trend)}
                  iconName="Video"
                  iconSize={14}
                  className="text-primary hover:text-primary"
                />
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={(e) => handleRemoveBookmark(e, trend?.id)}
                  iconName="BookmarkMinus"
                  iconSize={14}
                  className="text-warning hover:text-warning"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Footer Actions */}
      {bookmarkedTrends?.length > 0 && (
        <div className="border-t border-border p-4 bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Last updated: {new Date()?.toLocaleDateString()}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
                iconSize={14}
              >
                Export List
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  bookmarkedTrends?.forEach(trend => onRemoveBookmark(trend?.id));
                }}
                iconName="Trash2"
                iconPosition="left"
                iconSize={14}
                className="text-error hover:text-error"
              >
                Clear All
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookmarkedTrends;