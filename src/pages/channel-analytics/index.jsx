import React, { useState, useEffect } from 'react';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import Header from '../../components/ui/Header';
import ProcessingStatusIndicator from '../../components/ui/ProcessingStatusIndicator';
import MetricsOverview from './components/MetricsOverview';
import PerformanceCharts from './components/PerformanceCharts';
import TopPerformingContent from './components/TopPerformingContent';
import AudienceInsights from './components/AudienceInsights';
import AIInsightsPanel from './components/AIInsightsPanel';
import CompetitorAnalysis from './components/CompetitorAnalysis';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ChannelAnalytics = () => {
  const { user, logout } = useAuth();
  const [dateRange, setDateRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('overview');

  // Mock data for analytics
  const [metricsData] = useState({
    subscribers: {
      current: 1250000,
      change: 15420,
      changePercent: 12.5
    },
    views: {
      current: 2450000,
      change: 125000,
      changePercent: 8.3
    },
    watchTime: {
      current: 45600,
      change: 3200,
      changePercent: 7.5
    },
    engagement: {
      current: 4.8,
      change: 0.3,
      changePercent: 6.7
    },
    revenue: {
      current: 1247,
      change: 89,
      changePercent: 7.7
    },
    avgViewDuration: {
      current: "68%",
      change: 5,
      changePercent: 7.9
    }
  });

  const [chartData] = useState({
    viewsTrend: [
      { date: "Jan 1", views: 45000, impressions: 120000 },
      { date: "Jan 8", views: 52000, impressions: 135000 },
      { date: "Jan 15", views: 48000, impressions: 128000 },
      { date: "Jan 22", views: 61000, impressions: 155000 },
      { date: "Jan 29", views: 58000, impressions: 148000 },
      { date: "Feb 5", views: 67000, impressions: 172000 },
      { date: "Feb 12", views: 72000, impressions: 185000 }
    ],
    engagementTrend: [
      { date: "Jan 1", likes: 2100, comments: 450, shares: 120 },
      { date: "Jan 8", likes: 2400, comments: 520, shares: 145 },
      { date: "Jan 15", likes: 2200, comments: 480, shares: 135 },
      { date: "Jan 22", likes: 2800, comments: 610, shares: 180 },
      { date: "Jan 29", likes: 2650, comments: 580, shares: 165 },
      { date: "Feb 5", likes: 3100, comments: 680, shares: 210 },
      { date: "Feb 12", likes: 3350, comments: 720, shares: 235 }
    ],
    revenueTrend: [
      { month: "Oct", adRevenue: 890, membershipRevenue: 120 },
      { month: "Nov", adRevenue: 1050, membershipRevenue: 145 },
      { month: "Dec", adRevenue: 1180, membershipRevenue: 165 },
      { month: "Jan", adRevenue: 1247, membershipRevenue: 180 },
      { month: "Feb", adRevenue: 1420, membershipRevenue: 210 }
    ],
    demographics: [
      { name: "18-24", value: 25 },
      { name: "25-34", value: 35 },
      { name: "35-44", value: 22 },
      { name: "45-54", value: 12 },
      { name: "55+", value: 6 }
    ]
  });

  const [topVideos] = useState([
    {
      id: "vid_001",
      title: "How to Build a Successful YouTube Channel in 2024 - Complete Guide",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop",
      views: 245000,
      engagementRate: 8.5,
      revenue: 1247,
      avgViewDuration: 72,
      performanceScore: 92,
      publishedAt: "2 weeks ago",
      duration: 1245
    },
    {
      id: "vid_002",
      title: "AI Tools Every Content Creator Should Know About",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop",
      views: 189000,
      engagementRate: 7.2,
      revenue: 945,
      avgViewDuration: 68,
      performanceScore: 85,
      publishedAt: "1 week ago",
      duration: 892
    },
    {
      id: "vid_003",
      title: "YouTube Analytics Explained: What Metrics Actually Matter",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
      views: 156000,
      engagementRate: 6.8,
      revenue: 782,
      avgViewDuration: 65,
      performanceScore: 78,
      publishedAt: "3 weeks ago",
      duration: 1067
    },
    {
      id: "vid_004",
      title: "Content Strategy That Actually Works - Case Study",
      thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=225&fit=crop",
      views: 134000,
      engagementRate: 5.9,
      revenue: 672,
      avgViewDuration: 61,
      performanceScore: 72,
      publishedAt: "1 month ago",
      duration: 945
    },
    {
      id: "vid_005",
      title: "Monetization Strategies Beyond AdSense Revenue",
      thumbnail: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=225&fit=crop",
      views: 98000,
      engagementRate: 5.2,
      revenue: 523,
      avgViewDuration: 58,
      performanceScore: 68,
      publishedAt: "1 month ago",
      duration: 756
    }
  ]);

  const [audienceData] = useState({
    ageGroups: [
      { name: "18-24", value: 25 },
      { name: "25-34", value: 35 },
      { name: "35-44", value: 22 },
      { name: "45-54", value: 12 },
      { name: "55+", value: 6 }
    ],
    gender: [
      { name: "Male", percentage: 62 },
      { name: "Female", percentage: 36 },
      { name: "Other", percentage: 2 }
    ],
    topCountries: [
      { country: "United States", views: 890000, percentage: 36.3 },
      { country: "United Kingdom", views: 245000, percentage: 10.0 },
      { country: "Canada", views: 189000, percentage: 7.7 },
      { country: "Australia", views: 156000, percentage: 6.4 },
      { country: "Germany", views: 134000, percentage: 5.5 },
      { country: "India", views: 98000, percentage: 4.0 }
    ],
    deviceTypes: [
      { name: "Mobile", value: 68 },
      { name: "Desktop", value: 24 },
      { name: "Tablet", value: 6 },
      { name: "TV", value: 2 }
    ],
    operatingSystems: [
      { name: "Android", percentage: 45 },
      { name: "iOS", percentage: 32 },
      { name: "Windows", percentage: 18 },
      { name: "macOS", percentage: 5 }
    ],
    viewingHours: [
      { hour: "6 AM", views: 12000 },
      { hour: "9 AM", views: 18000 },
      { hour: "12 PM", views: 25000 },
      { hour: "3 PM", views: 32000 },
      { hour: "6 PM", views: 45000 },
      { hour: "9 PM", views: 52000 },
      { hour: "12 AM", views: 28000 }
    ]
  });

  const [aiInsights] = useState({
    optimization: [
      {
        id: "opt_001",
        title: "Optimize Upload Schedule",
        description: "Your audience is most active on Tuesday and Thursday evenings. Consider scheduling your uploads for 7-8 PM EST on these days to maximize initial engagement.",
        priority: "high",
        impact: "high",
        actionable: true,
        generatedAt: "2 hours ago",
        metrics: [
          { label: "Potential Views Increase", value: "+23%" },
          { label: "Engagement Boost", value: "+15%" }
        ],
        steps: [
          "Schedule uploads for Tuesday 7 PM EST",
          "Schedule uploads for Thursday 8 PM EST",
          "Monitor performance for 2 weeks",
          "Adjust timing based on results"
        ]
      },
      {
        id: "opt_002",
        title: "Improve Thumbnail Click-Through Rate",
        description: "Your current CTR is 4.2%, which is below the 5.5% average for your category. Consider using more contrasting colors and larger text in thumbnails.",
        priority: "medium",
        impact: "high",
        actionable: true,
        generatedAt: "4 hours ago",
        metrics: [
          { label: "Current CTR", value: "4.2%" },
          { label: "Target CTR", value: "5.5%" }
        ],
        steps: [
          "Use high contrast color schemes",
          "Increase text size to 48px minimum",
          "Add emotional expressions in thumbnails",
          "A/B test different thumbnail styles"
        ]
      }
    ],
    content: [
      {
        id: "cont_001",
        title: "Trending Topic Opportunity",
        description: "The topic 'AI Content Creation' is trending in your niche with 340% search increase. Consider creating content around this theme.",
        priority: "high",
        impact: "medium",
        actionable: true,
        generatedAt: "1 hour ago",
        metrics: [
          { label: "Search Volume", value: "+340%" },
          { label: "Competition", value: "Medium" }
        ],
        steps: [
          "Research AI content creation tools",
          "Plan a comprehensive tutorial series",
          "Create engaging thumbnails and titles",
          "Schedule content for peak times"
        ]
      }
    ],
    audience: [
      {
        id: "aud_001",
        title: "Expand to New Demographics",
        description: "Your content resonates well with 25-34 age group. Consider creating content that appeals to 18-24 demographic to expand your audience.",
        priority: "medium",
        impact: "medium",
        actionable: false,
        generatedAt: "6 hours ago",
        metrics: [
          { label: "Current 18-24 Share", value: "25%" },
          { label: "Potential Growth", value: "+40%" }
        ]
      }
    ],
    monetization: [
      {
        id: "mon_001",
        title: "Channel Membership Opportunity",
        description: "With your engagement rate of 4.8%, you're eligible for channel memberships. This could generate an additional $200-400 monthly revenue.",
        priority: "low",
        impact: "medium",
        actionable: true,
        generatedAt: "1 day ago",
        metrics: [
          { label: "Estimated Revenue", value: "$200-400" },
          { label: "Eligible Subscribers", value: "15K+" }
        ],
        steps: [
          "Enable channel memberships in YouTube Studio",
          "Create exclusive perks for members",
          "Promote membership in your videos",
          "Monitor member retention rates"
        ]
      }
    ]
  });

  const [competitors] = useState([
    {
      id: "comp_001",
      name: "TechCreator Pro",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      category: "Technology",
      subscribers: 1850000,
      avgViews: 67000,
      engagementRate: 5.2,
      uploadFrequency: "4/week",
      growthRate: 8.5,
      contentTypes: [
        { name: "Tutorials", percentage: 45 },
        { name: "Reviews", percentage: 30 },
        { name: "News", percentage: 25 }
      ],
      topKeywords: ["AI", "Tech Reviews", "Tutorials", "Gadgets"],
      avgDuration: "12:45",
      bestUploadTime: "6 PM EST"
    },
    {
      id: "comp_002",
      name: "Digital Marketing Hub",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      category: "Marketing",
      subscribers: 980000,
      avgViews: 42000,
      engagementRate: 6.1,
      uploadFrequency: "3/week",
      growthRate: 12.3,
      contentTypes: [
        { name: "Case Studies", percentage: 40 },
        { name: "Tips", percentage: 35 },
        { name: "Interviews", percentage: 25 }
      ],
      topKeywords: ["Marketing", "SEO", "Social Media", "Analytics"],
      avgDuration: "15:20",
      bestUploadTime: "7 PM EST"
    },
    {
      id: "comp_003",
      name: "Content Creator Academy",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      category: "Education",
      subscribers: 1420000,
      avgViews: 58000,
      engagementRate: 4.9,
      uploadFrequency: "2/week",
      growthRate: 6.7,
      contentTypes: [
        { name: "Courses", percentage: 50 },
        { name: "Tips", percentage: 30 },
        { name: "Q&A", percentage: 20 }
      ],
      topKeywords: ["YouTube", "Content Creation", "Monetization", "Growth"],
      avgDuration: "18:30",
      bestUploadTime: "8 PM EST"
    }
  ]);

  const [processingJobs] = useState([
    {
      id: "job_001",
      title: "Advanced Analytics Dashboard Tutorial",
      status: "processing",
      progress: 67,
      type: "video_generation"
    },
    {
      id: "job_002",
      title: "Competitor Analysis Report",
      status: "queued",
      progress: 0,
      type: "report_generation"
    }
  ]);

  const sections = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'performance', label: 'Performance', icon: 'TrendingUp' },
    { id: 'content', label: 'Top Content', icon: 'Video' },
    { id: 'audience', label: 'Audience', icon: 'Users' },
    { id: 'insights', label: 'AI Insights', icon: 'Brain' },
    { id: 'competitors', label: 'Competitors', icon: 'Target' }
  ];

  useEffect(() => {
    // Simulate loading analytics data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [dateRange]);

  const handleDateRangeChange = (newRange) => {
    setDateRange(newRange);
    setIsLoading(true);
  };

  const handleVideoSelect = (video) => {
    console.log('Selected video:', video);
    // Navigate to video details or open modal
  };

  const handleApplyRecommendation = (insight) => {
    console.log('Applying recommendation:', insight);
    // Implement recommendation application logic
  };

  const handleDismissInsight = (insightId) => {
    console.log('Dismissing insight:', insightId);
    // Remove insight from the list
  };

  const handleAddCompetitor = () => {
    console.log('Adding new competitor');
    // Open competitor search modal
  };

  const handleRemoveCompetitor = (competitorId) => {
    console.log('Removing competitor:', competitorId);
    // Remove competitor from analysis
  };

  const handleJobCancel = (jobId) => {
    console.log('Cancelling job:', jobId);
  };

  const handleJobDetails = (job) => {
    console.log('Viewing job details:', job);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={user} onLogout={logout} processingCount={processingJobs?.length} />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                <div className="text-lg font-medium text-foreground">Loading Analytics Data</div>
                <div className="text-sm text-muted-foreground">
                  Analyzing your channel performance...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={logout} processingCount={processingJobs?.length} />
      <ProcessingStatusIndicator 
        jobs={processingJobs}
        onCancel={handleJobCancel}
        onViewDetails={handleJobDetails}
      />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Channel Analytics</h1>
              <p className="text-muted-foreground mt-2">
                Comprehensive insights and performance data for your YouTube channel
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Export Report
              </Button>
              <Button
                variant="default"
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={16}
              >
                Refresh Data
              </Button>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 bg-card border border-border rounded-lg p-2">
            {sections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
                  ${activeSection === section?.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon name={section?.icon} size={16} color="currentColor" />
                <span>{section?.label}</span>
              </button>
            ))}
          </div>

          {/* Content Sections */}
          <div className="space-y-8">
            {activeSection === 'overview' && (
              <MetricsOverview 
                metrics={metricsData}
                dateRange={dateRange}
                onDateRangeChange={handleDateRangeChange}
              />
            )}

            {activeSection === 'performance' && (
              <PerformanceCharts 
                chartData={chartData}
                onChartTypeChange={(type) => console.log('Chart type changed:', type)}
              />
            )}

            {activeSection === 'content' && (
              <TopPerformingContent 
                videos={topVideos}
                onVideoSelect={handleVideoSelect}
              />
            )}

            {activeSection === 'audience' && (
              <AudienceInsights 
                audienceData={audienceData}
              />
            )}

            {activeSection === 'insights' && (
              <AIInsightsPanel 
                insights={aiInsights}
                onApplyRecommendation={handleApplyRecommendation}
                onDismissInsight={handleDismissInsight}
              />
            )}

            {activeSection === 'competitors' && (
              <CompetitorAnalysis 
                competitors={competitors}
                onAddCompetitor={handleAddCompetitor}
                onRemoveCompetitor={handleRemoveCompetitor}
              />
            )}
          </div>

          {/* Quick Actions Footer */}
          <div className="mt-12 p-6 bg-card border border-border rounded-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Ready to optimize your channel?</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Use AI-powered insights to create better content and grow your audience
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => window.location.href = '/trend-research'}
                  iconName="Search"
                  iconPosition="left"
                  iconSize={16}
                >
                  Research Trends
                </Button>
                <Button
                  variant="default"
                  onClick={() => window.location.href = '/video-generation'}
                  iconName="Video"
                  iconPosition="left"
                  iconSize={16}
                >
                  Create Video
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChannelAnalytics;