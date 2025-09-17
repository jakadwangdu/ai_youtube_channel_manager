import openai from './client';

/**
 * YouTube Content Generation Service using OpenAI GPT-4o
 * Provides AI-powered content creation for YouTube automation platform
 */

/**
 * Generate video script based on topic and parameters
 * @param {Object} params - Script generation parameters
 * @returns {Promise<string>} Generated script content
 */
export const generateVideoScript = async ({
  topic,
  videoType,
  duration,
  tone,
  audience,
  keywords = '',
  callToAction = '',
}) => {
  try {
    const systemPrompt = `You are an expert YouTube content creator specializing in ${videoType} videos. Generate engaging, well-structured scripts that maximize viewer retention and engagement.`;

    const durationGuide = {
      'short': '60 seconds or less (YouTube Shorts format)',
      'medium': '5-10 minutes (standard YouTube video)',
      'long': '15-20+ minutes (in-depth content)'
    };

    const userPrompt = `Create a ${tone} ${videoType} script about "${topic}" for ${audience} audience.

Video specifications:
- Duration: ${durationGuide?.[duration] || duration}
- Tone: ${tone}
- Target audience: ${audience}
- Keywords to include: ${keywords}
- Call to action: ${callToAction}

Structure the script with:
1. Hook (first 15 seconds to grab attention)
2. Introduction (briefly introduce the topic)
3. Main content (detailed information with smooth transitions)
4. Conclusion (summary and call to action)

Make it engaging, informative, and optimized for YouTube's algorithm. Include specific timestamps and speaking cues.`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 2000,
      temperature: 0.7,
    });

    return response?.choices?.[0]?.message?.content || '';
  } catch (error) {
    console.error('Error generating video script:', error);
    throw new Error('Failed to generate video script. Please try again.');
  }
};

/**
 * Generate SEO-optimized video title
 * @param {Object} params - Title generation parameters
 * @returns {Promise<string>} Generated title
 */
export const generateVideoTitle = async ({
  topic,
  videoType,
  tone,
  audience,
  keywords = '',
}) => {
  try {
    const systemPrompt = `You are a YouTube SEO expert. Generate compelling, click-worthy titles that rank well in search and attract viewers.`;

    const userPrompt = `Create an SEO-optimized YouTube title for a ${videoType} about "${topic}".

Requirements:
- Target audience: ${audience}
- Tone: ${tone}
- Include keywords: ${keywords}
- Keep it under 70 characters for better visibility
- Make it click-worthy but not clickbait
- Follow YouTube best practices for titles

Generate 1 compelling title that balances SEO and engagement.`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 100,
      temperature: 0.8,
    });

    return response?.choices?.[0]?.message?.content?.replace(/['"]/g, '')?.trim() || '';
  } catch (error) {
    console.error('Error generating video title:', error);
    throw new Error('Failed to generate video title. Please try again.');
  }
};

/**
 * Generate video description with SEO optimization
 * @param {Object} params - Description generation parameters
 * @returns {Promise<string>} Generated description
 */
export const generateVideoDescription = async ({
  topic,
  videoType,
  tone,
  audience,
  keywords = '',
  duration = '',
}) => {
  try {
    const systemPrompt = `You are a YouTube content strategist expert in creating descriptions that improve discoverability and engagement.`;

    const userPrompt = `Write a comprehensive YouTube video description for a ${videoType} about "${topic}".

Video details:
- Target audience: ${audience}
- Tone: ${tone}
- Duration: ${duration}
- Keywords to include: ${keywords}

Structure the description with:
1. Compelling opening (first 125 characters are crucial)
2. Detailed video overview
3. Key topics/timestamps (if applicable)
4. Value proposition for viewers
5. Relevant hashtags (5-10 maximum)
6. Call to action for engagement
7. Social media links placeholder

Make it SEO-friendly while remaining natural and engaging. Include relevant keywords naturally throughout.`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 800,
      temperature: 0.7,
    });

    return response?.choices?.[0]?.message?.content || '';
  } catch (error) {
    console.error('Error generating video description:', error);
    throw new Error('Failed to generate video description. Please try again.');
  }
};

/**
 * Generate relevant tags for YouTube video
 * @param {Object} params - Tag generation parameters
 * @returns {Promise<string[]>} Generated tags array
 */
export const generateVideoTags = async ({
  topic,
  videoType,
  audience,
  keywords = '',
}) => {
  try {
    const systemPrompt = `You are a YouTube SEO specialist who understands tag optimization for maximum discoverability.`;

    const userPrompt = `Generate relevant YouTube tags for a ${videoType} video about "${topic}".

Parameters:
- Target audience: ${audience}
- Video type: ${videoType}
- Additional keywords: ${keywords}

Requirements:
- Generate 10-15 highly relevant tags
- Mix of broad and specific tags
- Include both single words and phrases
- Consider search volume and competition
- Include variations and synonyms
- Return as comma-separated list

Focus on tags that will help the video rank well in YouTube search and suggested videos.`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 300,
      temperature: 0.6,
    });

    const tagsString = response?.choices?.[0]?.message?.content || '';
    return tagsString?.split(',')?.map(tag => tag?.trim())?.filter(tag => tag?.length > 0)?.slice(0, 15);
  } catch (error) {
    console.error('Error generating video tags:', error);
    throw new Error('Failed to generate video tags. Please try again.');
  }
};

