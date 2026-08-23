import { FiCode, FiEdit3, FiFileText, FiMail, FiMessageSquare } from 'react-icons/fi';
import { AI_TOOLS } from '../../../constants/aiTools.constants';

/**
 * Single source of truth for how each AI tool is presented on the
 * marketing site — the hero demo panel and the "what's inside" grid both
 * read from this list, so copy never drifts between the two.
 */
export const TOOL_SHOWCASE = [
  {
    slug: AI_TOOLS.CHAT,
    label: 'AI Chat',
    icon: FiMessageSquare,
    tagline: 'Ask anything, get a straight answer.',
    capabilities: [
      'Keeps the full conversation, so follow-up questions have context',
      'Every conversation is saved and searchable from History',
      'Works for quick questions or long back-and-forth sessions',
    ],
    demo: {
      prompt: "Explain closures in JavaScript like I'm new to this.",
      response:
        "A closure is a function that remembers the variables from where it was created, even after that outer function has already finished running. That's how a counter function can keep track of its own count between calls.",
    },
  },
  {
    slug: AI_TOOLS.EMAIL_WRITER,
    label: 'Email Writer',
    icon: FiMail,
    tagline: 'From bullet points to a send-ready email.',
    capabilities: [
      'Templates for internships, job applications, leave requests, and more',
      'Matches a professional or casual tone on request',
      'Rewrite or shorten a draft you already started',
    ],
    demo: {
      prompt: 'Write a leave request for 3 days starting Monday.',
      response:
        "Subject: Leave Request — Nov 4–6\n\nHi Sara, I'd like to request three days of leave starting Monday, Nov 4, returning Thursday, Nov 7. I'll hand off my open tasks to the team before I leave. Let me know if that works.",
    },
  },
  {
    slug: AI_TOOLS.CONTENT_WRITER,
    label: 'Content Writer',
    icon: FiEdit3,
    tagline: 'Blog posts, captions, and product copy.',
    capabilities: [
      'Blog posts, LinkedIn posts, Instagram captions, product descriptions',
      'Give it a topic and a length, get a full first draft',
      'Ask for three variations and pick the one that fits',
    ],
    demo: {
      prompt: 'Write a short LinkedIn post announcing our new AI dashboard.',
      response:
        "We just shipped something we're proud of: one dashboard for every AI tool your team reaches for daily — chat, writing, code review, summaries. No more tab-switching between five different apps.",
    },
  },
  {
    slug: AI_TOOLS.CODE_EXPLAINER,
    label: 'Code Explainer',
    icon: FiCode,
    tagline: 'Paste code, get a plain-language walkthrough.',
    capabilities: [
      'Supports JavaScript, PHP, HTML, and CSS',
      'Explains what the code does, line by line if needed',
      'Points out bugs and suggests concrete improvements',
    ],
    demo: {
      prompt: 'array.reduce((total, n) => total + n, 0)',
      response:
        "This adds up every number in the array, one at a time, starting the running total at 0. By the end, `total` holds the sum of the whole array.",
    },
  },
  {
    slug: AI_TOOLS.SUMMARIZER,
    label: 'Text Summarizer',
    icon: FiFileText,
    tagline: 'Long documents, down to the key points.',
    capabilities: [
      'Paste an article, report, or transcript of any length',
      'Choose a short summary, bullet points, or key takeaways',
      'Keeps names, numbers, and dates accurate — nothing invented',
    ],
    demo: {
      prompt: '[Pasted: an 800-word quarterly report]',
      response:
        'Key takeaway: revenue grew 12% quarter over quarter, driven mainly by renewals rather than new accounts. Support ticket volume dropped 18% after the onboarding redesign.',
    },
  },
];
