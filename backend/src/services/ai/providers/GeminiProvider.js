import { AiProvider } from '../AiProvider.js';
import { AiProviderError } from '../../../exceptions/AiProviderError.js';

export class GeminiProvider extends AiProvider {
  constructor(config) {
    super();
    this.apiKey = config.apiKey;
    this.model = config.model;
    this.baseUrl = config.baseUrl;
  }

  async generate(prompt, options = {}) {
    if (!this.apiKey) {
      throw new AiProviderError('Gemini API key is not configured.');
    }

    const url = `${this.baseUrl}/models/${this.model}:generateContent?key=${this.apiKey}`;

    let response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: options.temperature ?? 0.7,
            maxOutputTokens: options.maxTokens ?? 1024,
          },
        }),
      });
    } catch (networkError) {
      throw new AiProviderError(`Could not reach Gemini: ${networkError.message}`);
    }

    if (!response.ok) {
      const errorBody = await response.text();
      throw new AiProviderError(`Gemini request failed (${response.status}): ${errorBody}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new AiProviderError('Gemini returned an empty response.');
    }

    return {
      text,
      tokensUsed: data?.usageMetadata?.totalTokenCount ?? null,
    };
  }
}
