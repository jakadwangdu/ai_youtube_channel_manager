import React, { useState, useEffect, useCallback } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { useOpenAI } from '../../../hooks/useOpenAI';

const PreviewPanel = ({ 
  topic, 
  selectedType, 
  parameters, 
  isGenerating = false,
  className = "" 
}) => {
  const [previewData, setPreviewData] = useState({
    script: "",
    title: "",
    description: "",
    tags: [],
    thumbnailIdeas: [],
    contentOutline: []
  });
  const [activeTab, setActiveTab] = useState('script');
  const [lastGeneratedParams, setLastGeneratedParams] = useState(null);
  
  const { 
    generateVideoContent, 
    isLoading, 
    error,
    clearError
  } = useOpenAI();

  // Check if parameters have changed significantly
  const paramsChanged = useCallback(() => {
    const currentParams = {
      topic: topic?.trim(),
      selectedType,
      duration: parameters?.duration,
      tone: parameters?.tone,
      audience: parameters?.audience
    };
    
    return JSON.stringify(currentParams) !== JSON.stringify(lastGeneratedParams);
  }, [topic, selectedType, parameters, lastGeneratedParams]);

  // Generate preview when parameters change
  useEffect(() => {
    const shouldGenerate = topic?.trim() && 
                          selectedType && 
                          parameters?.duration && 
                          parameters?.tone && 
                          parameters?.audience &&
                          paramsChanged();

    if (shouldGenerate) {
      generatePreview();
    }
  }, [topic, selectedType, parameters]);

  const generatePreview = async () => {
    try {
      clearError();
      
      const generationParams = {
        topic: topic?.trim(),
        videoType: selectedType,
        duration: parameters?.duration,
        tone: parameters?.tone,
        audience: parameters?.audience,
        keywords: parameters?.keywords || '',
        callToAction: parameters?.callToAction || 'Don\'t forget to like and subscribe!'
      };

      const content = await generateVideoContent(generationParams);
      
      setPreviewData({
        script: content?.script || '',
        title: content?.title || '',
        description: content?.description || '',
        tags: content?.tags || [],
        thumbnailIdeas: content?.thumbnailIdeas || [],
        contentOutline: content?.contentOutline || []
      });

      setLastGeneratedParams(generationParams);
      
    } catch (err) {
      console.error('Error generating preview:', err);
      // Keep existing preview data on error, just show error state
    }
  };

  const tabs = [
    { id: 'script', label: 'Script', icon: 'FileText' },
    { id: 'metadata', label: 'Metadata', icon: 'Tag' },
    { id: 'outline', label: 'Outline', icon: 'List' },
    { id: 'thumbnails', label: 'Thumbnails', icon: 'Image' }
  ];

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard?.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const hasValidInput = topic?.trim() && selectedType && parameters?.duration && parameters?.tone && parameters?.audience;

  if (!hasValidInput) {
    return (
      <div className={`bg-card border border-border rounded-lg p-8 ${className}`}>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Icon name="Eye" size={24} color="currentColor" className="text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              AI Content Preview
            </h3>
            <p className="text-sm text-muted-foreground">
              Complete the form to see AI-generated content preview
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <Icon name="Sparkles" size={18} color="currentColor" className="text-primary" />
              <h3 className="text-lg font-semibold text-foreground">
                AI Preview
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              OpenAI-powered content generation
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={generatePreview}
            loading={isLoading}
            iconName="RefreshCw"
            iconSize={14}
          >
            Regenerate
          </Button>
        </div>
        
        {error && (
          <div className="mt-3 bg-error/10 border border-error/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={14} color="currentColor" className="text-error mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-error font-medium">AI Generation Error</p>
                <p className="text-xs text-error/80 mt-1 break-words">{error}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border overflow-x-auto">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`
              flex items-center space-x-2 px-3 py-3 text-sm font-medium transition-colors duration-200 whitespace-nowrap flex-shrink-0
              ${activeTab === tab?.id 
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }
            `}
          >
            <Icon name={tab?.icon} size={16} color="currentColor" />
            <span className="hidden sm:inline">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {(isLoading || isGenerating) && !previewData?.script ? (
          <div className="flex items-center justify-center py-8">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-muted-foreground">
                Generating AI content...
              </span>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'script' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground">AI Generated Script</h4>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => copyToClipboard(previewData?.script)}
                    iconName="Copy"
                    iconSize={12}
                  >
                    Copy
                  </Button>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <pre className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {previewData?.script || 'Script will appear here after AI generation...'}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'metadata' && (
              <div className="space-y-6">
                {/* Title */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-foreground">AI Generated Title</h4>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => copyToClipboard(previewData?.title)}
                      iconName="Copy"
                      iconSize={12}
                    >
                      Copy
                    </Button>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-sm text-foreground font-medium">
                      {previewData?.title || 'Title will be generated...'}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-foreground">Description</h4>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => copyToClipboard(previewData?.description)}
                      iconName="Copy"
                      iconSize={12}
                    >
                      Copy
                    </Button>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <pre className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                      {previewData?.description || 'Description will be generated...'}
                    </pre>
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">AI Generated Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {previewData?.tags?.length > 0 ? (
                      previewData?.tags?.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        Tags will be generated...
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'outline' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground">Content Outline</h4>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => copyToClipboard(previewData?.contentOutline?.join('\n'))}
                    iconName="Copy"
                    iconSize={12}
                  >
                    Copy
                  </Button>
                </div>
                <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                  {previewData?.contentOutline?.length > 0 ? (
                    previewData?.contentOutline?.map((section, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm text-foreground">
                          {section}
                        </p>
                      </div>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Content outline will be generated...
                    </span>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'thumbnails' && (
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">AI Thumbnail Ideas</h4>
                <div className="space-y-3">
                  {previewData?.thumbnailIdeas?.length > 0 ? (
                    previewData?.thumbnailIdeas?.map((idea, index) => (
                      <div key={index} className="bg-muted/50 rounded-lg p-3">
                        <div className="flex items-start space-x-2">
                          <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                            {index + 1}
                          </div>
                          <p className="text-sm text-foreground">
                            {idea}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Thumbnail ideas will be generated...
                    </span>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={14} color="currentColor" className="text-accent" />
          <p className="text-xs text-muted-foreground">
            Powered by OpenAI GPT-4o • Content optimized for YouTube
          </p>
        </div>
      </div>
    </div>
  );
};

export default PreviewPanel;