import React from 'react';
import Icon from '../../../components/AppIcon';

const VideoTypeSelector = ({ selectedType, onTypeChange, className = "" }) => {
  const videoTypes = [
    {
      id: 'tutorial',
      name: 'Tutorial',
      description: 'Step-by-step educational content',
      icon: 'BookOpen',
      color: 'bg-blue-50 border-blue-200 text-blue-700',
      iconColor: 'text-blue-600'
    },
    {
      id: 'review',
      name: 'Review',
      description: 'Product or service reviews',
      icon: 'Star',
      color: 'bg-amber-50 border-amber-200 text-amber-700',
      iconColor: 'text-amber-600'
    },
    {
      id: 'entertainment',
      name: 'Entertainment',
      description: 'Fun and engaging content',
      icon: 'Smile',
      color: 'bg-purple-50 border-purple-200 text-purple-700',
      iconColor: 'text-purple-600'
    },
    {
      id: 'news',
      name: 'News & Updates',
      description: 'Current events and announcements',
      icon: 'Newspaper',
      color: 'bg-green-50 border-green-200 text-green-700',
      iconColor: 'text-green-600'
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle',
      description: 'Daily life and personal content',
      icon: 'Heart',
      color: 'bg-pink-50 border-pink-200 text-pink-700',
      iconColor: 'text-pink-600'
    },
    {
      id: 'gaming',
      name: 'Gaming',
      description: 'Gaming content and walkthroughs',
      icon: 'Gamepad2',
      color: 'bg-indigo-50 border-indigo-200 text-indigo-700',
      iconColor: 'text-indigo-600'
    }
  ];

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Video Type
        </h3>
        <p className="text-sm text-muted-foreground">
          Choose the type of content you want to create
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {videoTypes?.map((type) => (
          <button
            key={type?.id}
            onClick={() => onTypeChange(type?.id)}
            className={`
              relative p-4 rounded-lg border-2 transition-all duration-200 text-left
              hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
              ${selectedType === type?.id 
                ? `${type?.color} border-current shadow-sm` 
                : 'bg-card border-border hover:border-muted-foreground'
              }
            `}
          >
            <div className="flex items-start space-x-3">
              <div className={`
                p-2 rounded-lg 
                ${selectedType === type?.id 
                  ? 'bg-white/50' :'bg-muted'
                }
              `}>
                <Icon 
                  name={type?.icon} 
                  size={20} 
                  color="currentColor"
                  className={selectedType === type?.id ? type?.iconColor : 'text-muted-foreground'}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={`
                  font-medium text-sm
                  ${selectedType === type?.id ? 'text-current' : 'text-foreground'}
                `}>
                  {type?.name}
                </h4>
                <p className={`
                  text-xs mt-1 leading-relaxed
                  ${selectedType === type?.id ? 'text-current opacity-80' : 'text-muted-foreground'}
                `}>
                  {type?.description}
                </p>
              </div>
            </div>
            
            {selectedType === type?.id && (
              <div className="absolute top-2 right-2">
                <Icon 
                  name="CheckCircle" 
                  size={16} 
                  color="currentColor"
                  className={type?.iconColor}
                />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default VideoTypeSelector;