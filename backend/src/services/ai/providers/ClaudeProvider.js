import { AiProvider } from '../AiProvider.js';
import { AiProviderError } from '../../../exceptions/AiProviderError.js';

export class ClaudeProvider extends AiProvider {
  constructor(config) {
    super();
    this.apiKey = config.apiKey;
    this.model = config.model;
    this.baseUrl = config.baseUrl;
  }

  async generate(prompt, options = {}) {
    if (!this.apiKey) {
      throw new AiProviderError('Claude API key is not configured.');
    }

    let response;
    try {
      response = await fetch(`${this.baseUrl}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: this.model,
          max_tokens: options.maxTokens ?? 1024,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
    } catch (networkError) {
      throw new AiProviderError(`Could not reach Claude: ${networkError.message}`);
    }

    if (!response.ok) {
      const errorBody = await response.text();
      throw new AiProviderError(`Claude request failed (${response.status}): ${errorBody}`);
    }

    const data = await response.json();
    const text = data?.content?.[0]?.text;

    if (!text) {
      throw new AiProviderError('Claude returned an empty response.');
    }

    return {
      text,
      tokensUsed: (data?.usage?.input_tokens ?? 0) + (data?.usage?.output_tokens ?? 0) || null,
    };
  }
}
