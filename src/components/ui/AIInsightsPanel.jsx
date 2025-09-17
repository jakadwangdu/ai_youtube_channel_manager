import React, { useState, useEffect } from 'react';
import Button from './Button';
import Icon from '../AppIcon';
import { useOpenAI } from '../../hooks/useOpenAI';

const AIInsightsPanel = ({ 
  contentData = {},
  channelData = {},
  className = "" 
}) => {
  const [insights, setInsights] = useState(null);
  const [activeInsight, setActiveInsight] = useState('suggestions');
  const { 
    getContentSuggestions, 
    getCompetitorAnalysis, 
    isLoading, 
    error 
  } = useOpenAI();

  const insightTabs = [
    { id: 'suggestions', label: 'Suggestions', icon: 'Lightbulb' },
    { id: 'competitors', label: 'Competition', icon: 'TrendingUp' },
    { id: 'optimization', label: 'SEO Tips', icon: 'Search' }
  ];

  useEffect(() => {
    if (contentData?.title && contentData?.topic) {
      loadInsights();
    }
  }, [contentData]);

  const loadInsights = async () => {
    try {
      const [suggestions, competitors] = await Promise.all([
        getContentSuggestions(contentData),
        getCompetitorAnalysis(contentData?.niche || contentData?.topic, channelData?.size || 'medium')
      ]);

      setInsights({
        suggestions,
        competitors,
        optimization: generateSEOTips(contentData)
      });
    } catch (err) {
      console.error('Failed to load AI insights:', err);
    }
  };

  const generateSEOTips = (data) => {
    return {
      title: 'SEO Optimization Tips',
      tips: [
        'Include target keywords naturally in title and description',
        'Add timestamps for longer videos to improve user experience',
        'Use trending hashtags relevant to your niche',
        'Optimize thumbnail with high-contrast colors and readable text',
        'Write engaging first 125 characters of description for search preview'
      ]
    };
  };

  if (!contentData?.title) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
        <div className="text-center">
          <Icon name="Brain" size={48} color="currentColor" className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            AI Content Insights
          </h3>
          <p className="text-sm text-muted-foreground">
            Generate content to get AI-powered insights and recommendations
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Brain" size={18} color="currentColor" className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              AI Insights
            </h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={loadInsights}
            loading={isLoading}
            iconName="RefreshCw"
            iconSize={14}
          >
            Refresh
          </Button>
        </div>

        {error && (
          <div className="mt-3 bg-error/10 border border-error/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={14} color="currentColor" className="text-error mt-0.5" />
              <div>
                <p className="text-xs text-error font-medium">AI Analysis Error</p>
                <p className="text-xs text-error/80 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border overflow-x-auto">
        {insightTabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveInsight(tab?.id)}
            className={`
              flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-colors duration-200 whitespace-nowrap
              ${activeInsight === tab?.id 
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }
            `}
          >
            <Icon name={tab?.icon} size={16} color="currentColor" />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-muted-foreground">
                Analyzing with AI...
              </span>
            </div>
          </div>
        ) : (
          <>
            {activeInsight === 'suggestions' && insights?.suggestions && (
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Content Improvement Suggestions</h4>
                
                {insights?.suggestions?.title && (
                  <div className="bg-muted/50 rounded-lg p-3">
                    <h5 className="font-medium text-sm text-foreground mb-2">Title Optimization</h5>
                    <p className="text-sm text-muted-foreground">{insights?.suggestions?.title}</p>
                  </div>
                )}

                {insights?.suggestions?.description && (
                  <div className="bg-muted/50 rounded-lg p-3">
                    <h5 className="font-medium text-sm text-foreground mb-2">Description Enhancement</h5>
                    <p className="text-sm text-muted-foreground">{insights?.suggestions?.description}</p>
                  </div>
                )}

                {insights?.suggestions?.strategy && (
                  <div className="bg-muted/50 rounded-lg p-3">
                    <h5 className="font-medium text-sm text-foreground mb-2">Content Strategy</h5>
                    <p className="text-sm text-muted-foreground">{insights?.suggestions?.strategy}</p>
                  </div>
                )}
              </div>
            )}

            {activeInsight === 'competitors' && insights?.competitors && (
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Competitive Analysis</h4>
                <div className="bg-muted/50 rounded-lg p-3">
                  <pre className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {insights?.competitors?.analysis}
                  </pre>
                </div>
              </div>
            )}

            {activeInsight === 'optimization' && insights?.optimization && (
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">SEO Optimization</h4>
                <div className="space-y-2">
                  {insights?.optimization?.tips?.map((tip, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <Icon name="Check" size={16} color="currentColor" className="text-success mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Sparkles" size={14} color="currentColor" className="text-accent" />
          <p className="text-xs text-muted-foreground">
            AI-powered insights to optimize your content performance
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPanel;