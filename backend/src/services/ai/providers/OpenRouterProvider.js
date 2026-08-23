import { AiProvider } from '../AiProvider.js';
import { AiProviderError } from '../../../exceptions/AiProviderError.js';
import { env } from '../../../config/env.js';

export class OpenRouterProvider extends AiProvider {
  constructor(config) {
    super();
    this.apiKey = config.apiKey;
    this.model = config.model;
    this.baseUrl = config.baseUrl;
  }

  async generate(prompt, options = {}) {
    if (!this.apiKey) {
      throw new AiProviderError('OpenRouter API key is not configured.');
    }

    let response;
    try {
      response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
          'HTTP-Referer': env.appUrl,
          'X-Title': 'AI SaaS Dashboard',
        },
        body: JSON.stringify({
          model: this.model,
          messages: [{ role: 'user', content: prompt }],
          temperature: options.temperature ?? 0.7,
          max_tokens: options.maxTokens ?? 1024,
        }),
      });
    } catch (networkError) {
      throw new AiProviderError(`Could not reach OpenRouter: ${networkError.message}`);
    }

    if (!response.ok) {
      const errorBody = await response.text();
      throw new AiProviderError(`OpenRouter request failed (${response.status}): ${errorBody}`);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;

    if (!text) {
      throw new AiProviderError('OpenRouter returned an empty response.');
    }

    return {
      text,
      tokensUsed: data?.usage?.total_tokens ?? null,
    };
  }
}
