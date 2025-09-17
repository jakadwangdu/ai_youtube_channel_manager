import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import AuthenticationGuard from "components/ui/AuthenticationGuard";
import NotFound from "pages/NotFound";
import Login from './pages/login';
import VideoGeneration from './pages/video-generation';
import Dashboard from './pages/dashboard';
import ChannelAnalytics from './pages/channel-analytics';
import TrendResearch from './pages/trend-research';
import Register from './pages/register';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <AuthenticationGuard>
          <RouterRoutes>
            {/* Define your route here */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/video-generation" element={<VideoGeneration />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/channel-analytics" element={<ChannelAnalytics />} />
            <Route path="/trend-research" element={<TrendResearch />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </AuthenticationGuard>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;