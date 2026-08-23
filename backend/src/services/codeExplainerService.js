import { aiProviderFactory } from './ai/AiProviderFactory.js';
import { aiRequestLogRepository } from '../repositories/aiRequestLogRepository.js';

const ANALYSIS_INSTRUCTIONS = {
  explain: 'Explain what this code does, step by step, in plain language.',
  find_bugs: 'Find any bugs, edge cases, or logical errors in this code and explain each one.',
  suggest_improvements: 'Suggest concrete improvements to this code (readability, performance, or best practices) and explain why each one helps.',
  all: 'Do all three: (1) explain what this code does step by step in plain language, (2) find any bugs or edge cases, (3) suggest concrete improvements. Use clear headings for each section.',
};

function buildPrompt({ language, analysisType, code }) {
  const instruction = ANALYSIS_INSTRUCTIONS[analysisType] ?? ANALYSIS_INSTRUCTIONS.all;

  return [
    `You are reviewing a snippet of ${language} code.`,
    instruction,
    `Code:\n\`\`\`${language}\n${code}\n\`\`\``,
  ].join('\n\n');
}

export const codeExplainerService = {
  async explain({ userId, language, analysisType, code }) {
    const prompt = buildPrompt({ language, analysisType, code });
    const provider = aiProviderFactory.make();

    try {
      const { text, tokensUsed } = await provider.generate(prompt, { temperature: 0.3, maxTokens: 1500 });

      await aiRequestLogRepository.create({
        userId, tool: 'code_explainer', prompt, response: text, status: 'success', tokensUsed,
      });

      return { result: text };
    } catch (error) {
      await aiRequestLogRepository.create({
        userId, tool: 'code_explainer', prompt, status: 'error', errorMessage: error.message,
      });
      throw error;
    }
  },
};