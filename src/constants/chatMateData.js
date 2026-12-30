export const CHATMATE_LOGIN_URL = 'https://chatmate.vertexiaagency.com/login';

export const CHATMATE_PRICING = {
  starter: {
    name: 'Starter',
    price: 'PKR 4,999',
    period: '/month',
    duration: '30-day workspace cycle',
    tagline: 'Essential WhatsApp CRM for teams managing customer chats, leads, and broadcasts.',
    features: [
      '1 WhatsApp Business number',
      '2 team members (owner included)',
      '2,500 saved contacts',
      '5,000 monthly broadcast recipient slots',
      '1 GB media storage allowance',
      'Shared WhatsApp inbox & sales pipelines',
      'Basic automations & Developer API',
    ],
  },
  business: {
    name: 'Business',
    price: 'PKR 9,999',
    period: '/month',
    duration: '30-day workspace cycle',
    tagline: 'Advanced automation, AI assistant (BYOK), and higher workspace capacity.',
    features: [
      '1 WhatsApp Business number',
      '5 team members (owner included)',
      '10,000 saved contacts',
      '20,000 monthly broadcast recipient slots',
      '5 GB media storage allowance',
      'Everything in Starter + Advanced visual flows',
      'AI assistant using your own API key (BYOK)',
    ],
  },
  assistedSetup: 'PKR 3,000',
};

export const CHATMATE_CORE_FEATURES = [
  {
    id: 'inbox',
    title: 'Shared WhatsApp Inbox',
    desc: 'Collaborate on one official WhatsApp Business number with agent assignment, status filters, and quick replies.',
  },
  {
    id: 'leads',
    title: 'Customer & Lead Management',
    desc: 'Track customer profiles, custom fields, tags, and deal stages from first message to closed sale.',
  },
  {
    id: 'broadcasts',
    title: 'Broadcast Campaigns',
    desc: 'Launch Meta-approved template campaigns with consent checks, opt-out suppression, and queued delivery.',
  },
  {
    id: 'automations',
    title: 'Automated Follow-ups',
    desc: 'Respond faster with keyword triggers, scheduled follow-ups, and multi-step visual conversation flows.',
  },
  {
    id: 'ai',
    title: 'AI-Powered Assistant',
    desc: 'Draft replies and automate answers using your own OpenAI, Anthropic, or OpenAI-compatible API key.',
  },
  {
    id: 'integration',
    title: 'Business Software Integration',
    desc: 'Connect AutoFlow CRM, POS systems, or ERPs via REST API and webhooks to trigger WhatsApp notifications.',
  },
];

export const CHATMATE_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Connect WhatsApp',
    desc: 'Link your Meta WhatsApp Business Account and Phone Number ID securely.',
  },
  {
    step: '02',
    title: 'Manage customers',
    desc: 'Organize every inquiry in your shared inbox, contacts, and sales pipelines.',
  },
  {
    step: '03',
    title: 'Automate communication',
    desc: 'Run follow-ups, visual flows, AI replies, and consent-safe broadcasts.',
  },
  {
    step: '04',
    title: 'Grow your business',
    desc: 'Convert WhatsApp conversations into repeat orders and tracked revenue.',
  },
];

export const CHATMATE_INDUSTRY_CASES = [
  {
    industry: 'Pharmacies',
    useCase: 'Send digital bills, prescription refill reminders, and home-delivery updates.',
  },
  {
    industry: 'Retail Stores',
    useCase: 'Deliver POS receipts, loyalty updates, and restock notifications.',
  },
  {
    industry: 'Restaurants',
    useCase: 'Confirm takeaway orders, share digital receipts, and send reservation alerts.',
  },
  {
    industry: 'Workshops',
    useCase: 'Notify vehicle owners when job cards are ready and send final service invoices.',
  },
];

export const CHATMATE_PLAN_LIMITS = [
  { label: 'Saved contacts', value: 10000, prefix: 'Up to ', suffix: '' },
  { label: 'Monthly broadcast recipient slots', value: 20000, prefix: 'Up to ', suffix: '' },
  { label: 'Team members', value: 5, prefix: 'Up to ', suffix: '' },
  { label: 'Media allowance', value: 5, prefix: '', suffix: ' GB' },
];

export const CHATMATE_INVOICE_STAGES = [
  {
    id: 'invoice',
    title: 'Invoice created',
    sub: 'AutoFlow CRM generates #INV-2049',
  },
  {
    id: 'api',
    title: 'ChatMate API',
    sub: 'Authenticated /api/v1/messages call',
  },
  {
    id: 'delivery',
    title: 'WhatsApp delivery',
    sub: 'Template & consent verified via Cloud API',
  },
  {
    id: 'received',
    title: 'Customer receives invoice',
    sub: 'PDF receipt delivered on WhatsApp ✓',
  },
];

export const CHATMATE_SHOWCASE_ITEMS = [
  {
    id: 'showcase-inbox',
    eyebrow: '01 · Shared Inbox',
    title: 'One team workspace for every customer chat',
    desc: 'Assign conversations to team members, track unread messages, apply tags, and reply with approved templates or media without sharing phones.',
    image: '/products/chatmate-inbox.png',
    alt: 'ChatMate CRM Shared Inbox screenshot',
  },
  {
    id: 'showcase-broadcasts',
    eyebrow: '02 · Broadcast Management',
    title: 'Consent-verified campaigns with reliable delivery',
    desc: 'Select segments, map template variables, and let the background delivery queue process campaigns safely while automatically honoring STOP opt-outs.',
    image: '/products/chatmate-broadcasts.png',
    alt: 'ChatMate CRM Broadcast Management screenshot',
  },
  {
    id: 'showcase-automations',
    eyebrow: '03 · Automation Builder',
    title: 'Automate follow-ups without writing code',
    desc: 'Build keyword rules and visual conversation flows that greet customers, route inquiries, and follow up on schedule.',
    image: '/products/chatmate-automations.png',
    alt: 'ChatMate CRM Automation Builder screenshot',
  },
  {
    id: 'showcase-ai',
    eyebrow: '04 · AI Assistant',
    title: 'Smart replies powered by your own API key',
    desc: 'Train responses from your business knowledge base and draft or automate replies with OpenAI or Anthropic — zero per-seat AI markup.',
    image: '/products/chatmate-ai.png',
    alt: 'ChatMate CRM AI Assistant screenshot',
  },
  {
    id: 'showcase-pipelines',
    eyebrow: '05 · Customer Pipelines',
    title: 'Turn WhatsApp leads into trackable deals',
    desc: 'Move conversations through customizable pipeline stages so your sales team always knows which deals need follow-up.',
    image: '/products/chatmate-pipelines.png',
    alt: 'ChatMate CRM Customer Pipelines screenshot',
  },
];

export const CHATMATE_FAQ_ITEMS = [
  {
    q: 'How do customers connect WhatsApp?',
    a: 'Each business connects its own Meta WhatsApp Business Account (WABA), Phone Number ID, and permanent System User access token in Settings → WhatsApp, then verifies the webhook URL in the Meta App Dashboard.',
  },
  {
    q: 'Do customers need separate hosting?',
    a: 'No. ChatMate CRM is hosted and managed by Vertexia in isolated multi-tenant workspaces, so customers do not need to provision their own servers or databases.',
  },
  {
    q: 'How do Meta messaging charges work?',
    a: 'Meta WhatsApp Cloud API conversation and template charges are billed directly by Meta to the customer’s Meta Business Account. ChatMate’s PKR 4,999 or PKR 9,999 monthly fee covers the CRM software platform only.',
  },
  {
    q: 'How does software integration work?',
    a: 'External systems such as AutoFlow CRM, POS software, or ERPs authenticate with a workspace API key to send template invoices/messages via /api/v1/messages and receive delivery or reply events through signed webhooks.',
  },
  {
    q: 'How does subscription activation work?',
    a: 'Workspaces select Starter or Business, submit payment via Bank Transfer, JazzCash, or Easypaisa with their transaction reference, and are activated for 30 days once verified by Vertexia.',
  },
  {
    q: 'Is an AI API key required?',
    a: 'No. Core CRM features (shared inbox, contacts, pipelines, broadcasts, and automations) work without AI. On the Business plan, you can optionally add your own OpenAI, Anthropic, or OpenAI-compatible API key.',
  },
];
