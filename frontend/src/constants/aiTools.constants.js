/**
 * Slugs must match the `ai_tools.slug` values seeded in the database
 * (see backend/database/schema.sql) — used for filtering History and
 * tagging every AI request log.
 */
export const AI_TOOLS = {
  CHAT: 'chat',
  EMAIL_WRITER: 'email_writer',
  CONTENT_WRITER: 'content_writer',
  CODE_EXPLAINER: 'code_explainer',
  SUMMARIZER: 'summarizer',
};

export const AI_TOOL_LABELS = {
  [AI_TOOLS.CHAT]: 'AI Chat',
  [AI_TOOLS.EMAIL_WRITER]: 'Email Writer',
  [AI_TOOLS.CONTENT_WRITER]: 'Content Writer',
  [AI_TOOLS.CODE_EXPLAINER]: 'Code Explainer',
  [AI_TOOLS.SUMMARIZER]: 'Text Summarizer',
};
