import { aiProviderFactory } from './ai/AiProviderFactory.js';
import { aiRequestLogRepository } from '../repositories/aiRequestLogRepository.js';

const FORMAT_INSTRUCTIONS = {
  summary: 'Write a concise summary in flowing paragraphs (not a list).',
  bullet_points: 'Summarize this as a clean bulleted list of the main points.',
  key_takeaways: 'Extract only the key takeaways — the handful of facts or conclusions someone must remember.',
};

function buildPrompt({ format, text }) {
  const instruction = FORMAT_INSTRUCTIONS[format] ?? FORMAT_INSTRUCTIONS.summary;

  return [
    instruction,
    'Keep all names, numbers, and dates from the original text accurate — never invent details that are not there.',
    `Text:\n"""\n${text}\n"""`,
  ].join('\n\n');
}

export const summarizerService = {
  async summarize({ userId, format, text }) {
    const prompt = buildPrompt({ format, text });
    const provider = aiProviderFactory.make();

    try {
      const { text: result, tokensUsed } = await provider.generate(prompt, { temperature: 0.3, maxTokens: 1000 });

      await aiRequestLogRepository.create({
        userId, tool: 'summarizer', prompt, response: result, status: 'success', tokensUsed,
      });

      return { result };
    } catch (error) {
      await aiRequestLogRepository.create({
        userId, tool: 'summarizer', prompt, status: 'error', errorMessage: error.message,
      });
      throw error;
    }
  },
};