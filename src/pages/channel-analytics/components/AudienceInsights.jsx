import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const AudienceInsights = ({ audienceData }) => {
  const [activeTab, setActiveTab] = useState('demographics');

  const tabs = [
    { id: 'demographics', label: 'Demographics', icon: 'Users' },
    { id: 'geography', label: 'Geography', icon: 'Globe' },
    { id: 'devices', label: 'Devices', icon: 'Smartphone' },
    { id: 'behavior', label: 'Behavior', icon: 'Activity' }
  ];

  const colors = ['#2563EB', '#7C3AED', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-elevation-2 p-3">
          <p className="text-sm font-medium text-foreground mb-1">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry?.color }}
              ></div>
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-foreground">
                {typeof entry?.value === 'number' ? entry?.value?.toLocaleString() : entry?.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'demographics':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Age Distribution */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Age Distribution</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={audienceData?.ageGroups}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {audienceData?.ageGroups?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors?.[index % colors?.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Gender Distribution */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Gender Distribution</h4>
              <div className="space-y-3">
                {audienceData?.gender?.map((item, index) => (
                  <div key={item?.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: colors?.[index] }}
                      ></div>
                      <span className="text-sm font-medium text-foreground">{item?.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-500"
                          style={{ 
                            width: `${item?.percentage}%`,
                            backgroundColor: colors?.[index]
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-foreground w-12 text-right">
                        {item?.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'geography':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Countries Chart */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground">Top Countries</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={audienceData?.topCountries} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis 
                      type="number"
                      stroke="#6B7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      type="category"
                      dataKey="country"
                      stroke="#6B7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      width={80}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      dataKey="views" 
                      fill={colors?.[0]}
                      radius={[0, 4, 4, 0]}
                      name="Views"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Geographic Stats */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground">Geographic Insights</h4>
                <div className="space-y-4">
                  {audienceData?.topCountries?.slice(0, 5)?.map((country, index) => (
                    <div key={country?.country} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">#{index + 1}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">{country?.country}</div>
                          <div className="text-xs text-muted-foreground">{country?.percentage}% of total views</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-foreground">
                          {country?.views?.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">views</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'devices':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Device Types */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Device Types</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={audienceData?.deviceTypes}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {audienceData?.deviceTypes?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors?.[index % colors?.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Operating Systems */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">Operating Systems</h4>
              <div className="space-y-3">
                {audienceData?.operatingSystems?.map((os, index) => (
                  <div key={os?.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon 
                        name={os?.name?.includes('Windows') ? 'Monitor' : os?.name?.includes('iOS') ? 'Smartphone' : 'Tablet'} 
                        size={16} 
                        color="currentColor"
                        className="text-muted-foreground"
                      />
                      <span className="text-sm font-medium text-foreground">{os?.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-500"
                          style={{ 
                            width: `${os?.percentage}%`,
                            backgroundColor: colors?.[index % colors?.length]
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-foreground w-12 text-right">
                        {os?.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'behavior':
        return (
          <div className="space-y-6">
            {/* Viewing Patterns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground">Peak Viewing Hours</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={audienceData?.viewingHours}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis 
                      dataKey="hour"
                      stroke="#6B7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#6B7280"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      dataKey="views" 
                      fill={colors?.[0]}
                      radius={[4, 4, 0, 0]}
                      name="Views"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground">Engagement Patterns</h4>
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">Average Session Duration</span>
                      <span className="text-sm font-bold text-primary">8:42</span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                  </div>

                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">Return Viewer Rate</span>
                      <span className="text-sm font-bold text-success">64%</span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <div className="bg-success h-2 rounded-full" style={{ width: '64%' }}></div>
                    </div>
                  </div>

                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">Subscription Rate</span>
                      <span className="text-sm font-bold text-warning">12%</span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <div className="bg-warning h-2 rounded-full" style={{ width: '12%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Audience Insights</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Understand your audience demographics and behavior patterns
          </p>
        </div>
      </div>
      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 bg-muted rounded-lg p-1">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
              ${activeTab === tab?.id
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
              }
            `}
          >
            <Icon name={tab?.icon} size={16} color="currentColor" />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="min-h-[400px]">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default AudienceInsights;