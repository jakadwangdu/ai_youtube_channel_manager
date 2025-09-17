import OpenAI from 'openai';

/**
 * OpenAI client configuration for the YouTube automation platform
 * Initializes with environment variable for API key
 */
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Required for client-side usage in React
});

/**
 * Test OpenAI connection
 * @returns {Promise<boolean>} True if connection is successful
 */
export const testConnection = async () => {
  try {
    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: 'Test connection' }],
      max_tokens: 10,
    });
    return !!response?.choices?.[0]?.message?.content;
  } catch (error) {
    console.error('OpenAI connection test failed:', error);
    return false;
  }
};

export default openai;