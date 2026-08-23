import { aiProvidersConfig } from '../../config/aiProviders.js';
import { GeminiProvider } from './providers/GeminiProvider.js';
import { OpenAiProvider } from './providers/OpenAiProvider.js';
import { ClaudeProvider } from './providers/ClaudeProvider.js';
import { OpenRouterProvider } from './providers/OpenRouterProvider.js';
import { AiProviderError } from '../../exceptions/AiProviderError.js';

const PROVIDER_CLASSES = {
  gemini: GeminiProvider,
  openai: OpenAiProvider,
  claude: ClaudeProvider,
  openrouter: OpenRouterProvider,
};

/**
 * Every AI-tool controller calls `aiProviderFactory.make()` and gets back
 * whatever provider is configured (config/aiProviders.js / AI_PROVIDER env
 * var) — the controller never imports a concrete provider class directly.
 */
export const aiProviderFactory = {
  make(providerName = aiProvidersConfig.default) {
    const ProviderClass = PROVIDER_CLASSES[providerName];
    if (!ProviderClass) {
      throw new AiProviderError(`Unknown AI provider "${providerName}".`);
    }
    const config = aiProvidersConfig.providers[providerName];
    return new ProviderClass(config);
  },
};
