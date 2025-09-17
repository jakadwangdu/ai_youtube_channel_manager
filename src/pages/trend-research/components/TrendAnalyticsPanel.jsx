import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const TrendAnalyticsPanel = ({ 
  selectedTrend, 
  onClose,
  onCreateContent,
  onSetAlert 
}) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!selectedTrend) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <Icon 
          name="BarChart3" 
          size={48} 
          color="currentColor"
          className="text-muted-foreground mx-auto mb-4"
        />
        <div className="text-lg font-medium text-foreground mb-2">
          Select a trend to analyze
        </div>
        <div className="text-sm text-muted-foreground">
          Click on any trending topic to view detailed analytics and insights
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'keywords', label: 'Keywords', icon: 'Hash' },
    { id: 'competition', label: 'Competition', icon: 'Users' },
    { id: 'timing', label: 'Timing', icon: 'Clock' }
  ];

  // Mock data for charts
  const trendMomentumData = [
    { date: '2024-01-01', searches: 12000, engagement: 8500 },
    { date: '2024-01-02', searches: 15000, engagement: 11000 },
    { date: '2024-01-03', searches: 18000, engagement: 13500 },
    { date: '2024-01-04', searches: 22000, engagement: 16000 },
    { date: '2024-01-05', searches: 28000, engagement: 20000 },
    { date: '2024-01-06', searches: 35000, engagement: 25000 },
    { date: '2024-01-07', searches: 42000, engagement: 30000 }
  ];

  const competitorData = [
    { name: 'TechReviewer', videos: 15, avgViews: 125000, engagement: 8.5 },
    { name: 'GadgetGuru', videos: 12, avgViews: 98000, engagement: 7.2 },
    { name: 'TechTalks', videos: 8, avgViews: 156000, engagement: 9.1 },
    { name: 'DigitalTrends', videos: 20, avgViews: 87000, engagement: 6.8 },
    { name: 'TechCrunch', videos: 25, avgViews: 203000, engagement: 10.2 }
  ];

  const optimalTimingData = [
    { hour: '6 AM', engagement: 15 },
    { hour: '9 AM', engagement: 35 },
    { hour: '12 PM', engagement: 65 },
    { hour: '3 PM', engagement: 85 },
    { hour: '6 PM', engagement: 95 },
    { hour: '9 PM', engagement: 75 },
    { hour: '12 AM', engagement: 25 }
  ];

  const keywordData = [
    { keyword: 'AI technology', volume: 45000, difficulty: 'Medium', cpc: 2.5 },
    { keyword: 'machine learning', volume: 38000, difficulty: 'High', cpc: 3.2 },
    { keyword: 'artificial intelligence', volume: 52000, difficulty: 'High', cpc: 4.1 },
    { keyword: 'AI tools', volume: 28000, difficulty: 'Low', cpc: 1.8 },
    { keyword: 'AI applications', volume: 22000, difficulty: 'Medium', cpc: 2.1 }
  ];

  const audienceData = [
    { name: '18-24', value: 25, color: '#2563EB' },
    { name: '25-34', value: 35, color: '#7C3AED' },
    { name: '35-44', value: 20, color: '#F59E0B' },
    { name: '45-54', value: 15, color: '#10B981' },
    { name: '55+', value: 5, color: '#EF4444' }
  ];

  const handleCopyKeyword = (keyword) => {
    navigator.clipboard?.writeText(keyword);
    // Show toast notification
  };

  const handleCreateContent = () => {
    onCreateContent(selectedTrend);
  };

  const handleSetAlert = () => {
    onSetAlert(selectedTrend);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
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

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-start space-x-3 flex-1 min-w-0">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground truncate">
              {selectedTrend?.topic}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {selectedTrend?.category} • {selectedTrend?.searchVolume?.toLocaleString()} searches/month
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSetAlert}
            iconName="Bell"
            iconPosition="left"
            iconSize={14}
          >
            Set Alert
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleCreateContent}
            iconName="Video"
            iconPosition="left"
            iconSize={14}
          >
            Create Content
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={16}
          />
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex space-x-0">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`
                flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200
                ${activeTab === tab?.id
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30'
                }
              `}
            >
              <Icon 
                name={tab?.icon} 
                size={16} 
                color="currentColor" 
              />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name="TrendingUp" 
                    size={16} 
                    color="currentColor"
                    className="text-success"
                  />
                  <span className="text-xs text-muted-foreground">Growth</span>
                </div>
                <div className="text-lg font-semibold text-foreground mt-1">
                  +{selectedTrend?.trendPercentage}%
                </div>
              </div>
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name="Target" 
                    size={16} 
                    color="currentColor"
                    className="text-primary"
                  />
                  <span className="text-xs text-muted-foreground">Opportunity</span>
                </div>
                <div className="text-lg font-semibold text-foreground mt-1">
                  {selectedTrend?.opportunityScore}%
                </div>
              </div>
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name="Users" 
                    size={16} 
                    color="currentColor"
                    className="text-warning"
                  />
                  <span className="text-xs text-muted-foreground">Competition</span>
                </div>
                <div className="text-lg font-semibold text-foreground mt-1">
                  {selectedTrend?.competition}
                </div>
              </div>
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name="Eye" 
                    size={16} 
                    color="currentColor"
                    className="text-accent"
                  />
                  <span className="text-xs text-muted-foreground">Est. Views</span>
                </div>
                <div className="text-lg font-semibold text-foreground mt-1">
                  125K
                </div>
              </div>
            </div>

            {/* Trend Momentum Chart */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">
                Trend Momentum (Last 7 Days)
              </h4>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendMomentumData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                      tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    />
                    <YAxis 
                      stroke="var(--color-muted-foreground)"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="searches" 
                      stroke="var(--color-primary)" 
                      fill="var(--color-primary)"
                      fillOpacity={0.1}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Audience Demographics */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">
                Audience Demographics
              </h4>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={audienceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {audienceData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'keywords' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-foreground">
                Related Keywords
              </h4>
              <Button
                variant="outline"
                size="xs"
                iconName="Download"
                iconSize={14}
              >
                Export
              </Button>
            </div>
            
            <div className="space-y-2">
              {keywordData?.map((keyword, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-foreground">
                        {keyword?.keyword}
                      </span>
                      <span className={`
                        inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                        ${getDifficultyColor(keyword?.difficulty)}
                      `}>
                        {keyword?.difficulty}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {keyword?.volume?.toLocaleString()} searches • ${keyword?.cpc} CPC
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopyKeyword(keyword?.keyword)}
                    iconName="Copy"
                    iconSize={14}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'competition' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground">
              Top Competitors
            </h4>
            
            <div className="space-y-3">
              {competitorData?.map((competitor, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-primary-foreground">
                        {competitor?.name?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">
                        {competitor?.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {competitor?.videos} videos • {competitor?.avgViews?.toLocaleString()} avg views
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">
                      {competitor?.engagement}% engagement
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'timing' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground">
              Optimal Posting Times
            </h4>
            
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={optimalTimingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--color-card)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar 
                    dataKey="engagement" 
                    fill="var(--color-primary)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon 
                  name="Lightbulb" 
                  size={16} 
                  color="currentColor"
                  className="text-warning"
                />
                <span className="text-sm font-medium text-foreground">
                  Best Time to Post
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Based on audience activity, the optimal time to post content about "{selectedTrend?.topic}" is between 6 PM - 9 PM on weekdays for maximum engagement.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrendAnalyticsPanel;