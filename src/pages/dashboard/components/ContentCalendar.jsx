import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContentCalendar = ({ scheduledVideos = [], onReschedule, className = "" }) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());

  const getWeekDates = (date) => {
    const week = [];
    const startDate = new Date(date);
    const day = startDate?.getDay();
    const diff = startDate?.getDate() - day;
    startDate?.setDate(diff);

    for (let i = 0; i < 7; i++) {
      const weekDate = new Date(startDate);
      weekDate?.setDate(startDate?.getDate() + i);
      week?.push(weekDate);
    }
    return week;
  };

  const weekDates = getWeekDates(currentWeek);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getVideosForDate = (date) => {
    return scheduledVideos?.filter(video => {
      const videoDate = new Date(video.scheduledDate);
      return videoDate?.toDateString() === date?.toDateString();
    });
  };

  const navigateWeek = (direction) => {
    const newDate = new Date(currentWeek);
    newDate?.setDate(newDate?.getDate() + (direction * 7));
    setCurrentWeek(newDate);
  };

  const formatDate = (date) => {
    return date?.getDate();
  };

  const isToday = (date) => {
    const today = new Date();
    return date?.toDateString() === today?.toDateString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'processing':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'ready':
        return 'bg-success/10 text-success border-success/20';
      case 'failed':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Content Calendar</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigateWeek(-1)}
            iconName="ChevronLeft"
            iconSize={16}
          />
          <span className="text-sm font-medium text-foreground px-3">
            {currentWeek?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigateWeek(1)}
            iconName="ChevronRight"
            iconSize={16}
          />
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {dayNames?.map((day, index) => (
            <div key={day} className="text-center">
              <div className="text-xs font-medium text-muted-foreground mb-2">{day}</div>
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mx-auto
                ${isToday(weekDates?.[index]) 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-foreground'
                }
              `}>
                {formatDate(weekDates?.[index])}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weekDates?.map((date, index) => {
            const dayVideos = getVideosForDate(date);
            return (
              <div key={index} className="min-h-24 space-y-1">
                {dayVideos?.map((video) => (
                  <div
                    key={video?.id}
                    className={`
                      p-2 rounded text-xs border cursor-pointer
                      hover:shadow-elevation-1 transition-all duration-200
                      ${getStatusColor(video?.status)}
                    `}
                    onClick={() => onReschedule && onReschedule(video)}
                    title={video?.title}
                  >
                    <div className="font-medium truncate mb-1">{video?.title}</div>
                    <div className="flex items-center justify-between">
                      <span className="opacity-75">
                        {new Date(video.scheduledDate)?.toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      <Icon 
                        name={video?.status === 'processing' ? 'Clock' : 'Video'} 
                        size={10} 
                      />
                    </div>
                  </div>
                ))}
                {dayVideos?.length === 0 && (
                  <div className="h-12 border-2 border-dashed border-muted rounded flex items-center justify-center opacity-50">
                    <Icon name="Plus" size={12} color="var(--color-muted-foreground)" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Scheduled</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-warning rounded-full"></div>
                <span className="text-muted-foreground">Processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-muted-foreground">Ready</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              iconSize={14}
            >
              Schedule New
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCalendar;