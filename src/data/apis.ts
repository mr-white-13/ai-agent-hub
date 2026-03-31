export interface API {
  id: string;
  name: string;
  description: string;
  category: string;
  pricing: string;
  featured: boolean;
  logo?: string;
  url: string;
  tags: string[];
}

export const categories = [
  'CRM',
  'Email & Communication',
  'Calendar & Scheduling',
  'Social Media',
  'Payments',
  'Analytics',
  'Content Creation',
  'Project Management',
  'File Storage',
  'AI & ML'
];

export const apis: API[] = [
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Complete CRM platform with contacts, deals, and marketing automation',
    category: 'CRM',
    pricing: 'Free tier, paid plans from $50/mo',
    featured: true,
    url: 'https://developers.hubspot.com/docs/api/overview',
    tags: ['crm', 'contacts', 'deals', 'marketing']
  },
  {
    id: 'gmail',
    name: 'Gmail API',
    description: 'Send emails, manage inbox, and automate email workflows',
    category: 'Email & Communication',
    pricing: 'Free with Google account',
    featured: true,
    url: 'https://developers.google.com/gmail/api',
    tags: ['email', 'automation', 'google']
  },
  {
    id: 'calendly',
    name: 'Calendly',
    description: 'Schedule meetings and appointments automatically',
    category: 'Calendar & Scheduling',
    pricing: 'Free tier, paid plans from $8/mo',
    featured: true,
    url: 'https://developer.calendly.com/',
    tags: ['scheduling', 'meetings', 'calendar']
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Accept payments, manage subscriptions, and handle billing',
    category: 'Payments',
    pricing: '2.9% + $0.30 per transaction',
    featured: true,
    url: 'https://stripe.com/docs/api',
    tags: ['payments', 'billing', 'subscriptions']
  },
  {
    id: 'slack',
    name: 'Slack API',
    description: 'Send messages, create channels, and automate team communication',
    category: 'Email & Communication',
    pricing: 'Free tier, paid plans from $7.25/user/mo',
    featured: false,
    url: 'https://api.slack.com/',
    tags: ['communication', 'team', 'automation']
  },
  {
    id: 'notion',
    name: 'Notion API',
    description: 'Create and manage pages, databases, and content in Notion',
    category: 'Project Management',
    pricing: 'Free tier, paid plans from $8/user/mo',
    featured: false,
    url: 'https://developers.notion.com/',
    tags: ['notes', 'database', 'collaboration']
  },
  {
    id: 'airtable',
    name: 'Airtable',
    description: 'Flexible database with spreadsheet interface and powerful API',
    category: 'Project Management',
    pricing: 'Free tier, paid plans from $10/user/mo',
    featured: false,
    url: 'https://airtable.com/api',
    tags: ['database', 'spreadsheet', 'collaboration']
  },
  {
    id: 'twitter',
    name: 'Twitter API',
    description: 'Post tweets, manage followers, and analyze social media engagement',
    category: 'Social Media',
    pricing: 'Free tier, paid plans from $100/mo',
    featured: false,
    url: 'https://developer.twitter.com/en/docs/twitter-api',
    tags: ['social media', 'twitter', 'automation']
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets API',
    description: 'Read, write, and format spreadsheet data programmatically',
    category: 'File Storage',
    pricing: 'Free with Google account',
    featured: false,
    url: 'https://developers.google.com/sheets/api',
    tags: ['spreadsheet', 'data', 'google']
  },
  {
    id: 'openai',
    name: 'OpenAI API',
    description: 'Integrate GPT models for text generation, analysis, and AI capabilities',
    category: 'AI & ML',
    pricing: 'Pay per token, ~$0.002/1K tokens',
    featured: true,
    url: 'https://platform.openai.com/docs/api-reference',
    tags: ['ai', 'gpt', 'text generation']
  }
];