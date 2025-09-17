import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingTopicsTable = ({ 
  trends = [], 
  onTrendSelect, 
  selectedTrend,
  sortConfig,
  onSort,
  onBookmark,
  bookmarkedTrends = []
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const sortedTrends = useMemo(() => {
    if (!sortConfig?.key) return trends;

    return [...trends]?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig?.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      const aStr = String(aValue)?.toLowerCase();
      const bStr = String(bValue)?.toLowerCase();
      
      if (sortConfig?.direction === 'asc') {
        return aStr?.localeCompare(bStr);
      }
      return bStr?.localeCompare(aStr);
    });
  }, [trends, sortConfig]);

  const handleSort = (key) => {
    onSort(key);
  };

  const handleTrendClick = (trend) => {
    onTrendSelect(trend);
  };

  const handleBookmark = (e, trend) => {
    e?.stopPropagation();
    onBookmark(trend);
  };

  const isBookmarked = (trendId) => {
    return bookmarkedTrends?.includes(trendId);
  };

  const getOpportunityColor = (score) => {
    if (score >= 80) return 'text-success bg-success/10';
    if (score >= 60) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const getCompetitionColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'low':
        return 'text-success bg-success/10';
      case 'medium':
        return 'text-warning bg-warning/10';
      case 'high':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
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
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-border">
            <tr>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('topic')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors duration-200"
                >
                  <span>Trending Topic</span>
                  <Icon 
                    name={getSortIcon('topic')} 
                    size={14} 
                    color="currentColor" 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('searchVolume')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors duration-200"
                >
                  <span>Search Volume</span>
                  <Icon 
                    name={getSortIcon('searchVolume')} 
                    size={14} 
                    color="currentColor" 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('competition')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors duration-200"
                >
                  <span>Competition</span>
                  <Icon 
                    name={getSortIcon('competition')} 
                    size={14} 
                    color="currentColor" 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('opportunityScore')}
                  className="flex items-center space-x-2 hover:text-primary transition-colors duration-200"
                >
                  <span>Opportunity</span>
                  <Icon 
                    name={getSortIcon('opportunityScore')} 
                    size={14} 
                    color="currentColor" 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">Category</th>
              <th className="text-left p-4 font-medium text-foreground">Trend</th>
              <th className="text-right p-4 font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedTrends?.map((trend, index) => (
              <tr
                key={trend?.id}
                onClick={() => handleTrendClick(trend)}
                onMouseEnter={() => setHoveredRow(index)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`
                  border-b border-border cursor-pointer transition-all duration-200
                  ${selectedTrend?.id === trend?.id 
                    ? 'bg-primary/5 border-primary/20' 
                    : hoveredRow === index 
                      ? 'bg-muted/30' :'hover:bg-muted/20'
                  }
                `}
              >
                <td className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground truncate">
                        {trend?.topic}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {trend?.description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name="TrendingUp" 
                      size={14} 
                      color="currentColor"
                      className="text-primary"
                    />
                    <span className="font-medium text-foreground">
                      {formatNumber(trend?.searchVolume)}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    searches/month
                  </div>
                </td>
                <td className="p-4">
                  <span className={`
                    inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                    ${getCompetitionColor(trend?.competition)}
                  `}>
                    {trend?.competition}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <span className={`
                      inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                      ${getOpportunityColor(trend?.opportunityScore)}
                    `}>
                      {trend?.opportunityScore}%
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                    {trend?.category}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name={trend?.trendDirection === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                      size={14} 
                      color="currentColor"
                      className={trend?.trendDirection === 'up' ? 'text-success' : 'text-error'}
                    />
                    <span className={`text-sm font-medium ${
                      trend?.trendDirection === 'up' ? 'text-success' : 'text-error'
                    }`}>
                      {trend?.trendPercentage > 0 ? '+' : ''}{trend?.trendPercentage}%
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={(e) => handleBookmark(e, trend)}
                      iconName={isBookmarked(trend?.id) ? "Bookmark" : "BookmarkPlus"}
                      iconSize={14}
                      className={isBookmarked(trend?.id) ? 'text-warning' : ''}
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={(e) => {
                        e?.stopPropagation();
                        // Handle view details
                      }}
                      iconName="ExternalLink"
                      iconSize={14}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sortedTrends?.length === 0 && (
        <div className="p-8 text-center">
          <Icon 
            name="Search" 
            size={48} 
            color="currentColor"
            className="text-muted-foreground mx-auto mb-4"
          />
          <div className="text-lg font-medium text-foreground mb-2">
            No trends found
          </div>
          <div className="text-sm text-muted-foreground">
            Try adjusting your filters or search criteria
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendingTopicsTable;