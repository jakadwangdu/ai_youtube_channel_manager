import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import SocialAuth from './components/SocialAuth';
import SecurityFeatures from './components/SecurityFeatures';

const Login = () => {
  useEffect(() => {
    // Set page focus for accessibility
    document.title = 'Sign In - AI YouTube Manager';
  }, []);

  return (
    <>
      <Helmet>
        <title>Sign In - AI YouTube Manager</title>
        <meta name="description" content="Sign in to your AI YouTube Manager account to automate content creation and grow your channel with AI-powered tools." />
        <meta name="keywords" content="YouTube automation, AI content creation, video generation, channel management, login" />
        <meta property="og:title" content="Sign In - AI YouTube Manager" />
        <meta property="og:description" content="Access your YouTube automation dashboard and manage your content creation workflow." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/login" />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.1),transparent_50%)]"></div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {/* Header Section */}
          <div className="flex-shrink-0 pt-8 pb-6 px-4">
            <LoginHeader />
          </div>

          {/* Form Section */}
          <div className="flex-1 flex items-center justify-center px-4 py-6">
            <div className="w-full max-w-md space-y-8">
              {/* Login Form */}
              <div className="bg-card border border-border rounded-xl shadow-elevation-2 p-6">
                <LoginForm />
              </div>

              {/* Social Authentication */}
              <div className="bg-card border border-border rounded-xl shadow-elevation-1 p-6">
                <SocialAuth />
              </div>
            </div>
          </div>

          {/* Security Features Section */}
          <div className="flex-shrink-0 pb-8 px-4">
            <SecurityFeatures />
          </div>

          {/* Footer */}
          <footer className="flex-shrink-0 border-t border-border bg-card/50 backdrop-blur-context">
            <div className="max-w-4xl mx-auto px-4 py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>&copy; {new Date()?.getFullYear()} AI YouTube Manager</span>
                  <span>•</span>
                  <a href="/privacy" className="hover:text-foreground transition-colors duration-200">
                    Privacy Policy
                  </a>
                  <span>•</span>
                  <a href="/terms" className="hover:text-foreground transition-colors duration-200">
                    Terms of Service
                  </a>
                </div>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>Need help?</span>
                  <a 
                    href="/support" 
                    className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                  >
                    Contact Support
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>

        {/* Mobile Optimization */}
        <style jsx>{`
          @media (max-width: 640px) {
            .min-h-screen {
              min-height: 100vh;
              min-height: 100dvh;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default Login;