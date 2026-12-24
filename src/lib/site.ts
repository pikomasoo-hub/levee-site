export const site = {
  name: 'Levee',
  legalName: 'Dunes Pathway Inc',
  founder: 'Honour Chichebem Oparaoha',
  tagline: 'The operating layer for small businesses in Nigeria.',
  description:
    'Levee is a platform where Nigerian businesses register, publish a verified profile, accept bank-transfer payments and manage their monthly subscription, referrals and customer enquiries from one Android app and web console.',
  shortDescription:
    'Levee helps Nigerian businesses get listed, accept bank-transfer payments and run their subscription, referrals and customer support in one place.',
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    'http://localhost:3001'
  ).replace(/\/$/, ''),
  appUrl: 'https://levee-brown.vercel.app',
  apkUrl: process.env.NEXT_PUBLIC_APK_URL || '/downloads/levee.apk',
  email: 'oprahhonourbui@gmail.com',
  locale: 'en_NG',
  language: 'en',
  colors: { ink: '#131713', paper: '#f5f2ea', accent: '#1d4d3a', gold: '#a4712a' },
  social: [] as { label: string; href: string }[],
  founded: '2025',
  license: 'MIT (website source)',
  version: '1.0',
} as const;

export const navigation = [
  { label: 'Product', href: '/product' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Open source', href: '/open-source' },
  { label: 'Knowledge', href: '/knowledge' },
  { label: 'Articles', href: '/blog' },
  { label: 'Company', href: '/about' },
];

export const features = [
  {
    id: 'business-profile',
    name: 'Business registration and profile',
    summary: 'Register a business and publish a structured profile with category, description, location and contact details.',
    detail:
      'Every Levee business starts with a profile. Owners enter the information customers need to find and trust them: business name, category, a short description and contact details. Levee stores the profile once and uses it across the app listing, payments and support records.',
    points: ['Category-based discovery', 'Owner-controlled business details', 'One profile for all Levee services'],
  },
  {
    id: 'payment-details',
    name: 'Bank-transfer payment details',
    summary: 'Publish your bank account details so customers can pay by transfer and confirm in the app.',
    detail:
      'Levee is built around bank transfer, the most common payment habit for Nigerian customers. A business saves its bank name, account name and account number. When those details are saved, customers see them in the Levee app straight away and can mark a payment as made. The business confirms receipt from its side, so every payment has a clear state.',
    points: ['Saved bank account shown to customers', 'Customer "I have paid" confirmation', 'Payment records with reference and status'],
  },
  {
    id: 'subscription',
    name: 'Monthly subscription and billing',
    summary: 'One simple plan billed monthly in naira through Paystack, with payment status visible to the owner.',
    detail:
      'Levee runs a single monthly plan. Price is set by the platform and shown before payment. Payments are processed by Paystack, and each paid period has a start and end date. The admin console tracks active, cancelled and expired subscriptions and records every payment against the business and reference.',
    points: ['One plan, one monthly price in naira', 'Paystack checkout', 'Clear period end dates and payment history'],
  },
  {
    id: 'promo-codes',
    name: 'Promo codes and discounts',
    summary: 'Create fixed-naira or percentage discounts with optional limits and expiry dates.',
    detail:
      'Businesses can be offered a fixed amount off or a percentage discount through promo codes. Each code can have a maximum number of uses and an expiry date. Codes are managed from the admin console and can be switched on or off without a code release.',
    points: ['Fixed naira or percent off', 'Optional use limit', 'Optional expiry date'],
  },
  {
    id: 'referrals',
    name: 'Referral programme',
    summary: 'Reward people who bring paying businesses to Levee.',
    detail:
      'Levee includes a referral programme. A referrer earns a reward — a percentage of the referred business\'s first payment — after that payment is confirmed. Levee keeps a ledger of referrals, payment status and payout state, and the admin marks payouts as paid after sending them.',
    points: ['Reward on the first confirmed payment', 'Referral ledger with payout state', 'Manual payout marking for control'],
  },
  {
    id: 'announcements',
    name: 'In-app announcements',
    summary: 'Send maintenance, feature and service messages straight to the Levee app.',
    detail:
      'Platform announcements are written in the admin console, addressed to an audience (everyone with a Levee account, or a narrower group) and published into the app. Messages can be drafted, scheduled for a time, or sent immediately, and the dashboard keeps a record of what was sent and when.',
    points: ['Audience targeting', 'Draft, schedule or publish', 'Delivery record'],
  },
  {
    id: 'support',
    name: 'Support requests',
    summary: 'Help requests from business owners and staff land in one queue.',
    detail:
      'When a business owner or staff member needs help, the request is recorded and visible to the Levee team in the admin console. Support and platform administration run in the same system as businesses and payments, so an issue can be answered with the account context to hand.',
    points: ['One shared queue for owner and staff requests', 'Linked to the business record', 'Status tracking to closed'],
  },
  {
    id: 'admin-console',
    name: 'Operator console',
    summary: 'A secure web console for the team that runs Levee.',
    detail:
      'The Levee Admin console gives the operator a single view of registered businesses, newest sign-ups, businesses by category, payments, subscriptions, promo codes, referrals, announcements, support and platform settings. Access is limited to platform administrators, and admin roles are managed inside the console.',
    points: ['Business and category overview', 'Payment and subscription records', 'Admin roles and platform settings'],
  },
];

export const platforms = [
  { name: 'Android app', detail: 'The Levee app for business owners, distributed as an Android package (APK).', status: 'Available' },
  { name: 'Web admin console', detail: 'Browser-based operator console for Levee staff and platform administrators.', status: 'Available' },
  { name: 'Web', detail: 'This product and information site, with documentation and downloads.', status: 'Available' },
  { name: 'iOS app', detail: 'No iOS build is published. Nothing here should be read as an iOS offering.', status: 'Not available' },
];

export const pricing = {
  planName: 'Levee Business',
  cadence: 'Monthly',
  currency: 'NGN',
  note: 'The plan price is set by Levee and shown in the app before you pay. Billing is handled by Paystack. There are no setup fees and no long contract.',
  included: [
    'Business profile listed in the Levee app',
    'Category-based discovery',
    'Bank-transfer details shown to customers',
    'Monthly subscription with a clear period end date',
    'In-app announcements and release updates',
    'Access to Levee support',
  ],
  notIncluded: [
    'Card or online checkout for your customers (Levee handles bank-transfer details, not a payment gateway for your business)',
    'A guaranteed number of views, customers or sales',
  ],
  discount: 'Promo codes can reduce the monthly price, and the referral programme pays a share of a referred business\'s first payment.',
};

export const limitations = [
  { title: 'Payments are by bank transfer', detail: 'Levee shows the business\'s bank details and records a customer\'s confirmation. It does not hold customer funds and does not process card payments on behalf of the business.' },
  { title: 'Android first', detail: 'The owner app is an Android APK. There is no iOS app and no public app-store listing at this time.' },
  { title: 'Nigeria focused', detail: 'Pricing is in naira and billing uses Paystack. Bank details are for Nigerian bank accounts.' },
  { title: 'Manual payout marking', detail: 'Referral payouts are sent by the Levee team and marked as paid in the console. They are not automated.' },
  { title: 'Price changes', detail: 'The single plan price can change for new payments. A change does not alter a paid period that is already running.' },
];

export const roadmap = [
  { title: 'Card and wallet payments', detail: 'We are not shipping this today. Levee currently records bank-transfer payments only.' },
  { title: 'Richer business pages', detail: 'More ways to present a business inside the app are under review.' },
  { title: 'Self-service exports', detail: 'Business owners currently request records through support.' },
];

export const faqs = [
  {
    q: 'What is Levee?',
    a: 'Levee is a platform for Nigerian businesses. A business registers, publishes its profile and bank details, and gets discovered in the Levee Android app. Levee also handles the monthly subscription, promo codes, a referral programme, announcements and support in one web console.',
  },
  {
    q: 'Who is Levee for?',
    a: 'Small and medium businesses in Nigeria that take bank transfers and want a simple, credible online presence — restaurants, salons, shops, repairs, professional services and similar businesses.',
  },
  {
    q: 'Who builds Levee?',
    a: 'Levee is built and operated by Dunes Pathway Inc. The founder is Honour Chichebem Oparaoha.',
  },
  {
    q: 'How much does Levee cost?',
    a: 'Levee has one monthly plan priced in naira. The current price is shown in the app before payment, and billing runs through Paystack. Promo codes can reduce it.',
  },
  {
    q: 'How do I pay for Levee?',
    a: 'Payment is handled by Paystack at checkout. Your paid period has a start and end date, visible in the app and in the admin console.',
  },
  {
    q: 'How do customers pay my business?',
    a: 'You save your bank name, account name and account number. Customers see those details in the Levee app, make a transfer to you and confirm it in the app. You confirm receipt. Levee does not hold your money.',
  },
  {
    q: 'How do I get the Levee app?',
    a: 'Download the Android APK from the Levee download page. After installing, sign in with your Levee account or register a business.',
  },
  {
    q: 'Does Levee have an iOS app?',
    a: 'No. The owner app is Android only. The admin console runs in a web browser.',
  },
  {
    q: 'How does the referral programme work?',
    a: 'A referrer earns a percentage of a referred business\'s first confirmed payment. The reward is recorded in the console and paid out by the Levee team, who then mark it as paid.',
  },
  {
    q: 'Are promo codes supported?',
    a: 'Yes. Promo codes can be a fixed naira amount or a percentage, optionally limited by number of uses and an expiry date. They are managed by Levee in the admin console.',
  },
  {
    q: 'Is my data private?',
    a: 'Your account, business records, payments and support messages are private and are not published on this website. Only public product information is indexed by search engines. See the Privacy Policy for details.',
  },
  {
    q: 'Is Levee open source?',
    a: 'The source code for this website and its growth console is released under the MIT licence. The Levee product application is proprietary. See the Open Source page.',
  },
];

export const market = {
  title: 'The opportunity',
  summary:
    'Nigeria has one of the largest communities of micro, small and medium businesses in the world, and most of them still transact by bank transfer rather than card. Levee is built for that reality: a simple, low-cost digital home for a business that needs to be found, trusted and paid.',
  assumptions: [
    { label: 'Addressable base', value: '39.65 million MSMEs in Nigeria', source: 'SMEDAN / NBS National Survey of Micro, Small and Medium Enterprises (2021)' },
    { label: 'Dominant payment habit', value: 'Bank transfer', source: 'Observed in Levee\'s own payment flow design' },
    { label: 'Monetisation', value: 'One monthly subscription in NGN, plus optional promo pricing', source: 'Levee pricing model' },
  ],
  note: 'These figures size the market. They are not forecasts, valuations or revenue claims. Any forward-looking value depends on adoption, pricing and retention, which are not guaranteed.',
};
