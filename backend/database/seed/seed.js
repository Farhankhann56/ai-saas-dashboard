import mongoose from 'mongoose';
import { env } from '../../src/config/env.js';
import { PromptCategory } from '../../src/models/PromptCategory.js';
import { PromptTemplate } from '../../src/models/PromptTemplate.js';
import { Plan } from '../../src/models/Plan.js';

const CATEGORIES = [
  'Resume', 'Email', 'Marketing', 'Coding', 'SQL', 'Social Media', 'Learning', 'Business',
];

const TEMPLATES_BY_CATEGORY = {
  Resume: [
    ['Bullet point rewrite', 'Rewrite this resume bullet point to be more impact-focused and quantify the result where possible:\n\n{paste bullet point here}'],
  ],
  Email: [
    ['Polite follow-up', 'Write a polite, brief follow-up email about {topic}, referencing that I first reached out on {date}.'],
  ],
  Marketing: [
    ['Product launch announcement', 'Write a short, exciting product launch announcement for {product name}, highlighting {key benefit}.'],
  ],
  Coding: [
    ['Explain this function', 'Explain what this function does, step by step, in plain language:\n\n{paste code here}'],
  ],
  SQL: [
    ['Optimize this query', 'Suggest ways to optimize this query for performance and explain why each change helps:\n\n{paste query here}'],
  ],
  'Social Media': [
    ['LinkedIn post from an idea', "Turn this rough idea into a LinkedIn post with a strong hook and a clear takeaway:\n\n{paste idea here}"],
  ],
  Learning: [
    ["Explain like I'm new to this", 'Explain {topic} as if I have no background in it, using a simple analogy.'],
  ],
  Business: [
    ['Meeting notes to action items', 'Turn these raw meeting notes into a clear list of action items with owners if mentioned:\n\n{paste notes here}'],
  ],
};

const PLANS = [
  { name: 'Free', priceMonthly: 0, requestLimit: 50 },
  { name: 'Pro', priceMonthly: 9.99, requestLimit: 1000 },
  { name: 'Enterprise', priceMonthly: 29.99, requestLimit: null },
];

async function seed() {
  await mongoose.connect(env.mongoUri);
  console.log('[seed] connected');

  for (const name of CATEGORIES) {
    const category = await PromptCategory.findOneAndUpdate(
      { name },
      { name },
      { upsert: true, new: true }
    );

    for (const [title, templateText] of TEMPLATES_BY_CATEGORY[name] || []) {
      await PromptTemplate.findOneAndUpdate(
        { categoryId: category._id, title },
        { categoryId: category._id, title, templateText },
        { upsert: true }
      );
    }
  }
  console.log(`[seed] ${CATEGORIES.length} prompt categories + templates seeded`);

  for (const plan of PLANS) {
    await Plan.findOneAndUpdate({ name: plan.name }, plan, { upsert: true });
  }
  console.log(`[seed] ${PLANS.length} plans seeded`);

  await mongoose.disconnect();
  console.log('[seed] done');
}

seed().catch((error) => {
  console.error('[seed] failed:', error);
  process.exit(1);
});
