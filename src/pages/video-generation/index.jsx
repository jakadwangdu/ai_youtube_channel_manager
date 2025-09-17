import React, { useState, useEffect } from 'react';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import Header from '../../components/ui/Header';
import ProcessingStatusIndicator from '../../components/ui/ProcessingStatusIndicator';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import { useOpenAI } from '../../hooks/useOpenAI';

// Import components
import VideoTypeSelector from './components/VideoTypeSelector';
import TopicInputSection from './components/TopicInputSection';
import VideoParametersForm from './components/VideoParametersForm';
import PreviewPanel from './components/PreviewPanel';
import AdvancedOptionsPanel from './components/AdvancedOptionsPanel';
import GenerationProgressModal from './components/GenerationProgressModal';

const VideoGeneration = () => {
  const { user, logout } = useAuth();
  const { 
    generateVideoContent, 
    isLoading: aiLoading, 
    error: aiError,
    checkConnection,
    connectionStatus 
  } = useOpenAI();
  
  // Form state
  const [selectedType, setSelectedType] = useState('');
  const [topic, setTopic] = useState('');
  const [parameters, setParameters] = useState({
    duration: '',
    tone: '',
    audience: '',
    language: 'en',
    keywords: '',
    callToAction: '',
    complexity: 5,
    creativity: 7
  });
  const [advancedOptions, setAdvancedOptions] = useState({
    voiceStyle: '',
    backgroundMusic: 'none',
    voiceSpeed: 1,
    musicVolume: 30,
    brandingLevel: 'standard',
    brandColor: '#3B82F6',
    channelName: '',
    includeCaptions: true,
    includeCallToAction: false,
    generateVariants: false,
    optimizeForShorts: false
  });

  // UI state
  const [isGenerating, setIsGenerating] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [processingJobs, setProcessingJobs] = useState([]);
  const [formErrors, setFormErrors] = useState({});

  // Check OpenAI connection on component mount
  useEffect(() => {
    checkConnection();
  }, [checkConnection]);

  // Mock processing jobs for status indicator
  useEffect(() => {
    const mockJobs = [
      {
        id: 'job_1',
        title: 'iPhone 15 Pro Review Tutorial',
        status: 'processing',
        progress: 65,
        type: 'review'
      },
      {
        id: 'job_2',
        title: 'React Hooks Complete Guide',
        status: 'completed',
        progress: 100,
        type: 'tutorial'
      }
    ];
    setProcessingJobs(mockJobs);
  }, []);

  const validateForm = () => {
    const errors = {};
    
    if (!selectedType) {
      errors.type = 'Please select a video type';
    }
    
    if (!topic?.trim()) {
      errors.topic = 'Please enter a video topic';
    }
    
    if (!parameters?.duration) {
      errors.duration = 'Please select video duration';
    }
    
    if (!parameters?.tone) {
      errors.tone = 'Please select content tone';
    }
    
    if (!parameters?.audience) {
      errors.audience = 'Please select target audience';
    }

    setFormErrors(errors);
    return Object.keys(errors)?.length === 0;
  };

  const handleGenerate = async () => {
    if (!validateForm()) {
      return;
    }

    // Check if API key is configured
    if (!import.meta.env?.VITE_OPENAI_API_KEY || import.meta.env?.VITE_OPENAI_API_KEY === 'your-openai-api-key-here') {
      setFormErrors({ 
        api: 'OpenAI API key not configured. Please add your API key to the .env file.' 
      });
      return;
    }

    setIsGenerating(true);
    setShowProgressModal(true);
    setFormErrors({});

    try {
      // Create new processing job
      const newJob = {
        id: `job_${Date.now()}`,
        title: topic,
        status: 'processing',
        progress: 0,
        type: selectedType,
        startTime: new Date()
      };

      setProcessingJobs(prev => [...prev, newJob]);

      // Generate content using OpenAI
      const generationParams = {
        topic: topic?.trim(),
        videoType: selectedType,
        duration: parameters?.duration,
        tone: parameters?.tone,
        audience: parameters?.audience,
        keywords: parameters?.keywords,
        callToAction: parameters?.callToAction || 'Don\'t forget to like and subscribe!'
      };

      // Update job progress incrementally
      const updateProgress = (progress) => {
        setProcessingJobs(prev => 
          prev?.map(job => 
            job?.id === newJob?.id 
              ? { ...job, progress }
              : job
          )
        );
      };

      // Simulate progressive updates
      updateProgress(20);
      
      const generatedContent = await generateVideoContent(generationParams);
      
      updateProgress(100);

      // Update job status to completed
      setProcessingJobs(prev => 
        prev?.map(job => 
          job?.id === newJob?.id 
            ? { 
                ...job, 
                status: 'completed', 
                progress: 100,
                generatedContent 
              }
            : job
        )
      );

      console.log('Generated content:', generatedContent);
      
    } catch (error) {
      console.error('Generation error:', error);
      
      // Update job status to failed
      setProcessingJobs(prev => 
        prev?.map(job => 
          job?.id === newJob?.id 
            ? { ...job, status: 'failed', error: error?.message }
            : job
        )
      );
      
      setFormErrors({ 
        generation: error?.message || 'Failed to generate video content' 
      });
    } finally {
      setIsGenerating(false);
      setShowProgressModal(false);
    }
  };

  const handleCancelGeneration = () => {
    setIsGenerating(false);
    setShowProgressModal(false);
    
    // Remove the current job
    setProcessingJobs(prev => 
      prev?.filter(job => job?.status !== 'processing' || job?.progress > 50)
    );
  };

  const handleJobCancel = (jobId) => {
    setProcessingJobs(prev => prev?.filter(job => job?.id !== jobId));
  };

  const handleJobViewDetails = (job) => {
    console.log('View job details:', job);
    // Navigate to job details or show modal
  };

  const resetForm = () => {
    setSelectedType('');
    setTopic('');
    setParameters({
      duration: '',
      tone: '',
      audience: '',
      language: 'en',
      keywords: '',
      callToAction: '',
      complexity: 5,
      creativity: 7
    });
    setAdvancedOptions({
      voiceStyle: '',
      backgroundMusic: 'none',
      voiceSpeed: 1,
      musicVolume: 30,
      brandingLevel: 'standard',
      brandColor: '#3B82F6',
      channelName: '',
      includeCaptions: true,
      includeCallToAction: false,
      generateVariants: false,
      optimizeForShorts: false
    });
    setFormErrors({});
  };

  const isFormValid = selectedType && topic?.trim() && parameters?.duration && parameters?.tone && parameters?.audience;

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
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
          {/* Page Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                    AI Video Generation
                  </h1>
                  {connectionStatus === 'connected' && (
                    <Icon name="Sparkles" size={20} color="currentColor" className="text-primary" />
                  )}
                </div>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Create engaging YouTube content with OpenAI-powered generation
                </p>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetForm}
                  iconName="RotateCcw"
                  iconPosition="left"
                  iconSize={16}
                  className="flex-shrink-0"
                >
                  Reset
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleGenerate}
                  loading={isGenerating}
                  disabled={!isFormValid}
                  iconName="Sparkles"
                  iconPosition="left"
                  iconSize={16}
                  className="flex-shrink-0"
                >
                  Generate with AI
                </Button>
              </div>
            </div>

            {/* Connection Status & Errors */}
            {connectionStatus === 'failed' && (
              <div className="mt-4 bg-error/10 border border-error/20 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <Icon name="AlertCircle" size={16} color="currentColor" className="text-error mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-error font-medium">OpenAI Connection Failed</p>
                    <p className="text-xs text-error/80 mt-1">Please check your API key configuration</p>
                  </div>
                </div>
              </div>
            )}

            {(formErrors?.api || formErrors?.generation) && (
              <div className="mt-4 bg-error/10 border border-error/20 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <Icon name="AlertCircle" size={16} color="currentColor" className="text-error mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-error font-medium">Generation Error</p>
                    <p className="text-xs text-error/80 mt-1">{formErrors?.api || formErrors?.generation}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Main Content Grid - Enhanced Responsive Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
            {/* Left Column - Form */}
            <div className="xl:col-span-2 space-y-6 sm:space-y-8">
              {/* Step 1: Video Type Selection */}
              <div className="bg-card border border-border rounded-lg p-4 sm:p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                    1
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground">
                    Choose Video Type
                  </h2>
                </div>
                <VideoTypeSelector
                  selectedType={selectedType}
                  onTypeChange={setSelectedType}
                />
                {formErrors?.type && (
                  <p className="text-error text-sm mt-2">{formErrors?.type}</p>
                )}
              </div>

              {/* Step 2: Topic Input */}
              <div className="bg-card border border-border rounded-lg p-4 sm:p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                    2
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground">
                    Define Your Topic
                  </h2>
                </div>
                <TopicInputSection
                  topic={topic}
                  onTopicChange={setTopic}
                  selectedType={selectedType}
                />
                {formErrors?.topic && (
                  <p className="text-error text-sm mt-2">{formErrors?.topic}</p>
                )}
              </div>

              {/* Step 3: Parameters */}
              <div className="bg-card border border-border rounded-lg p-4 sm:p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                    3
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground">
                    Set Parameters
                  </h2>
                </div>
                <VideoParametersForm
                  parameters={parameters}
                  onParameterChange={setParameters}
                />
                {(formErrors?.duration || formErrors?.tone || formErrors?.audience) && (
                  <div className="mt-4 space-y-1">
                    {formErrors?.duration && (
                      <p className="text-error text-sm">{formErrors?.duration}</p>
                    )}
                    {formErrors?.tone && (
                      <p className="text-error text-sm">{formErrors?.tone}</p>
                    )}
                    {formErrors?.audience && (
                      <p className="text-error text-sm">{formErrors?.audience}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Step 4: Advanced Options */}
              <AdvancedOptionsPanel
                options={advancedOptions}
                onOptionsChange={setAdvancedOptions}
              />
            </div>

            {/* Right Column - Preview - Enhanced Responsive */}
            <div className="xl:col-span-1 order-first xl:order-last">
              <div className="sticky top-20 xl:top-24">
                <PreviewPanel
                  topic={topic}
                  selectedType={selectedType}
                  parameters={parameters}
                  isGenerating={isGenerating || aiLoading}
                />
              </div>
            </div>
          </div>

          {/* Mobile Generate Button - Enhanced */}
          <div className="xl:hidden mt-6 sm:mt-8">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="font-medium text-foreground">
                    Ready to Generate?
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {isFormValid 
                      ? 'All required fields completed' 
                      : 'Please complete all required fields'
                    }
                  </p>
                </div>
                <Button
                  variant="default"
                  onClick={handleGenerate}
                  loading={isGenerating}
                  disabled={!isFormValid}
                  iconName="Sparkles"
                  iconPosition="left"
                  iconSize={16}
                  className="w-full sm:w-auto"
                >
                  Generate with AI
                </Button>
              </div>
            </div>
          </div>

          {/* Tips Section - Enhanced Responsive */}
          <div className="mt-8 sm:mt-12 bg-muted/50 rounded-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-3">
              <Icon name="Lightbulb" size={20} color="currentColor" className="text-accent flex-shrink-0 sm:mt-0.5" />
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground mb-2">
                  AI Generation Tips
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Be specific with your topic for more targeted AI content</li>
                  <li>• Choose tone that matches your target audience</li>
                  <li>• Include relevant keywords for better SEO optimization</li>
                  <li>• Select appropriate duration for optimal engagement</li>
                  <li>• Review and customize generated content before publishing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Generation Progress Modal */}
      <GenerationProgressModal
        isOpen={showProgressModal}
        onClose={() => setShowProgressModal(false)}
        onCancel={handleCancelGeneration}
        generationData={{
          topic,
          type: selectedType,
          duration: parameters?.duration
        }}
      />
    </div>
  );
};

export default VideoGeneration;