import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProcessingStatusIndicator from '../../components/ui/ProcessingStatusIndicator';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import MetricsCard from './components/MetricsCard';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import ContentCalendar from './components/ContentCalendar';
import PerformanceChart from './components/PerformanceChart';
import NotificationPanel from './components/NotificationPanel';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [processingJobs, setProcessingJobs] = useState([]);
  const [activities, setActivities] = useState([]);
  const [scheduledVideos, setScheduledVideos] = useState([]);

  useEffect(() => {
    // Initialize mock data
    initializeMockData();
  }, []);

  const initializeMockData = () => {
    // Mock processing jobs
    const mockJobs = [
      {
        id: 'job_1',
        title: 'Top 10 AI Tools for 2024',
        status: 'processing',
        progress: 75,
        type: 'video_generation'
      },
      {
        id: 'job_2',
        title: 'How to Start a YouTube Channel',
        status: 'queued',
        progress: 0,
        type: 'video_generation'
      }
    ];

    // Mock activities
    const mockActivities = [
      {
        id: 1,
        type: 'video_generated',
        title: 'Video Generated Successfully',
        description: '"5 Productivity Hacks" has been created and is ready for review.',
        timestamp: new Date(Date.now() - 300000),
        action: {
          label: 'Review',
          icon: 'Eye',
          onClick: () => navigate('/video-generation')
        }
      },
      {
        id: 2,
        type: 'trend_alert',
        title: 'Trending Topic Alert',
        description: '"AI automation" is trending up 35% in your niche.',
        timestamp: new Date(Date.now() - 900000),
        action: {
          label: 'Create Content',
          icon: 'Plus',
          onClick: () => navigate('/trend-research')
        }
      },
      {
        id: 3,
        type: 'video_published',
        title: 'Video Published',
        description: '"Best React Hooks 2024" has been successfully uploaded to YouTube.',
        timestamp: new Date(Date.now() - 1800000),
        action: {
          label: 'View Analytics',
          icon: 'BarChart3',
          onClick: () => navigate('/channel-analytics')
        }
      },
      {
        id: 4,
        type: 'processing_complete',
        title: 'Batch Processing Complete',
        description: '3 videos have been processed and are ready for scheduling.',
        timestamp: new Date(Date.now() - 3600000)
      },
      {
        id: 5,
        type: 'schedule_updated',
        title: 'Schedule Updated',
        description: 'Content calendar has been updated with 5 new video slots.',
        timestamp: new Date(Date.now() - 7200000)
      }
    ];

    // Mock scheduled videos
    const mockScheduledVideos = [
      {
        id: 'video_1',
        title: 'React Best Practices',
        scheduledDate: new Date(Date.now() + 86400000), // Tomorrow
        status: 'scheduled'
      },
      {
        id: 'video_2',
        title: 'JavaScript Tips & Tricks',
        scheduledDate: new Date(Date.now() + 172800000), // Day after tomorrow
        status: 'processing'
      },
      {
        id: 'video_3',
        title: 'Web Development Trends',
        scheduledDate: new Date(Date.now() + 259200000), // 3 days from now
        status: 'ready'
      },
      {
        id: 'video_4',
        title: 'CSS Grid Tutorial',
        scheduledDate: new Date(Date.now() + 345600000), // 4 days from now
        status: 'scheduled'
      },
      {
        id: 'video_5',
        title: 'Node.js Performance',
        scheduledDate: new Date(Date.now() + 432000000), // 5 days from now
        status: 'ready'
      }
    ];

    setProcessingJobs(mockJobs);
    setActivities(mockActivities);
    setScheduledVideos(mockScheduledVideos);
  };

  const metricsData = [
    {
      title: 'Videos Generated',
      value: '127',
      change: '+12%',
      changeType: 'positive',
      icon: 'Video',
      description: 'Total AI-generated videos this month',
      trend: [65, 78, 82, 95, 103, 115, 127]
    },
    {
      title: 'Publishing Success',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'positive',
      icon: 'Upload',
      description: 'Successful uploads to YouTube',
      trend: [88, 90, 92, 91, 93, 94, 94.2]
    },
    {
      title: 'Channel Growth',
      value: '2,847',
      change: '+18%',
      changeType: 'positive',
      icon: 'Users',
      description: 'New subscribers this month',
      trend: [2100, 2250, 2400, 2550, 2650, 2750, 2847]
    },
    {
      title: 'Trending Content',
      value: '8',
      change: '+3',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'Videos currently trending',
      trend: [3, 4, 5, 6, 7, 8, 8]
    }
  ];

  const handleJobCancel = (jobId) => {
    setProcessingJobs(prev => prev?.filter(job => job?.id !== jobId));
  };

  const handleJobViewDetails = (job) => {
    if (job?.type === 'all') {
      navigate('/video-generation');
    } else {
      navigate('/video-generation', { state: { jobId: job?.id } });
    }
  };

  const handleActivityViewAll = () => {
    navigate('/dashboard', { state: { tab: 'activity' } });
  };

  const handleVideoReschedule = (video) => {
    console.log('Reschedule video:', video);
    // Implement rescheduling logic
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={user} 
        onLogout={logout}
        processingCount={processingJobs?.filter(job => job?.status === 'processing')?.length}
      />
      <ProcessingStatusIndicator
        jobs={processingJobs}
        onCancel={handleJobCancel}
        onViewDetails={handleJobViewDetails}
      />
      <NotificationPanel />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {user?.name || 'Creator'}!
            </h1>
            <p className="text-muted-foreground">
              Here's what's happening with your YouTube automation today.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                description={metric?.description}
                trend={metric?.trend}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Activity Feed - Takes 2 columns on large screens */}
            <div className="lg:col-span-2">
              <ActivityFeed 
                activities={activities}
                onViewAll={handleActivityViewAll}
              />
            </div>

            {/* Quick Actions - Takes 1 column */}
            <div>
              <QuickActions />
            </div>
          </div>

          {/* Performance Chart and Calendar */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
            <PerformanceChart />
            <ContentCalendar 
              scheduledVideos={scheduledVideos}
              onReschedule={handleVideoReschedule}
            />
          </div>

          {/* Additional Stats Section */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Channel Overview
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {user?.subscriberCount?.toLocaleString() || '1,250'}
                </div>
                <div className="text-sm text-muted-foreground">Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">
                  {user?.videoCount || '45'}
                </div>
                <div className="text-sm text-muted-foreground">Total Videos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success mb-1">
                  {user?.viewCount?.toLocaleString() || '125,000'}
                </div>
                <div className="text-sm text-muted-foreground">Total Views</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">4.8</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;