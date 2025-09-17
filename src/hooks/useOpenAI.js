import { useState, useCallback } from 'react';
import * as contentGenerator from '../services/openai/contentGenerator';
import * as aiChatService from '../services/openai/aiChatService';
import { testConnection } from '../services/openai/client';

/**
 * Custom hook for OpenAI integration in YouTube automation platform
 * Provides state management and error handling for AI operations
 */
export const useOpenAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('unknown');

  /**
   * Test OpenAI API connection
   */
  const checkConnection = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const isConnected = await testConnection();
      setConnectionStatus(isConnected ? 'connected' : 'failed');
      
      return isConnected;
    } catch (err) {
      console.error('Connection test failed:', err);
      setError('Failed to connect to OpenAI API');
      setConnectionStatus('failed');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Generate complete video content package
   */
  const generateVideoContent = useCallback(async (params) => {
    try {
      setIsLoading(true);
      setError(null);

      const {
        topic,
        videoType,
        duration,
        tone,
        audience,
        keywords,
        callToAction
      } = params;

      // Generate all content in parallel for better performance
      const [script, title, description, tags, thumbnailIdeas, contentOutline] = await Promise.all([
        contentGenerator?.generateVideoScript({
          topic,
          videoType,
          duration,
          tone,
          audience,
          keywords,
          callToAction
        }),
        contentGenerator?.generateVideoTitle({
          topic,
          videoType,
          tone,
          audience,
          keywords
        }),
        contentGenerator?.generateVideoDescription({
          topic,
          videoType,
          tone,
          audience,
          keywords,
          duration
        }),
        contentGenerator?.generateVideoTags({
          topic,
          videoType,
          audience,
          keywords
        }),
        contentGenerator?.generateThumbnailIdeas({
          topic,
          videoType,
          tone
        }),
        contentGenerator?.generateContentOutline({
          topic,
          videoType,
          duration,
          audience
        })
      ]);

      return {
        script,
        title,
        description,
        tags,
        thumbnailIdeas,
        contentOutline,
        generatedAt: new Date()?.toISOString()
      };
    } catch (err) {
      console.error('Error generating video content:', err);
      setError(err?.message || 'Failed to generate video content');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Generate trending topics for a specific video type
   */
  const getTrendingTopics = useCallback(async (videoType, count = 5) => {
    try {
      setIsLoading(true);
      setError(null);

      const topics = await contentGenerator?.generateTrendingTopics(videoType, count);
      return topics;
    } catch (err) {
      console.error('Error getting trending topics:', err);
      setError(err?.message || 'Failed to get trending topics');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get AI chat response
   */
  const getChatResponse = useCallback(async (message, context = []) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await aiChatService?.getChatResponse(message, context);
      return response;
    } catch (err) {
      console.error('Error getting chat response:', err);
      setError(err?.message || 'Failed to get AI response');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get streaming chat response
   */
  const getStreamingResponse = useCallback(async (message, context = [], onChunk) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await aiChatService?.getStreamingChatResponse(message, context, onChunk);
      return response;
    } catch (err) {
      console.error('Error getting streaming response:', err);
      setError(err?.message || 'Failed to get streaming AI response');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get content improvement suggestions
   */
  const getContentSuggestions = useCallback(async (contentData) => {
    try {
      setIsLoading(true);
      setError(null);

      const suggestions = await aiChatService?.getContentSuggestions(contentData);
      return suggestions;
    } catch (err) {
      console.error('Error getting content suggestions:', err);
      setError(err?.message || 'Failed to get content suggestions');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get competitor analysis
   */
  const getCompetitorAnalysis = useCallback(async (niche, channelSize) => {
    try {
      setIsLoading(true);
      setError(null);

      const analysis = await aiChatService?.getCompetitorAnalysis(niche, channelSize);
      return analysis;
    } catch (err) {
      console.error('Error getting competitor analysis:', err);
      setError(err?.message || 'Failed to get competitor analysis');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Clear error state
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // State
    isLoading,
    error,
    connectionStatus,
    
    // Actions
    checkConnection,
    generateVideoContent,
    getTrendingTopics,
    getChatResponse,
    getStreamingResponse,
    getContentSuggestions,
    getCompetitorAnalysis,
    clearError,
    
    // Individual content generators (for granular control)
    generateScript: contentGenerator?.generateVideoScript,
    generateTitle: contentGenerator?.generateVideoTitle,
    generateDescription: contentGenerator?.generateVideoDescription,
    generateTags: contentGenerator?.generateVideoTags,
    generateThumbnailIdeas: contentGenerator?.generateThumbnailIdeas,
    generateOutline: contentGenerator?.generateContentOutline,
  };
};

export default useOpenAI;