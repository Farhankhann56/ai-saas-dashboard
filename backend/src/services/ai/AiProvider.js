/**
 * Every provider under providers/*.js extends this and implements
 * `generate()`. Controllers depend only on this contract (via
 * AiProviderFactory), never on a concrete provider — swapping or adding a
 * provider means adding one class here, no controller changes.
 */
export class AiProvider {
  /**
   * @param {string} prompt
   * @param {{ temperature?: number, maxTokens?: number }} [options]
   * @returns {Promise<{ text: string, tokensUsed: number|null }>}
   */
  // eslint-disable-next-line no-unused-vars
  async generate(prompt, options = {}) {
    throw new Error('generate() must be implemented by the provider subclass.');
  }
}
