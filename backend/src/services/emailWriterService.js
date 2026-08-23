import { aiProviderFactory } from './ai/AiProviderFactory.js';
import { aiRequestLogRepository } from '../repositories/aiRequestLogRepository.js';

const EMAIL_TYPE_LABELS = {
  professional: 'a professional business email',
  internship: 'an internship application email',
  job_application: 'a job application email',
  leave_request: 'a leave request email',
  business: 'a formal business email',
};

function buildPrompt({ emailType, tone, keyPoints, recipientContext }) {
  const typeLabel = EMAIL_TYPE_LABELS[emailType] ?? 'a professional email';

  return [
    `Write ${typeLabel}. Tone: ${tone}.`,
    recipientContext ? `Context about the recipient: ${recipientContext}.` : null,
    `Key points to include:\n${keyPoints}`,
    'Return only the email itself, starting with a subject line, no extra commentary.',
  ]
    .filter(Boolean)
    .join('\n\n');
}

export const emailWriterService = {
  async generate({ userId, emailType, tone, keyPoints, recipientContext }) {
    const prompt = buildPrompt({ emailType, tone, keyPoints, recipientContext });
    const provider = aiProviderFactory.make();

    try {
      const { text, tokensUsed } = await provider.generate(prompt, { temperature: 0.6 });

      await aiRequestLogRepository.create({
        userId, tool: 'email_writer', prompt, response: text, status: 'success', tokensUsed,
      });

      return { result: text };
    } catch (error) {
      await aiRequestLogRepository.create({
        userId, tool: 'email_writer', prompt, status: 'error', errorMessage: error.message,
      });
      throw error;
    }
  },
};
