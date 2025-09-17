import React, { useState } from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AdvancedOptionsPanel = ({ 
  options, 
  onOptionsChange, 
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const voiceOptions = [
    { value: 'male-professional', label: 'Male Professional', description: 'Clear, authoritative voice' },
    { value: 'female-professional', label: 'Female Professional', description: 'Warm, engaging voice' },
    { value: 'male-casual', label: 'Male Casual', description: 'Friendly, conversational' },
    { value: 'female-casual', label: 'Female Casual', description: 'Approachable, natural' },
    { value: 'ai-generated', label: 'AI Generated', description: 'Synthetic but natural sounding' }
  ];

  const musicOptions = [
    { value: 'none', label: 'No Background Music' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'upbeat', label: 'Upbeat' },
    { value: 'ambient', label: 'Ambient' },
    { value: 'cinematic', label: 'Cinematic' },
    { value: 'acoustic', label: 'Acoustic' }
  ];

  const brandingOptions = [
    { value: 'minimal', label: 'Minimal Branding' },
    { value: 'standard', label: 'Standard Branding' },
    { value: 'heavy', label: 'Heavy Branding' },
    { value: 'custom', label: 'Custom Branding' }
  ];

  const handleChange = (field, value) => {
    onOptionsChange({
      ...options,
      [field]: value
    });
  };

  const handleFileUpload = (field, file) => {
    // Handle file upload logic here
    console.log(`Uploading ${field}:`, file);
    handleChange(field, file);
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-muted transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Settings" size={20} color="currentColor" className="text-primary" />
          <div className="text-left">
            <h3 className="text-lg font-semibold text-foreground">
              Advanced Options
            </h3>
            <p className="text-sm text-muted-foreground">
              Customize branding, audio, and visual elements
            </p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="currentColor"
          className="text-muted-foreground"
        />
      </button>
      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-border p-4 space-y-6">
          {/* Voice & Audio Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="Mic" size={16} color="currentColor" className="text-accent" />
              <h4 className="font-medium text-foreground">Voice & Audio</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Voice Style"
                description="Choose the narrator voice"
                options={voiceOptions}
                value={options?.voiceStyle}
                onChange={(value) => handleChange('voiceStyle', value)}
                placeholder="Select voice..."
              />

              <Select
                label="Background Music"
                description="Add background music"
                options={musicOptions}
                value={options?.backgroundMusic}
                onChange={(value) => handleChange('backgroundMusic', value)}
                placeholder="Select music..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Voice Speed
                </label>
                <div className="px-3">
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={options?.voiceSpeed || 1}
                    onChange={(e) => handleChange('voiceSpeed', parseFloat(e?.target?.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Slow</span>
                    <span className="font-medium text-foreground">
                      {options?.voiceSpeed || 1}x
                    </span>
                    <span>Fast</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Music Volume
                </label>
                <div className="px-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={options?.musicVolume || 30}
                    onChange={(e) => handleChange('musicVolume', parseInt(e?.target?.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Quiet</span>
                    <span className="font-medium text-foreground">
                      {options?.musicVolume || 30}%
                    </span>
                    <span>Loud</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Branding Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="Palette" size={16} color="currentColor" className="text-secondary" />
              <h4 className="font-medium text-foreground">Branding & Visual</h4>
            </div>

            <Select
              label="Branding Level"
              description="How much branding to include"
              options={brandingOptions}
              value={options?.brandingLevel}
              onChange={(value) => handleChange('brandingLevel', value)}
              placeholder="Select branding level..."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Brand Color (Hex)"
                type="text"
                placeholder="#3B82F6"
                value={options?.brandColor}
                onChange={(e) => handleChange('brandColor', e?.target?.value)}
                description="Primary color for graphics"
              />

              <Input
                label="Channel Name"
                type="text"
                placeholder="Your Channel Name"
                value={options?.channelName}
                onChange={(e) => handleChange('channelName', e?.target?.value)}
                description="Display name in video"
              />
            </div>

            {/* File Upload Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Logo Upload
                </label>
                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary transition-colors duration-200">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload('logo', e?.target?.files?.[0])}
                    className="hidden"
                    id="logo-upload"
                  />
                  <label htmlFor="logo-upload" className="cursor-pointer">
                    <Icon name="Upload" size={24} color="currentColor" className="text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload logo
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PNG, JPG up to 2MB
                    </p>
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Intro/Outro Clip
                </label>
                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary transition-colors duration-200">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleFileUpload('introClip', e?.target?.files?.[0])}
                    className="hidden"
                    id="intro-upload"
                  />
                  <label htmlFor="intro-upload" className="cursor-pointer">
                    <Icon name="Video" size={24} color="currentColor" className="text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload video
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      MP4, MOV up to 50MB
                    </p>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="Sliders" size={16} color="currentColor" className="text-success" />
              <h4 className="font-medium text-foreground">Additional Options</h4>
            </div>

            <div className="space-y-3">
              <Checkbox
                label="Include captions/subtitles"
                description="Auto-generate closed captions"
                checked={options?.includeCaptions || false}
                onChange={(e) => handleChange('includeCaptions', e?.target?.checked)}
              />

              <Checkbox
                label="Add call-to-action overlay"
                description="Subscribe button and social links"
                checked={options?.includeCallToAction || false}
                onChange={(e) => handleChange('includeCallToAction', e?.target?.checked)}
              />

              <Checkbox
                label="Generate multiple versions"
                description="Create A/B testing variants"
                checked={options?.generateVariants || false}
                onChange={(e) => handleChange('generateVariants', e?.target?.checked)}
              />

              <Checkbox
                label="Auto-optimize for YouTube Shorts"
                description="Create vertical format version"
                checked={options?.optimizeForShorts || false}
                onChange={(e) => handleChange('optimizeForShorts', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Save Preset */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Save as Preset</h4>
                <p className="text-sm text-muted-foreground">
                  Save these settings for future use
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                iconName="Save"
                iconPosition="left"
                iconSize={14}
              >
                Save Preset
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedOptionsPanel;