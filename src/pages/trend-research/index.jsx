import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProcessingStatusIndicator from '../../components/ui/ProcessingStatusIndicator';
import TrendingTopicsTable from './components/TrendingTopicsTable';
import TrendFilters from './components/TrendFilters';
import TrendAnalyticsPanel from './components/TrendAnalyticsPanel';
import BookmarkedTrends from './components/BookmarkedTrends';
import TrendAlerts from './components/TrendAlerts';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TrendResearch = () => {
  const navigate = useNavigate();
  const [user] = useState({
    id: 'user_123',
    email: 'creator@example.com',
    name: 'Content Creator',
    channelId: 'channel_456',
    channelName: 'My YouTube Channel'
  });

  const [selectedTrend, setSelectedTrend] = useState(null);
  const [bookmarkedTrends, setBookmarkedTrends] = useState(['trend_1', 'trend_3', 'trend_7']);
  const [isLoading, setIsLoading] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'opportunityScore', direction: 'desc' });
  const [filters, setFilters] = useState({
    searchQuery: '',
    category: 'all',
    timeframe: '7d',
    region: 'global',
    competition: 'all',
    audience: 'all',
    minOpportunityScore: 0,
    minSearchVolume: 0
  });

  const [alerts, setAlerts] = useState([
    {
      id: 'alert_1',
      keyword: 'AI technology',
      threshold: 'high',
      frequency: 'daily',
      categories: ['technology'],
      regions: ['global'],
      isActive: true,
      createdAt: new Date('2024-01-10'),
      lastTriggered: new Date('2024-01-16'),
      triggerCount: 5
    },
    {
      id: 'alert_2',
      keyword: 'gaming trends',
      threshold: 'medium',
      frequency: 'hourly',
      categories: ['gaming', 'entertainment'],
      regions: ['us'],
      isActive: false,
      createdAt: new Date('2024-01-12'),
      lastTriggered: null,
      triggerCount: 0
    }
  ]);

  const [processingJobs] = useState([
    {
      id: 'job_1',
      title: 'AI Technology Trend Analysis',
      status: 'processing',
      progress: 65,
      type: 'trend_analysis'
    }
  ]);

  // Mock trending topics data
  const [trends] = useState([
    {
      id: 'trend_1',
      topic: 'AI-Powered Video Editing Tools',
      description: 'Revolutionary AI tools that are transforming video editing workflows for content creators worldwide.',
      category: 'Technology',
      searchVolume: 125000,
      competition: 'Medium',
      opportunityScore: 85,
      trendDirection: 'up',
      trendPercentage: 45,
      keywords: ['AI video editing', 'automated editing', 'video AI tools'],
      relatedTopics: ['Machine Learning', 'Content Creation', 'Video Production']
    },
    {
      id: 'trend_2',
      topic: 'Sustainable Gaming Hardware',
      description: 'Eco-friendly gaming equipment and sustainable practices in the gaming industry.',
      category: 'Gaming',
      searchVolume: 89000,
      competition: 'Low',
      opportunityScore: 92,
      trendDirection: 'up',
      trendPercentage: 67,
      keywords: ['sustainable gaming', 'eco gaming hardware', 'green gaming'],
      relatedTopics: ['Environmental Gaming', 'Sustainable Tech', 'Green Technology']
    },
    {
      id: 'trend_3',
      topic: 'Virtual Reality Fitness',
      description: 'VR fitness applications and immersive workout experiences gaining popularity.',
      category: 'Health',
      searchVolume: 156000,
      competition: 'High',
      opportunityScore: 78,
      trendDirection: 'up',
      trendPercentage: 34,
      keywords: ['VR fitness', 'virtual reality workout', 'immersive fitness'],
      relatedTopics: ['Virtual Reality', 'Fitness Technology', 'Health Apps']
    },
    {
      id: 'trend_4',
      topic: 'Micro-Learning Platforms',
      description: 'Short-form educational content and bite-sized learning experiences.',
      category: 'Education',
      searchVolume: 67000,
      competition: 'Medium',
      opportunityScore: 88,
      trendDirection: 'up',
      trendPercentage: 52,
      keywords: ['micro learning', 'bite-sized education', 'short learning'],
      relatedTopics: ['Online Education', 'Learning Technology', 'Educational Content']
    },
    {
      id: 'trend_5',
      topic: 'Plant-Based Cooking Hacks',
      description: 'Creative plant-based recipes and cooking techniques for healthy living.',
      category: 'Lifestyle',
      searchVolume: 234000,
      competition: 'High',
      opportunityScore: 72,
      trendDirection: 'up',
      trendPercentage: 28,
      keywords: ['plant based cooking', 'vegan recipes', 'healthy cooking'],
      relatedTopics: ['Healthy Eating', 'Vegan Lifestyle', 'Cooking Tips']
    },
    {
      id: 'trend_6',
      topic: 'Remote Work Productivity',
      description: 'Tools and strategies for maximizing productivity while working from home.',
      category: 'Business',
      searchVolume: 198000,
      competition: 'High',
      opportunityScore: 65,
      trendDirection: 'down',
      trendPercentage: -12,
      keywords: ['remote work tips', 'work from home productivity', 'remote productivity'],
      relatedTopics: ['Remote Work', 'Productivity Tools', 'Work-Life Balance']
    },
    {
      id: 'trend_7',
      topic: 'Cryptocurrency for Beginners',
      description: 'Educational content about cryptocurrency basics and investment strategies.',
      category: 'Finance',
      searchVolume: 445000,
      competition: 'High',
      opportunityScore: 58,
      trendDirection: 'up',
      trendPercentage: 15,
      keywords: ['crypto basics', 'cryptocurrency guide', 'crypto investing'],
      relatedTopics: ['Blockchain', 'Digital Currency', 'Investment']
    },
    {
      id: 'trend_8',
      topic: 'Minimalist Home Design',
      description: 'Simple and clean home design trends focusing on functionality and aesthetics.',
      category: 'Lifestyle',
      searchVolume: 178000,
      competition: 'Medium',
      opportunityScore: 81,
      trendDirection: 'up',
      trendPercentage: 39,
      keywords: ['minimalist design', 'simple home decor', 'clean design'],
      relatedTopics: ['Interior Design', 'Home Decor', 'Minimalism']
    }
  ]);

  useEffect(() => {
    // Simulate loading trends
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleLogout = () => {
    navigate('/login');
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      searchQuery: '',
      category: 'all',
      timeframe: '7d',
      region: 'global',
      competition: 'all',
      audience: 'all',
      minOpportunityScore: 0,
      minSearchVolume: 0
    });
  };

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const handleTrendSelect = (trend) => {
    setSelectedTrend(trend);
  };

  const handleBookmark = (trend) => {
    setBookmarkedTrends(prev => {
      if (prev?.includes(trend?.id)) {
        return prev?.filter(id => id !== trend?.id);
      } else {
        return [...prev, trend?.id];
      }
    });
  };

  const handleRemoveBookmark = (trendId) => {
    setBookmarkedTrends(prev => prev?.filter(id => id !== trendId));
  };

  const handleCreateContent = (trend) => {
    navigate('/video-generation', { 
      state: { 
        selectedTrend: trend,
        fromTrendResearch: true 
      } 
    });
  };

  const handleSetAlert = (trend) => {
    const newAlert = {
      id: `alert_${Date.now()}`,
      keyword: trend?.topic,
      threshold: 'medium',
      frequency: 'daily',
      categories: [trend?.category?.toLowerCase()],
      regions: ['global'],
      isActive: true,
      createdAt: new Date(),
      lastTriggered: null,
      triggerCount: 0
    };
    setAlerts(prev => [...prev, newAlert]);
  };

  const handleCreateAlert = (alert) => {
    setAlerts(prev => [...prev, alert]);
  };

  const handleUpdateAlert = (alertId, updates) => {
    setAlerts(prev => prev?.map(alert => 
      alert?.id === alertId ? { ...alert, ...updates } : alert
    ));
  };

  const handleDeleteAlert = (alertId) => {
    setAlerts(prev => prev?.filter(alert => alert?.id !== alertId));
  };

  const handleToggleAlert = (alertId) => {
    setAlerts(prev => prev?.map(alert => 
      alert?.id === alertId ? { ...alert, isActive: !alert?.isActive } : alert
    ));
  };

  // Filter trends based on current filters
  const filteredTrends = trends?.filter(trend => {
    if (filters?.searchQuery && !trend?.topic?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase()) && 
        !trend?.description?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase())) {
      return false;
    }
    if (filters?.category !== 'all' && trend?.category?.toLowerCase() !== filters?.category) {
      return false;
    }
    if (filters?.competition !== 'all' && trend?.competition?.toLowerCase() !== filters?.competition) {
      return false;
    }
    if (trend?.opportunityScore < filters?.minOpportunityScore) {
      return false;
    }
    if (trend?.searchVolume < filters?.minSearchVolume) {
      return false;
    }
    return true;
  });

  const bookmarkedTrendsList = trends?.filter(trend => bookmarkedTrends?.includes(trend?.id));

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={user} 
        onLogout={handleLogout}
        processingCount={processingJobs?.length}
      />
      <ProcessingStatusIndicator 
        jobs={processingJobs}
        onCancel={(jobId) => console.log('Cancel job:', jobId)}
        onViewDetails={(job) => console.log('View details:', job)}
      />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Trend Research
              </h1>
              <p className="text-muted-foreground mt-2">
                Discover and analyze trending YouTube topics for strategic content creation
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => navigate('/dashboard')}
                iconName="ArrowLeft"
                iconPosition="left"
                iconSize={16}
              >
                Back to Dashboard
              </Button>
              <Button
                variant="default"
                onClick={() => navigate('/video-generation')}
                iconName="Video"
                iconPosition="left"
                iconSize={16}
              >
                Create Content
              </Button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar - Filters and Bookmarks */}
            <div className="lg:col-span-1 space-y-6">
              <TrendFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
                isLoading={isLoading}
              />
              
              <BookmarkedTrends
                bookmarkedTrends={bookmarkedTrendsList}
                onRemoveBookmark={handleRemoveBookmark}
                onTrendSelect={handleTrendSelect}
                onCreateContent={handleCreateContent}
              />
            </div>

            {/* Main Content - Trending Topics */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats Overview */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name="TrendingUp" 
                      size={16} 
                      color="currentColor"
                      className="text-primary"
                    />
                    <span className="text-sm text-muted-foreground">Trending</span>
                  </div>
                  <div className="text-2xl font-bold text-foreground mt-1">
                    {filteredTrends?.length}
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name="Bookmark" 
                      size={16} 
                      color="currentColor"
                      className="text-warning"
                    />
                    <span className="text-sm text-muted-foreground">Bookmarked</span>
                  </div>
                  <div className="text-2xl font-bold text-foreground mt-1">
                    {bookmarkedTrends?.length}
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name="Bell" 
                      size={16} 
                      color="currentColor"
                      className="text-accent"
                    />
                    <span className="text-sm text-muted-foreground">Alerts</span>
                  </div>
                  <div className="text-2xl font-bold text-foreground mt-1">
                    {alerts?.filter(a => a?.isActive)?.length}
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name="Target" 
                      size={16} 
                      color="currentColor"
                      className="text-success"
                    />
                    <span className="text-sm text-muted-foreground">High Opp.</span>
                  </div>
                  <div className="text-2xl font-bold text-foreground mt-1">
                    {filteredTrends?.filter(t => t?.opportunityScore >= 80)?.length}
                  </div>
                </div>
              </div>

              {/* Trending Topics Table */}
              <TrendingTopicsTable
                trends={filteredTrends}
                onTrendSelect={handleTrendSelect}
                selectedTrend={selectedTrend}
                sortConfig={sortConfig}
                onSort={handleSort}
                onBookmark={handleBookmark}
                bookmarkedTrends={bookmarkedTrends}
              />
            </div>

            {/* Right Sidebar - Analytics and Alerts */}
            <div className="lg:col-span-1 space-y-6">
              <TrendAnalyticsPanel
                selectedTrend={selectedTrend}
                onClose={() => setSelectedTrend(null)}
                onCreateContent={handleCreateContent}
                onSetAlert={handleSetAlert}
              />
              
              <TrendAlerts
                alerts={alerts}
                onCreateAlert={handleCreateAlert}
                onUpdateAlert={handleUpdateAlert}
                onDeleteAlert={handleDeleteAlert}
                onToggleAlert={handleToggleAlert}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TrendResearch;