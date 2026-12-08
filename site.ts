export const agency = {
  name: 'Aureon',
  logo: '/brand/logo.svg',
  whiteLogo: '/brand/white.svg',
  symbol: '/brand/symbol.svg',
  whatsapp: '923354903317',
  phone: '+92 335 4903317',
  facebook: 'https://www.facebook.com/workwithaureon/',
  instagram: 'https://www.instagram.com/workwithaureon/',
  // Optional HTTPS form receiver. Must accept JSON and return 2xx only on acceptance.
  formEndpoint: ''
};

export const groups = [
  ['Growth Marketing', ['seo-services','social-media-management','performance-marketing']],
  ['Web & App Development', ['web-development','shopify-app-development']],
  ['Custom Solutions', ['crm-integration']],
  ['Company', ['about-us','faqs','case-studies','marketing-insights']]
] as const;

export const company = {
  'about-us': 'About Us', faqs: "FAQ's", 'case-studies': 'Case Studies',
  'marketing-insights': 'Marketing Insights'
};

export const questions = [
  ['Getting started','What should I include in my project brief?','Send your website or store link, the audience you want to reach, the outcome you care about and any launch deadline. If you have already tested an approach, tell us what happened.'],
  ['Getting started','Can we start with one service?','Yes. A single channel, landing page or store workflow can be the entire scope. We agree the deliverables and approval owner before work starts.'],
  ['Planning','How do you decide what to work on first?','We look at where customers drop off and how reliable the data is. We rank changes by the problem they solve, the effort involved and how we can measure the difference.'],
  ['Planning','How are timelines and budgets agreed?','We review your brief and available assets before proposing milestones, fees and any media budget. Changes to that scope come back to you for approval.'],
  ['Delivery','Who approves content and launches?','You name an approval owner. We share previews, record feedback and confirm the release plan before publishing work in your accounts.'],
  ['Delivery','What will I see in a performance report?','You receive the agreed metric, the reporting period, what changed and our proposed next test. Where tracking is incomplete we identify the gap.']
,
  ['Choosing a service','When should we look at SEO?', 'Start with search when people already look for the products or services you offer. We check which pages appear, what shoppers search for and whether the right page answers that search.'],
  ['Choosing a service','How do paid media and social content work together?', 'Organic posts help us learn which questions your audience cares about. Paid tests can compare different answers with an agreed audience and budget. We review the purchase or inquiry data before recommending more spend.'],
  ['Choosing a service','Do we need a new website or a smaller improvement?', 'We walk through a real customer journey on mobile. A confusing size guide or broken contact form may need a targeted fix. A wider rebuild makes sense when several journeys depend on the same structural change.'],
  ['Choosing a service','When is a custom Shopify app worth exploring?', 'Bring a repeatable task that costs your team time. We check whether built-in settings or an existing app already cover it, then scope custom development around the missing behaviour.']
];

/** Add only owner-approved articles and client-approved case studies. Slugs must be unique within a collection. */
export type Story = {slug:string; title:string; category:string; summary:string; image?:string; alt?:string; approved:boolean; sections:[string,string][]};
export const projects: Story[] = [];
export const articles: Story[] = [];

