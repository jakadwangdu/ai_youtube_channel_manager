import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const VideoParametersForm = ({ 
  parameters, 
  onParameterChange, 
  className = "" 
}) => {
  const durationOptions = [
    { value: 'short', label: '30-60 seconds', description: 'Perfect for YouTube Shorts' },
    { value: 'medium', label: '2-5 minutes', description: 'Standard tutorial length' },
    { value: 'long', label: '8-15 minutes', description: 'In-depth content' },
    { value: 'extended', label: '20+ minutes', description: 'Comprehensive coverage' }
  ];

  const toneOptions = [
    { value: 'professional', label: 'Professional', description: 'Formal and authoritative' },
    { value: 'casual', label: 'Casual', description: 'Friendly and conversational' },
    { value: 'energetic', label: 'Energetic', description: 'Upbeat and enthusiastic' },
    { value: 'educational', label: 'Educational', description: 'Clear and instructional' },
    { value: 'humorous', label: 'Humorous', description: 'Light-hearted and funny' }
  ];

  const audienceOptions = [
    { value: 'beginner', label: 'Beginner', description: 'New to the topic' },
    { value: 'intermediate', label: 'Intermediate', description: 'Some experience' },
    { value: 'advanced', label: 'Advanced', description: 'Expert level' },
    { value: 'general', label: 'General Audience', description: 'Mixed skill levels' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' },
    { value: 'pt', label: 'Portuguese' },
    { value: 'ru', label: 'Russian' },
    { value: 'ja', label: 'Japanese' },
    { value: 'ko', label: 'Korean' },
    { value: 'zh', label: 'Chinese' }
  ];

  const handleChange = (field, value) => {
    onParameterChange({
      ...parameters,
      [field]: value
    });
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Video Parameters
        </h3>
        <p className="text-sm text-muted-foreground">
          Customize your video generation settings
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Duration Selection */}
        <Select
          label="Video Duration"
          description="Choose the target length for your video"
          options={durationOptions}
          value={parameters?.duration}
          onChange={(value) => handleChange('duration', value)}
          placeholder="Select duration..."
        />

        {/* Content Tone */}
        <Select
          label="Content Tone"
          description="Set the overall tone and style"
          options={toneOptions}
          value={parameters?.tone}
          onChange={(value) => handleChange('tone', value)}
          placeholder="Select tone..."
        />

        {/* Target Audience */}
        <Select
          label="Target Audience"
          description="Define your audience's expertise level"
          options={audienceOptions}
          value={parameters?.audience}
          onChange={(value) => handleChange('audience', value)}
          placeholder="Select audience..."
        />

        {/* Language */}
        <Select
          label="Language"
          description="Primary language for the video"
          options={languageOptions}
          value={parameters?.language}
          onChange={(value) => handleChange('language', value)}
          searchable
          placeholder="Select language..."
        />
      </div>
      {/* Advanced Parameters */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Icon name="Settings" size={16} color="currentColor" className="text-muted-foreground" />
          <h4 className="text-md font-medium text-foreground">
            Advanced Settings
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Keywords"
            type="text"
            placeholder="Enter keywords separated by commas"
            value={parameters?.keywords}
            onChange={(e) => handleChange('keywords', e?.target?.value)}
            description="Help AI understand your content focus"
          />

          <Input
            label="Call-to-Action"
            type="text"
            placeholder="Subscribe, Like, Comment..."
            value={parameters?.callToAction}
            onChange={(e) => handleChange('callToAction', e?.target?.value)}
            description="What action should viewers take?"
          />
        </div>

        {/* Complexity Slider */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Content Complexity
          </label>
          <div className="px-3">
            <input
              type="range"
              min="1"
              max="10"
              value={parameters?.complexity || 5}
              onChange={(e) => handleChange('complexity', parseInt(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Simple</span>
              <span className="font-medium text-foreground">
                Level {parameters?.complexity || 5}
              </span>
              <span>Complex</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Adjust how detailed and technical the content should be
          </p>
        </div>

        {/* Creativity Slider */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Creative Freedom
          </label>
          <div className="px-3">
            <input
              type="range"
              min="1"
              max="10"
              value={parameters?.creativity || 7}
              onChange={(e) => handleChange('creativity', parseInt(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Conservative</span>
              <span className="font-medium text-foreground">
                Level {parameters?.creativity || 7}
              </span>
              <span>Creative</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            How creative and unique should the AI be with content generation
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoParametersForm;