import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TrendFilters = ({ 
  filters, 
  onFiltersChange, 
  onClearFilters,
  isLoading = false 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'technology', label: 'Technology' },
    { value: 'gaming', label: 'Gaming' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'education', label: 'Education' },
    { value: 'lifestyle', label: 'Lifestyle' },
    { value: 'business', label: 'Business' },
    { value: 'health', label: 'Health & Fitness' },
    { value: 'travel', label: 'Travel' },
    { value: 'food', label: 'Food & Cooking' },
    { value: 'music', label: 'Music' },
    { value: 'sports', label: 'Sports' },
    { value: 'news', label: 'News & Politics' }
  ];

  const timeframeOptions = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 3 Months' },
    { value: '1y', label: 'Last Year' }
  ];

  const regionOptions = [
    { value: 'global', label: 'Global' },
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
    { value: 'de', label: 'Germany' },
    { value: 'fr', label: 'France' },
    { value: 'jp', label: 'Japan' },
    { value: 'kr', label: 'South Korea' },
    { value: 'in', label: 'India' },
    { value: 'br', label: 'Brazil' }
  ];

  const competitionOptions = [
    { value: 'all', label: 'All Levels' },
    { value: 'low', label: 'Low Competition' },
    { value: 'medium', label: 'Medium Competition' },
    { value: 'high', label: 'High Competition' }
  ];

  const audienceOptions = [
    { value: 'all', label: 'All Audiences' },
    { value: '13-17', label: '13-17 years' },
    { value: '18-24', label: '18-24 years' },
    { value: '25-34', label: '25-34 years' },
    { value: '35-44', label: '35-44 years' },
    { value: '45-54', label: '45-54 years' },
    { value: '55+', label: '55+ years' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleClearAll = () => {
    onClearFilters();
    setIsExpanded(false);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.searchQuery) count++;
    if (filters?.category !== 'all') count++;
    if (filters?.timeframe !== '7d') count++;
    if (filters?.region !== 'global') count++;
    if (filters?.competition !== 'all') count++;
    if (filters?.audience !== 'all') count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon 
            name="Filter" 
            size={20} 
            color="currentColor"
            className="text-primary"
          />
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Trend Filters
            </h3>
            {activeFiltersCount > 0 && (
              <p className="text-sm text-muted-foreground">
                {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} active
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              iconName="X"
              iconPosition="left"
              iconSize={14}
            >
              Clear All
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconSize={16}
          />
        </div>
      </div>
      {/* Search Bar - Always Visible */}
      <div className="p-4 border-b border-border">
        <Input
          type="search"
          placeholder="Search trending topics..."
          value={filters?.searchQuery}
          onChange={(e) => handleFilterChange('searchQuery', e?.target?.value)}
          className="w-full"
        />
      </div>
      {/* Quick Filters - Always Visible */}
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Category"
            options={categoryOptions}
            value={filters?.category}
            onChange={(value) => handleFilterChange('category', value)}
            className="w-full"
          />
          <Select
            label="Timeframe"
            options={timeframeOptions}
            value={filters?.timeframe}
            onChange={(value) => handleFilterChange('timeframe', value)}
            className="w-full"
          />
          <Select
            label="Region"
            options={regionOptions}
            value={filters?.region}
            onChange={(value) => handleFilterChange('region', value)}
            className="w-full"
          />
        </div>
      </div>
      {/* Advanced Filters - Expandable */}
      {isExpanded && (
        <div className="border-t border-border bg-muted/20">
          <div className="p-4 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Icon 
                name="Settings" 
                size={16} 
                color="currentColor"
                className="text-muted-foreground"
              />
              <span className="text-sm font-medium text-foreground">
                Advanced Filters
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Competition Level"
                description="Filter by content competition"
                options={competitionOptions}
                value={filters?.competition}
                onChange={(value) => handleFilterChange('competition', value)}
                className="w-full"
              />
              <Select
                label="Target Audience"
                description="Filter by age demographics"
                options={audienceOptions}
                value={filters?.audience}
                onChange={(value) => handleFilterChange('audience', value)}
                className="w-full"
              />
            </div>

            {/* Opportunity Score Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Minimum Opportunity Score
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={filters?.minOpportunityScore || 0}
                  onChange={(e) => handleFilterChange('minOpportunityScore', parseInt(e?.target?.value))}
                  className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-medium text-foreground min-w-[3rem]">
                  {filters?.minOpportunityScore || 0}%
                </span>
              </div>
            </div>

            {/* Search Volume Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Minimum Search Volume
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="0"
                  max="1000000"
                  step="10000"
                  value={filters?.minSearchVolume || 0}
                  onChange={(e) => handleFilterChange('minSearchVolume', parseInt(e?.target?.value))}
                  className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-medium text-foreground min-w-[4rem]">
                  {((filters?.minSearchVolume || 0) / 1000)?.toFixed(0)}K
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Loading State */}
      {isLoading && (
        <div className="border-t border-border p-4">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-muted-foreground">
              Updating trends...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendFilters;