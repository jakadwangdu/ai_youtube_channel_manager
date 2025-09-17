import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CompetitorAnalysis = ({ competitors, onAddCompetitor, onRemoveCompetitor }) => {
  const [viewMode, setViewMode] = useState('overview');
  const [selectedMetric, setSelectedMetric] = useState('subscribers');

  const viewModes = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'content', label: 'Content Strategy', icon: 'FileText' },
    { id: 'performance', label: 'Performance', icon: 'TrendingUp' }
  ];

  const metrics = [
    { id: 'subscribers', label: 'Subscribers', icon: 'Users' },
    { id: 'views', label: 'Views', icon: 'Eye' },
    { id: 'engagement', label: 'Engagement', icon: 'Heart' },
    { id: 'uploadFreq', label: 'Upload Frequency', icon: 'Calendar' }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000)?.toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000)?.toFixed(1)}K`;
    }
    return num?.toLocaleString();
  };

  const getComparisonIndicator = (yourValue, competitorValue) => {
    const ratio = yourValue / competitorValue;
    if (ratio > 1.1) return { icon: 'TrendingUp', color: 'text-success', text: 'Ahead' };
    if (ratio < 0.9) return { icon: 'TrendingDown', color: 'text-error', text: 'Behind' };
    return { icon: 'Minus', color: 'text-warning', text: 'Similar' };
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Your Channel vs Competitors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-foreground">Channel Comparison</h4>
          <div className="space-y-3">
            {competitors?.slice(0, 3)?.map((competitor) => {
              const comparison = getComparisonIndicator(1250000, competitor?.subscribers);
              return (
                <div key={competitor?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-background rounded-full overflow-hidden">
                      <Image
                        src={competitor?.avatar}
                        alt={competitor?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{competitor?.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {formatNumber(competitor?.subscribers)} subscribers
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 ${comparison?.color}`}>
                    <Icon name={comparison?.icon} size={14} color="currentColor" />
                    <span className="text-xs font-medium">{comparison?.text}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-foreground">Market Position</h4>
          <div className="space-y-4">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Trophy" size={16} color="currentColor" className="text-primary" />
                <span className="text-sm font-medium text-foreground">Your Rank</span>
              </div>
              <div className="text-2xl font-bold text-primary">#4</div>
              <div className="text-xs text-muted-foreground">out of 12 similar channels</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-success/5 border border-success/20 rounded-lg text-center">
                <div className="text-lg font-bold text-success">+15%</div>
                <div className="text-xs text-muted-foreground">Growth Rate</div>
              </div>
              <div className="p-3 bg-warning/5 border border-warning/20 rounded-lg text-center">
                <div className="text-lg font-bold text-warning">68%</div>
                <div className="text-xs text-muted-foreground">Market Share</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Channel</th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Subscribers</th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Avg Views</th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Engagement</th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Upload Freq</th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Your Channel */}
            <tr className="border-b border-border bg-primary/5">
              <td className="py-3 px-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="User" size={14} color="white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">Your Channel</div>
                    <div className="text-xs text-primary">Current Performance</div>
                  </div>
                </div>
              </td>
              <td className="text-right py-3 px-4 text-sm font-medium text-foreground">1.25M</td>
              <td className="text-right py-3 px-4 text-sm font-medium text-foreground">45.2K</td>
              <td className="text-right py-3 px-4 text-sm font-medium text-foreground">4.8%</td>
              <td className="text-right py-3 px-4 text-sm font-medium text-foreground">3/week</td>
              <td className="text-right py-3 px-4">-</td>
            </tr>

            {/* Competitors */}
            {competitors?.map((competitor) => (
              <tr key={competitor?.id} className="border-b border-border hover:bg-muted/50">
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-background rounded-full overflow-hidden">
                      <Image
                        src={competitor?.avatar}
                        alt={competitor?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{competitor?.name}</div>
                      <div className="text-xs text-muted-foreground">{competitor?.category}</div>
                    </div>
                  </div>
                </td>
                <td className="text-right py-3 px-4 text-sm text-foreground">
                  {formatNumber(competitor?.subscribers)}
                </td>
                <td className="text-right py-3 px-4 text-sm text-foreground">
                  {formatNumber(competitor?.avgViews)}
                </td>
                <td className="text-right py-3 px-4 text-sm text-foreground">
                  {competitor?.engagementRate}%
                </td>
                <td className="text-right py-3 px-4 text-sm text-foreground">
                  {competitor?.uploadFrequency}
                </td>
                <td className="text-right py-3 px-4">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => onRemoveCompetitor(competitor?.id)}
                    iconName="X"
                    iconSize={12}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContentStrategy = () => (
    <div className="space-y-6">
      {competitors?.slice(0, 3)?.map((competitor) => (
        <div key={competitor?.id} className="bg-muted rounded-lg p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-background rounded-full overflow-hidden">
                <Image
                  src={competitor?.avatar}
                  alt={competitor?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">{competitor?.name}</h4>
                <p className="text-xs text-muted-foreground">{competitor?.category}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="xs"
              iconName="ExternalLink"
              iconSize={12}
            >
              View Channel
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-foreground uppercase tracking-wide">Content Types</h5>
              <div className="space-y-1">
                {competitor?.contentTypes?.map((type, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{type?.name}</span>
                    <span className="font-medium text-foreground">{type?.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-foreground uppercase tracking-wide">Top Keywords</h5>
              <div className="flex flex-wrap gap-1">
                {competitor?.topKeywords?.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-background text-xs text-foreground rounded-full"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-foreground uppercase tracking-wide">Performance</h5>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Avg Duration</span>
                  <span className="font-medium text-foreground">{competitor?.avgDuration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Best Time</span>
                  <span className="font-medium text-foreground">{competitor?.bestUploadTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderPerformance = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-foreground">Performance Metrics</h4>
        <select
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e?.target?.value)}
          className="px-3 py-2 bg-background border border-border rounded-lg text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          {metrics?.map(metric => (
            <option key={metric?.id} value={metric?.id}>
              {metric?.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {competitors?.map((competitor) => {
          const metricValue = competitor?.[selectedMetric];
          const yourValue = selectedMetric === 'subscribers' ? 1250000 : 
                           selectedMetric === 'views' ? 45200 :
                           selectedMetric === 'engagement' ? 4.8 : 3;
          const comparison = getComparisonIndicator(yourValue, metricValue);

          return (
            <div key={competitor?.id} className="bg-muted rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-background rounded-full overflow-hidden">
                  <Image
                    src={competitor?.avatar}
                    alt={competitor?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="text-sm font-medium text-foreground truncate">{competitor?.name}</h5>
                  <p className="text-xs text-muted-foreground">{competitor?.category}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {metrics?.find(m => m?.id === selectedMetric)?.label}
                  </span>
                  <div className={`flex items-center space-x-1 ${comparison?.color}`}>
                    <Icon name={comparison?.icon} size={12} color="currentColor" />
                    <span className="text-xs font-medium">{comparison?.text}</span>
                  </div>
                </div>
                <div className="text-lg font-bold text-foreground">
                  {typeof metricValue === 'number' ? formatNumber(metricValue) : metricValue}
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Growth Rate</span>
                  <span className={`font-medium ${competitor?.growthRate > 0 ? 'text-success' : 'text-error'}`}>
                    {competitor?.growthRate > 0 ? '+' : ''}{competitor?.growthRate}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Competitor Analysis</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Compare your channel performance with similar creators
          </p>
        </div>
        
        <Button
          variant="outline"
          onClick={onAddCompetitor}
          iconName="Plus"
          iconPosition="left"
          iconSize={14}
        >
          Add Competitor
        </Button>
      </div>
      {/* View Mode Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 bg-muted rounded-lg p-1">
        {viewModes?.map((mode) => (
          <button
            key={mode?.id}
            onClick={() => setViewMode(mode?.id)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
              ${viewMode === mode?.id
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
              }
            `}
          >
            <Icon name={mode?.icon} size={16} color="currentColor" />
            <span>{mode?.label}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="min-h-[400px]">
        {viewMode === 'overview' && renderOverview()}
        {viewMode === 'content' && renderContentStrategy()}
        {viewMode === 'performance' && renderPerformance()}
      </div>
    </div>
  );
};

export default CompetitorAnalysis;