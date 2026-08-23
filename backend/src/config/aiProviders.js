/**
 * Registry of available AI providers. AiProviderFactory reads `default`
 * (or the AI_PROVIDER env var) to decide which providers/* class to
 * instantiate — switching providers app-wide means changing one value here.
 */
export const aiProvidersConfig = {
  default: process.env.AI_PROVIDER || 'gemini',

  providers: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY || '',
      model: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    },
    openai: {
      apiKey: process.env.OPENAI_API_KEY || '',
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      baseUrl: 'https://api.openai.com/v1',
    },
    claude: {
      apiKey: process.env.CLAUDE_API_KEY || '',
      model: process.env.CLAUDE_MODEL || 'claude-sonnet-4-6',
      baseUrl: 'https://api.anthropic.com/v1',
    },
    openrouter: {
      apiKey: process.env.OPENROUTER_API_KEY || '',
      model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini',
      baseUrl: 'https://openrouter.ai/api/v1',
    },
  },
};
