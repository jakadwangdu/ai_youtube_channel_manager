import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RegistrationForm from './components/RegistrationForm';
import YouTubeAuthSection from './components/YouTubeAuthSection';
import TrustSignals from './components/TrustSignals';
import RegistrationSteps from './components/RegistrationSteps';

const Register = () => {
  const navigate = useNavigate();
  const { register, isLoading } = useAuth();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [registrationData, setRegistrationData] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is already authenticated
    const token = localStorage.getItem('youtube_auth_token');
    if (token) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleRegistrationSubmit = async (formData) => {
    setIsRegistering(true);
    setError('');

    try {
      const result = await register(formData);
      
      if (result?.success) {
        setRegistrationData(formData);
        setCurrentStep(2);
        setVerificationSent(true);
        
        // Simulate email verification process
        setTimeout(() => {
          setCurrentStep(3);
        }, 3000);
      } else {
        setError(result?.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Registration error:', err);
    } finally {
      setIsRegistering(false);
    }
  };

  const handleYouTubeAuth = async () => {
    setIsAuthenticating(true);
    setError('');

    try {
      // Simulate YouTube OAuth flow
      const authWindow = window.open(
        'https://accounts.google.com/oauth/authorize?client_id=mock&redirect_uri=mock&scope=youtube',
        'youtube-auth',
        'width=500,height=600,scrollbars=yes,resizable=yes'
      );

      // Simulate successful authorization
      setTimeout(() => {
        authWindow?.close();
        setCurrentStep(4);
        
        // Redirect to dashboard after successful setup
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      }, 3000);
    } catch (err) {
      setError('YouTube authorization failed. Please try again.');
      console.error('YouTube auth error:', err);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const resendVerificationEmail = () => {
    setVerificationSent(false);
    setTimeout(() => {
      setVerificationSent(true);
    }, 1000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <RegistrationForm 
              onSubmit={handleRegistrationSubmit}
              isLoading={isRegistering}
            />
          </div>
        );
      
      case 2:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Mail" size={32} className="text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Check Your Email
              </h3>
              <p className="text-muted-foreground mb-4">
                We've sent a verification link to{' '}
                <span className="font-medium text-foreground">
                  {registrationData?.email}
                </span>
              </p>
              {verificationSent && (
                <div className="bg-success/10 border border-success/20 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-center space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <span className="text-sm text-success">
                      Verification email sent successfully!
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Didn't receive the email? Check your spam folder or
              </p>
              <Button
                variant="outline"
                onClick={resendVerificationEmail}
                iconName="RefreshCw"
                iconPosition="left"
              >
                Resend Verification Email
              </Button>
            </div>
          </div>
        );
      
      case 3:
        return <YouTubeAuthSection onYouTubeAuth={handleYouTubeAuth} isAuthenticating={isAuthenticating} />;
      
      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Welcome to AI YouTube Manager!
              </h3>
              <p className="text-muted-foreground">
                Your account has been created successfully. Redirecting to your dashboard...
              </p>
            </div>
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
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
            </Link>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Already have an account?
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/login')}
                iconName="LogIn"
                iconPosition="left"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Registration Steps */}
          <div className="lg:col-span-1 space-y-6">
            <RegistrationSteps currentStep={currentStep} />
            
            {/* Trust Signals - Hidden on mobile during active steps */}
            <div className={`${currentStep > 1 && currentStep < 4 ? 'hidden lg:block' : ''}`}>
              <TrustSignals />
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg shadow-elevation-1">
              {/* Header */}
              <div className="border-b border-border p-6">
                <div className="text-center">
                  <h1 className="text-2xl font-bold text-foreground mb-2">
                    {currentStep === 1 && 'Create Your Account'}
                    {currentStep === 2 && 'Verify Your Email'}
                    {currentStep === 3 && 'Connect YouTube Channel'}
                    {currentStep === 4 && 'Setup Complete'}
                  </h1>
                  <p className="text-muted-foreground">
                    {currentStep === 1 && 'Join thousands of creators automating their YouTube success'}
                    {currentStep === 2 && 'Please check your email to verify your account'}
                    {currentStep === 3 && 'Authorize access to enable automated content management'}
                    {currentStep === 4 && 'Your AI-powered YouTube automation is ready to use'}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Error Message */}
                {error && (
                  <div className="bg-error/10 border border-error/20 rounded-lg p-4 mb-6">
                    <div className="flex items-start space-x-3">
                      <Icon name="AlertCircle" size={20} className="text-error flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-semibold text-error mb-1">
                          Registration Error
                        </h4>
                        <p className="text-sm text-error/80">
                          {error}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {renderStepContent()}
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <Link to="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link to="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/support" className="hover:text-foreground transition-colors">
                Support
              </Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">
                Contact Us
              </Link>
            </div>
            <div className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} AI YouTube Channel Manager. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Register;