/**
 * Generate thumbnail ideas and descriptions
 * @param {Object} params - Thumbnail generation parameters
 * @returns {Promise<string[]>} Generated thumbnail ideas
 */
export const generateThumbnailIdeas = async ({
  topic,
  videoType,
  tone,
}) => {
  try {
    const systemPrompt = `You are a YouTube thumbnail design expert who understands what makes thumbnails click-worthy and algorithm-friendly.`;

    const userPrompt = `Generate 4 compelling thumbnail ideas for a ${videoType} video about "${topic}" with a ${tone} tone.

For each idea, describe:
- Visual composition
- Text overlay suggestions
- Color scheme recommendations
- Key visual elements to include
- Emotional appeal

Make them click-worthy but authentic, following YouTube best practices for thumbnails that drive high CTR (click-through rates).`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 600,
      temperature: 0.8,
    });

    const ideasText = response?.choices?.[0]?.message?.content || '';
    
    // Split by numbered points or double newlines
    const ideas = ideasText?.split(/\n\n+|\d+\.\s/)?.filter(idea => idea?.trim()?.length > 20)?.slice(0, 4);

    return ideas?.length > 0 ? ideas : [
      'Bold title text with contrasting colors and main subject prominently displayed',
      'Split-screen before/after composition with clear visual difference',
      'Close-up reaction shot with expressive face and topic-related background',
      'Minimalist design with one key element and clean typography'
    ];
  } catch (error) {
    console.error('Error generating thumbnail ideas:', error);
    return [
      'Bold title text with contrasting colors and main subject prominently displayed',
      'Split-screen before/after composition with clear visual difference',
      'Close-up reaction shot with expressive face and topic-related background',
      'Minimalist design with one key element and clean typography'
    ];
  }
};

/**
 * Generate trending topic suggestions based on video type
 * @param {string} videoType - Type of video content
 * @param {number} count - Number of suggestions to generate
 * @returns {Promise<string[]>} Generated topic suggestions
 */
export const generateTrendingTopics = async (videoType, count = 5) => {
  try {
    const systemPrompt = `You are a YouTube trends analyst with deep knowledge of current viral content and search patterns.`;

    const currentDate = new Date()?.toISOString()?.split('T')?.[0];
    const userPrompt = `Generate ${count} trending ${videoType} video topics that are currently popular or emerging on YouTube as of ${currentDate}.

Requirements:
- Topics should be timely and relevant
- Consider seasonal trends and current events
- Focus on topics with high search potential
- Make them specific enough to be actionable
- Ensure they're suitable for ${videoType} format

Return as a numbered list of specific, engaging topics that content creators would want to make videos about right now.`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 400,
      temperature: 0.8,
    });

    const topicsText = response?.choices?.[0]?.message?.content || '';
    
    // Extract topics from numbered list
    const topics = topicsText?.split(/\n/)?.filter(line => /^\d+\./?.test(line?.trim()))?.map(line => line?.replace(/^\d+\.\s*/, '')?.trim())?.filter(topic => topic?.length > 0)?.slice(0, count);

    return topics?.length > 0 ? topics : [];
  } catch (error) {
    console.error('Error generating trending topics:', error);
    return [];
  }
};

/**
 * Generate content outline for video structure
 * @param {Object} params - Outline generation parameters
 * @returns {Promise<string[]>} Generated content outline
 */
export const generateContentOutline = async ({
  topic,
  videoType,
  duration,
  audience,
}) => {
  try {
    const systemPrompt = `You are a YouTube content strategist expert in creating engaging video structures that maximize watch time and retention.`;

    const durationMinutes = {
      'short': '1 minute',
      'medium': '8 minutes',
      'long': '20 minutes'
    };

    const userPrompt = `Create a detailed content outline for a ${videoType} about "${topic}" targeting ${audience} audience.

Video length: ${durationMinutes?.[duration] || duration}

Structure should include:
- Timing for each section
- Key talking points
- Engagement hooks
- Smooth transitions between sections
- Optimal pacing for viewer retention

Format as a bulleted list with timestamps and brief descriptions of what to cover in each section.`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 600,
      temperature: 0.7,
    });

    const outlineText = response?.choices?.[0]?.message?.content || '';
    
    // Split into outline points
    const outline = outlineText?.split(/\n/)?.filter(line => line?.trim()?.length > 0 && (line?.includes('•') || line?.includes('-') || line?.includes('→')))?.map(line => line?.trim())?.slice(0, 10);

    return outline?.length > 0 ? outline : [
      '0:00-0:15 - Hook and introduction',
      '0:15-1:00 - Topic overview and what viewers will learn',
      '1:00-6:00 - Main content with key points',
      '6:00-7:30 - Practical examples and tips',
      '7:30-8:00 - Conclusion and call-to-action'
    ];
  } catch (error) {
    console.error('Error generating content outline:', error);
    return [
      '0:00-0:15 - Hook and introduction',
      '0:15-1:00 - Topic overview and what viewers will learn',
      '1:00-6:00 - Main content with key points',
      '6:00-7:30 - Practical examples and tips',
      '7:30-8:00 - Conclusion and call-to-action'
    ];
  }
};
function contentGenerator(...args) {
  // eslint-disable-next-line no-console
  console.warn('Placeholder: contentGenerator is not implemented yet.', args);
  return null;
}

export default contentGenerator;