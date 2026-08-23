import { aiProviderFactory } from './ai/AiProviderFactory.js';
import { aiRequestLogRepository } from '../repositories/aiRequestLogRepository.js';

const CONTENT_TYPE_LABELS = {
  blog_post: 'a blog post',
  linkedin_post: 'a LinkedIn post',
  instagram_caption: 'an Instagram caption',
  product_description: 'a product description',
  website_content: 'website landing page copy',
};

const LENGTH_LABELS = {
  short: 'short (around 100-150 words)',
  medium: 'medium length (around 300-400 words)',
  long: 'long and detailed (around 600-800 words)',
};

function buildPrompt({ contentType, topic, tone, length, keywords }) {
  const typeLabel = CONTENT_TYPE_LABELS[contentType] ?? 'content';
  const lengthLabel = LENGTH_LABELS[length] ?? 'medium length';

  return [
    `Write ${typeLabel} about: ${topic}.`,
    `Tone: ${tone}. Length: ${lengthLabel}.`,
    keywords ? `Naturally include these keywords/phrases: ${keywords}.` : null,
    'Return only the finished content, no extra commentary or explanation before/after it.',
  ]
    .filter(Boolean)
    .join('\n\n');
}

export const contentWriterService = {
  async generate({ userId, contentType, topic, tone, length, keywords }) {
    const prompt = buildPrompt({ contentType, topic, tone, length, keywords });
    const provider = aiProviderFactory.make();

    try {
      const { text, tokensUsed } = await provider.generate(prompt, { temperature: 0.8, maxTokens: 1500 });

      await aiRequestLogRepository.create({
        userId, tool: 'content_writer', prompt, response: text, status: 'success', tokensUsed,
      });

      return { result: text };
    } catch (error) {
      await aiRequestLogRepository.create({
        userId, tool: 'content_writer', prompt, status: 'error', errorMessage: error.message,
      });
      throw error;
    }
  },
};