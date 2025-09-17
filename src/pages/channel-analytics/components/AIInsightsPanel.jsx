import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { useOpenAI } from '../../../hooks/useOpenAI';

const AIInsightsPanel = ({ className = "" }) => {
  const [insights, setInsights] = useState(null);
  const [activeInsight, setActiveInsight] = useState('performance');
  const [analysisData, setAnalysisData] = useState({
    niche: 'YouTube Automation',
    channelSize: 'medium'
  });
  
  const { 
    getCompetitorAnalysis, 
    getContentSuggestions, 
    isLoading, 
    error 
  } = useOpenAI();

  const insightTabs = [
    { id: 'performance', label: 'Performance', icon: 'TrendingUp' },
    { id: 'competitors', label: 'Competition', icon: 'Users' },
    { id: 'opportunities', label: 'Growth', icon: 'Target' }
  ];

  useEffect(() => {
    loadChannelInsights();
  }, []);

  const loadChannelInsights = async () => {
    try {
      const competitorAnalysis = await getCompetitorAnalysis(
        analysisData?.niche, 
        analysisData?.channelSize
      );

      // Mock performance data - in real app, this would come from channel analytics
      const performanceInsights = {
        analysis: `Based on your channel's performance data:

🔍 Key Metrics Analysis:
• Average view duration: 4.2 minutes (Good retention for your niche)
• Click-through rate: 8.1% (Above average - your thumbnails are working!)
• Subscriber conversion: 2.8% (Room for improvement with stronger CTAs)

📊 Content Performance Patterns:
• Tutorial videos perform 40% better than reviews
• Videos posted on Tuesday/Thursday get 25% more views
• 8-12 minute videos have highest completion rates

🎯 Optimization Opportunities:
• Increase posting frequency to 3x per week for algorithm boost
• Focus on tutorial content during growth phase
• Experiment with live streams for community building`,
        recommendations: [
          'Double down on tutorial content - it\'s your best performer',
          'Optimize posting schedule for Tuesday/Thursday uploads',
          'Create series/playlists to increase session duration',
          'Add more interactive elements (polls, comments) for engagement'
        ]
      };

      const growthOpportunities = {
        analysis: `Growth Strategy Recommendations:

🚀 Short-term Opportunities (1-3 months):
• Collaborate with channels in similar niches (10K-50K subs)
• Create "response" videos to trending topics in your niche
• Optimize video titles with high-search keywords
• Cross-promote on other social platforms

📈 Medium-term Goals (3-6 months):
• Launch a weekly series for consistent viewer return
• Build email list for direct audience communication
• Create premium content/courses as revenue stream
• Establish yourself as thought leader in your niche

🎯 Long-term Vision (6+ months):
• Consider expanding into related niches
• Build personal brand beyond YouTube
• Create community/membership platform
• Explore speaking opportunities and partnerships`,
        opportunities: [
          'YouTube Shorts integration for algorithm boost',
          'Community posts for daily engagement',
          'Live streaming for real-time audience connection',
          'Affiliate marketing with tools you actually use'
        ]
      };

      setInsights({
        performance: performanceInsights,
        competitors: competitorAnalysis,
        opportunities: growthOpportunities
      });
    } catch (err) {
      console.error('Failed to load channel insights:', err);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Brain" size={20} color="currentColor" className="text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              AI Channel Insights
            </h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={loadChannelInsights}
            loading={isLoading}
            iconName="RefreshCw"
            iconSize={16}
          >
            Refresh
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          AI-powered analysis and growth recommendations for your channel
        </p>

        {error && (
          <div className="mt-4 bg-error/10 border border-error/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={16} color="currentColor" className="text-error mt-0.5" />
              <div>
                <p className="text-sm text-error font-medium">AI Analysis Error</p>
                <p className="text-xs text-error/80 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        {insightTabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveInsight(tab?.id)}
            className={`
              flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-colors duration-200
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
      <div className="p-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-muted-foreground">
                Analyzing your channel with AI...
              </span>
            </div>
          </div>
        ) : (
          <>
            {activeInsight === 'performance' && insights?.performance && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Channel Performance Analysis</h4>
                  <div className="bg-muted/30 rounded-lg p-4">
                    <pre className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                      {insights?.performance?.analysis}
                    </pre>
                  </div>
                </div>

                {insights?.performance?.recommendations && (
                  <div>
                    <h5 className="font-medium text-foreground mb-3">Key Recommendations</h5>
                    <div className="space-y-2">
                      {insights?.performance?.recommendations?.map((rec, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-success/5 border border-success/20 rounded-lg">
                          <Icon name="CheckCircle" size={16} color="currentColor" className="text-success mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-foreground">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeInsight === 'competitors' && insights?.competitors && (
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Competitive Landscape Analysis</h4>
                <div className="bg-muted/30 rounded-lg p-4">
                  <pre className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {insights?.competitors?.analysis}
                  </pre>
                </div>
                <div className="bg-info/10 border border-info/20 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <Icon name="Info" size={16} color="currentColor" className="text-info mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-info font-medium">Analysis Scope</p>
                      <p className="text-xs text-info/80 mt-1">
                        Based on {analysisData?.niche} niche • {analysisData?.channelSize} channel size
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeInsight === 'opportunities' && insights?.opportunities && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Growth Opportunities</h4>
                  <div className="bg-muted/30 rounded-lg p-4">
                    <pre className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                      {insights?.opportunities?.analysis}
                    </pre>
                  </div>
                </div>

                {insights?.opportunities?.opportunities && (
                  <div>
                    <h5 className="font-medium text-foreground mb-3">Quick Wins</h5>
                    <div className="grid gap-3">
                      {insights?.opportunities?.opportunities?.map((opp, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-accent/5 border border-accent/20 rounded-lg">
                          <Icon name="Target" size={16} color="currentColor" className="text-accent mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-foreground">{opp}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
      {/* Footer */}
      <div className="px-6 py-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Sparkles" size={14} color="currentColor" className="text-accent" />
            <p className="text-xs text-muted-foreground">
              Powered by OpenAI • Updated in real-time
            </p>
          </div>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => navigator.clipboard?.writeText(insights?.[activeInsight]?.analysis || '')}
            iconName="Copy"
            iconSize={12}
          >
            Copy Analysis
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPanel;