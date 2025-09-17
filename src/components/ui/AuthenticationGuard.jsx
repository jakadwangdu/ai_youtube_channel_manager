import React, { useState, useEffect, createContext, useContext } from 'react';
import { useLocation, Navigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthenticationGuard');
  }
  return context;
};

const AuthenticationGuard = ({ children, redirectPath = '/login' }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [authToken, setAuthToken] = useState(null);
  const location = useLocation();

  const publicRoutes = ['/login', '/register'];
  const isPublicRoute = publicRoutes?.includes(location?.pathname);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Check for stored authentication token
      const storedToken = localStorage.getItem('youtube_auth_token');
      const storedUser = localStorage.getItem('youtube_user_data');
      
      if (storedToken && storedUser) {
        // Validate token with YouTube API
        const isValidToken = await validateYouTubeToken(storedToken);
        
        if (isValidToken) {
          setAuthToken(storedToken);
          setUser(JSON.parse(storedUser));
          setIsAuthenticated(true);
        } else {
          // Token expired or invalid, clear storage
          clearAuthData();
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      clearAuthData();
    } finally {
      setIsLoading(false);
    }
  };

  const validateYouTubeToken = async (token) => {
    try {
      // Simulate YouTube API token validation
      const response = await fetch('https://www.googleapis.com/oauth2/v1/tokeninfo', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      return response?.ok;
    } catch (error) {
      console.error('Token validation failed:', error);
      return false;
    }
  };

  const login = async (credentials) => {
    try {
      setIsLoading(true);
      
      // Simulate YouTube OAuth flow
      const authResponse = await initiateYouTubeOAuth(credentials);
      
      if (authResponse?.success) {
        const { token, user: userData } = authResponse;
        
        // Store authentication data
        localStorage.setItem('youtube_auth_token', token);
        localStorage.setItem('youtube_user_data', JSON.stringify(userData));
        
        setAuthToken(token);
        setUser(userData);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        throw new Error(authResponse.error || 'Authentication failed');
      }
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: error?.message };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setIsLoading(true);
      
      // Simulate user registration with YouTube integration
      const registerResponse = await createUserAccount(userData);
      
      if (registerResponse?.success) {
        // Auto-login after successful registration
        return await login({
          email: userData?.email,
          password: userData?.password
        });
      } else {
        throw new Error(registerResponse.error || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration failed:', error);
      return { success: false, error: error?.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    clearAuthData();
    setIsAuthenticated(false);
    setUser(null);
    setAuthToken(null);
    
    // Redirect to login page
    window.location.href = '/login';
  };

  const clearAuthData = () => {
    localStorage.removeItem('youtube_auth_token');
    localStorage.removeItem('youtube_user_data');
  };

  const initiateYouTubeOAuth = async (credentials) => {
    // Simulate YouTube OAuth process
    return new Promise((resolve) => {
      setTimeout(() => {
        if (credentials.email && credentials.password) {
          resolve({
            success: true,
            token: 'mock_youtube_token_' + Date.now(),
            user: {
              id: 'user_' + Date.now(),
              email: credentials.email,
              name: credentials.email.split('@')[0],
              channelId: 'channel_' + Date.now(),
              channelName: 'My YouTube Channel',
              subscriberCount: 1250,
              videoCount: 45,
              viewCount: 125000
            }
          });
        } else {
          resolve({
            success: false,
            error: 'Invalid credentials'
          });
        }
      }, 1500);
    });
  };

  const createUserAccount = async (userData) => {
    // Simulate user account creation
    return new Promise((resolve) => {
      setTimeout(() => {
        if (userData.email && userData.password && userData.channelName) {
          resolve({
            success: true,
            user: {
              id: 'user_' + Date.now(),
              email: userData.email,
              name: userData.name || userData.email.split('@')[0],
              channelName: userData.channelName
            }
          });
        } else {
          resolve({
            success: false,
            error: 'Missing required fields'
          });
        }
      }, 2000);
    });
  };

  const refreshToken = async () => {
    try {
      if (!authToken) return false;
      
      // Simulate token refresh
      const refreshResponse = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (refreshResponse?.ok) {
        const { token: newToken } = await refreshResponse?.json();
        localStorage.setItem('youtube_auth_token', newToken);
        setAuthToken(newToken);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  };

  const authContextValue = {
    isAuthenticated,
    isLoading,
    user,
    authToken,
    login,
    register,
    logout,
    refreshToken
  };

  // Show loading spinner during initial auth check
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <div className="text-sm text-muted-foreground">
            Checking authentication...
          </div>
        </div>
      </div>
    );
  }

  // Redirect logic
  if (!isAuthenticated && !isPublicRoute) {
    return <Navigate to={redirectPath} replace />;
  }

  if (isAuthenticated && isPublicRoute) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthenticationGuard;