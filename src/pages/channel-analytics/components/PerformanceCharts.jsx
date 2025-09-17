import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceCharts = ({ chartData, onChartTypeChange }) => {
  const [activeChart, setActiveChart] = useState('views');

  const chartTypes = [
    { id: 'views', label: 'Views Trend', icon: 'Eye', type: 'line' },
    { id: 'engagement', label: 'Engagement', icon: 'Heart', type: 'area' },
    { id: 'revenue', label: 'Revenue', icon: 'DollarSign', type: 'bar' },
    { id: 'demographics', label: 'Demographics', icon: 'Users', type: 'pie' }
  ];

  const colors = {
    primary: '#2563EB',
    secondary: '#7C3AED',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    accent: '#F59E0B'
  };

  const pieColors = [colors?.primary, colors?.secondary, colors?.success, colors?.warning, colors?.error, colors?.accent];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-elevation-2 p-3">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry?.color }}
              ></div>
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-foreground">{entry?.value?.toLocaleString()}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    const currentChart = chartTypes?.find(chart => chart?.id === activeChart);
    
    switch (currentChart?.type) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData?.viewsTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="date" 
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
                tickFormatter={(value) => `${(value / 1000)?.toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="views" 
                stroke={colors?.primary}
                strokeWidth={3}
                dot={{ fill: colors?.primary, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: colors?.primary, strokeWidth: 2 }}
                name="Views"
              />
              <Line 
                type="monotone" 
                dataKey="impressions" 
                stroke={colors?.secondary}
                strokeWidth={2}
                dot={{ fill: colors?.secondary, strokeWidth: 2, r: 3 }}
                name="Impressions"
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={chartData?.engagementTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="date" 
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
              <Legend />
              <Area
                type="monotone"
                dataKey="likes"
                stackId="1"
                stroke={colors?.success}
                fill={colors?.success}
                fillOpacity={0.6}
                name="Likes"
              />
              <Area
                type="monotone"
                dataKey="comments"
                stackId="1"
                stroke={colors?.warning}
                fill={colors?.warning}
                fillOpacity={0.6}
                name="Comments"
              />
              <Area
                type="monotone"
                dataKey="shares"
                stackId="1"
                stroke={colors?.primary}
                fill={colors?.primary}
                fillOpacity={0.6}
                name="Shares"
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData?.revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="month" 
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
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="adRevenue" 
                fill={colors?.primary}
                radius={[4, 4, 0, 0]}
                name="Ad Revenue"
              />
              <Bar 
                dataKey="membershipRevenue" 
                fill={colors?.secondary}
                radius={[4, 4, 0, 0]}
                name="Membership Revenue"
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={chartData?.demographics}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData?.demographics?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors?.[index % pieColors?.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Chart Type Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Performance Analytics</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Detailed insights into your channel's performance
          </p>
        </div>
        <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
          {chartTypes?.map((chart) => (
            <button
              key={chart?.id}
              onClick={() => setActiveChart(chart?.id)}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
                ${activeChart === chart?.id
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
                }
              `}
            >
              <Icon name={chart?.icon} size={16} color="currentColor" />
              <span className="hidden sm:inline">{chart?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Chart Container */}
      <div className="w-full">
        {renderChart()}
      </div>
      {/* Chart Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">2.4M</div>
          <div className="text-sm text-muted-foreground">Total Views</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">68%</div>
          <div className="text-sm text-muted-foreground">Avg. Retention</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">4.2%</div>
          <div className="text-sm text-muted-foreground">CTR</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">$1,247</div>
          <div className="text-sm text-muted-foreground">This Month</div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;