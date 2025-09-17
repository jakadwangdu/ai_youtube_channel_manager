import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ user, onLogout, processingCount = 0, isCollapsed = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'LayoutDashboard',
    tooltip: 'Performance overview and quick actions'
  },
  {
    label: 'Create',
    path: '/video-generation',
    icon: 'Video',
    tooltip: 'AI-powered video generation'
  },
  {
    label: 'Research',
    path: '/trend-research',
    icon: 'TrendingUp',
    tooltip: 'Trend analysis and insights'
  },
  {
    label: 'Analytics',
    path: '/channel-analytics',
    icon: 'BarChart3',
    tooltip: 'Channel performance analysis'
  }];


  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-card border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-rose-700">
              <Icon name="Youtube" size={20} color="white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-foreground leading-tight">
                AI YouTube
              </span>
              <span className="text-xs text-muted-foreground leading-tight">
                Channel Manager
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) =>
          <button
            key={item?.path}
            onClick={() => handleNavigation(item?.path)}
            className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-200 ease-out hover:bg-muted
                ${isActiveRoute(item?.path) ?
            'bg-primary text-primary-foreground hover:bg-primary/90' :
            'text-muted-foreground hover:text-foreground'}
              `
            }
            title={item?.tooltip}>

              <Icon
              name={item?.icon}
              size={16}
              color={isActiveRoute(item?.path) ? 'currentColor' : 'currentColor'} />

              <span>{item?.label}</span>
            </button>
          )}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Processing Status Indicator */}
          {processingCount > 0 &&
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse-subtle"></div>
              <span>{processingCount} processing</span>
            </div>
          }

          {/* User Menu - Desktop */}
          <div className="hidden md:flex items-center space-x-3">
            {user &&
            <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">
                    {user?.name || user?.email}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Content Creator
                  </div>
                </div>
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                iconName="LogOut"
                iconSize={14}>

                  Logout
                </Button>
              </div>
            }
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-200"
            aria-label="Toggle mobile menu">

            <Icon
              name={isMobileMenuOpen ? "X" : "Menu"}
              size={20}
              color="currentColor" />

          </button>
        </div>
      </div>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen &&
      <div className="fixed inset-0 z-200 md:hidden">
          <div
          className="absolute inset-0 bg-black/50 backdrop-blur-context"
          onClick={toggleMobileMenu}>
        </div>
          <div className="absolute top-16 right-0 w-80 max-w-[calc(100vw-2rem)] bg-card border border-border rounded-lg shadow-elevation-3 mx-4 animate-slide-in">
            <div className="p-4">
              {/* Processing Status - Mobile */}
              {processingCount > 0 &&
            <div className="flex items-center space-x-2 px-3 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium mb-4">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse-subtle"></div>
                  <span>{processingCount} videos processing</span>
                </div>
            }

              {/* User Info - Mobile */}
              {user &&
            <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg mb-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="User" size={18} color="white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">
                      {user?.name || user?.email}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Content Creator
                    </div>
                  </div>
                </div>
            }

              {/* Navigation Items - Mobile */}
              <nav className="space-y-1 mb-4">
                {navigationItems?.map((item) =>
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                      w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium
                      transition-all duration-200 ease-out
                      ${isActiveRoute(item?.path) ?
                'bg-primary text-primary-foreground' :
                'text-muted-foreground hover:text-foreground hover:bg-muted'}
                    `
                }>

                    <Icon
                  name={item?.icon}
                  size={18}
                  color="currentColor" />

                    <div className="flex-1 text-left">
                      <div>{item?.label}</div>
                      <div className="text-xs opacity-75 mt-0.5">
                        {item?.tooltip}
                      </div>
                    </div>
                  </button>
              )}
              </nav>

              {/* Logout Button - Mobile */}
              <div className="pt-4 border-t border-border">
                <Button
                variant="outline"
                fullWidth
                onClick={handleLogout}
                iconName="LogOut"
                iconPosition="left"
                iconSize={16}>

                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      }
    </header>);

};

export default Header;