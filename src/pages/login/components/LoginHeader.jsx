import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoginHeader = () => {
  const navigate = useNavigate();

  const handleCreateAccount = () => {
    navigate('/register');
  };

  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="space-y-6">
        {/* Logo and Brand */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-elevation-2 border-rose-600">
            <Icon name="Youtube" size={32} color="white" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
              AI YouTube Manager
            </h1>
            <p className="text-sm text-muted-foreground max-w-sm">
              Automate your YouTube content creation and grow your channel with AI-powered tools
            </p>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">
            Welcome Back
          </h2>
          <p className="text-sm text-muted-foreground">
            Sign in to your account to continue managing your YouTube automation
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 py-4">
          <div className="text-center">
            <div className="text-lg font-bold text-primary">50K+</div>
            <div className="text-xs text-muted-foreground">Videos Created</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-secondary">10K+</div>
            <div className="text-xs text-muted-foreground">Active Creators</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-accent">99.9%</div>
            <div className="text-xs text-muted-foreground">Uptime</div>
          </div>
        </div>

        {/* New User CTA */}
        <div className="p-4 bg-muted/30 border border-border rounded-lg">
          <div className="flex items-center justify-between">
            <div className="text-left">
              <p className="text-sm font-medium text-foreground">
                New to AI YouTube Manager?
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Create your account and start automating
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCreateAccount}
              iconName="UserPlus"
              iconPosition="left"
              iconSize={14}>

              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </div>);

};

export default LoginHeader;