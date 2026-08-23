export const PRICING_PLANS = [
  {
    name: 'Free',
    price: 0,
    requestLimit: '50 AI requests / month',
    description: 'Try every tool before you commit to anything.',
    features: [
      'All 5 AI tools (Chat, Email, Content, Code, Summarizer)',
      '50 AI requests per month',
      'Prompt Library access',
      'History for your last 30 days',
    ],
    isHighlighted: false,
    cta: 'Start for free',
  },
  {
    name: 'Pro',
    price: 9.99,
    requestLimit: '1,000 AI requests / month',
    description: 'For daily use across every tool on the dashboard.',
    features: [
      'Everything in Free',
      '1,000 AI requests per month',
      'Unlimited History',
      'Priority response time',
    ],
    isHighlighted: true,
    cta: 'Start 14-day trial',
  },
  {
    name: 'Enterprise',
    price: 29.99,
    requestLimit: 'Unlimited AI requests',
    description: 'For teams who need everyone on the same dashboard.',
    features: [
      'Everything in Pro',
      'Unlimited AI requests',
      'Admin panel: manage users & usage',
      'Priority support',
    ],
    isHighlighted: false,
    cta: 'Contact sales',
  },
];
