import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { useOpenAI } from '../../../hooks/useOpenAI';

const TopicInputSection = ({ topic, onTopicChange, selectedType, className = "" }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { getTrendingTopics, isLoading, error } = useOpenAI();

  // Static fallback suggestions for immediate display
  const fallbackSuggestions = {
    tutorial: [
      "How to use ChatGPT for productivity in 2024",
      "React 19 new features explained",
      "iPhone 16 Pro setup guide",
      "Adobe Photoshop AI tools tutorial",
      "Python automation for beginners"
    ],
    review: [
      "iPhone 16 Pro Max honest review",
      "Tesla Model Y 2024 review",
      "MacBook Air M3 vs M2 comparison", 
      "Best budget smartphones 2024",
      "Netflix vs Disney+ comparison 2024"
    ],
    entertainment: [
      "Funny pet compilation 2024",
      "Epic travel fails compilation",
      "Celebrity look-alike challenge",
      "Trying viral TikTok trends",
      "24 hours in a tiny house challenge"
    ],
    news: [
      "AI breakthrough in healthcare 2024",
      "Climate change latest updates",
      "Tech industry changes 2024",
      "Space exploration milestones",
      "Cryptocurrency market analysis"
    ],
    lifestyle: [
      "Morning routine for productivity 2024",
      "Minimalist home organization",
      "Healthy meal prep ideas",
      "Self-care Sunday routine",
      "Budget-friendly fashion haul"
    ],
    gaming: [
      "Baldur\'s Gate 3 complete walkthrough",
      "FC 25 best team formations",
      "Minecraft castle building guide",
      "Call of Duty tips and tricks 2024",
      "Best indie games 2024"
    ]
  };

  useEffect(() => {
    if (selectedType && fallbackSuggestions?.[selectedType]) {
      setSuggestions(fallbackSuggestions?.[selectedType]);
    }
  }, [selectedType]);

  const handleSuggestionClick = (suggestion) => {
    onTopicChange(suggestion);
    setShowSuggestions(false);
  };

  const loadAITrendingTopics = async () => {
    if (!selectedType) return;
    
    try {
      const aiTopics = await getTrendingTopics(selectedType, 5);
      
      if (aiTopics && aiTopics?.length > 0) {
        setSuggestions(aiTopics);
      } else {
        // Fall back to static suggestions if AI fails
        setSuggestions(fallbackSuggestions?.[selectedType] || []);
      }
      
      setShowSuggestions(true);
    } catch (err) {
      console.error('Failed to load AI trending topics:', err);
      // Use fallback suggestions on error
      setSuggestions(fallbackSuggestions?.[selectedType] || []);
      setShowSuggestions(true);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Video Topic
        </h3>
        <p className="text-sm text-muted-foreground">
          Enter your video topic or get AI-powered trending suggestions
        </p>
      </div>
      
      <div className="space-y-3">
        <Input
          label="Topic or Title"
          type="text"
          placeholder="Enter your video topic..."
          value={topic}
          onChange={(e) => onTopicChange(e?.target?.value)}
          description="Be specific to get better AI-generated content"
          className="w-full"
        />

        <div className="flex items-center space-x-2 flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadAITrendingTopics}
            loading={isLoading}
            disabled={!selectedType}
            iconName="Sparkles"
            iconPosition="left"
            iconSize={14}
            className="flex-shrink-0"
          >
            AI Trending Topics
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSuggestions(!showSuggestions)}
            iconName={showSuggestions ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={14}
            className="flex-shrink-0"
          >
            {showSuggestions ? "Hide" : "Show"} Suggestions
          </Button>

          {!selectedType && (
            <p className="text-xs text-muted-foreground">
              Select a video type first
            </p>
          )}
        </div>

        {error && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={16} color="currentColor" className="text-error mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-error font-medium">AI Service Error</p>
                <p className="text-xs text-error/80 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {showSuggestions && suggestions?.length > 0 && (
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex items-center space-x-2 mb-3">
              <Icon 
                name="Lightbulb" 
                size={16} 
                color="currentColor" 
                className="text-accent" 
              />
              <span className="text-sm font-medium text-foreground">
                {isLoading ? 'AI-Generated' : 'Trending'} {selectedType || 'Topics'}
              </span>
              {error && (
                <span className="text-xs text-muted-foreground">
                  (Showing fallback suggestions)
                </span>
              )}
            </div>
            <div className="space-y-2">
              {suggestions?.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left p-3 bg-card rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground group-hover:text-primary pr-2">
                      {suggestion}
                    </span>
                    <Icon 
                      name="Plus" 
                      size={14} 
                      color="currentColor" 
                      className="text-muted-foreground group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
                    />
                  </div>
                </button>
              ))}
            </div>
            
            <div className="pt-2 mt-4 border-t border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Info" size={12} color="currentColor" className="text-info" />
                <p className="text-xs text-info">
                  Topics are generated using AI and current trends analysis
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicInputSection;