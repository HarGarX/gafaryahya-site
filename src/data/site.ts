export interface ContactCard {
  label: string;
  title: string;
  body: string;
  emailSubject: string;
  linkText: string;
}

export const site = {
  name: 'Gafar Yahya Abdalkreem',
  shortName: 'Gafar Yahya',
  jobTitle: 'Senior Software Engineer',
  location: 'Riyadh',
  country: 'Saudi Arabia',
  countryCode: 'SA',
  languages: 'Arabic (native), English (professional)',

  email: 'gafar.yahya.abdalkreem@gmail.com',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://linkedin.com/in/gafar-yahya',

  resumeMobile: '/resume/Gafar_Yahya_Abdalkreem_Resume_Mobile.pdf',
  resumeBackend: '/resume/Gafar_Yahya_Abdalkreem_Resume_Backend.pdf',

  domain: 'https://gafaryahya.com',
  seoTitle: 'Gafar Yahya | Senior Software Engineer, Riyadh',
  seoDescription:
    'Senior software engineer with eight years building banking, loyalty and payment apps in Riyadh, Saudi Arabia. Flutter, Node.js, TypeScript. Available for senior engineering roles.',
  ogImage: '/og-image.png',

  heroLabel: 'Senior software engineer · Riyadh',
  heroHeadline: 'Eight years building apps where',
  heroHeadlineAccent: 'money moves.',
  heroIntro:
    'I build and lead banking, loyalty and payment products used by hundreds of thousands of people, from the first line of code to the app stores. Then I stay on after launch until the numbers improve.',
  heroStampNumber: '8+',
  heroStampLabel: 'years',
  heroStampLabel2: 'in production',

  toolsPrimary:
    'Flutter and Dart for apps. Node.js and TypeScript for the systems behind them. PostgreSQL and Redis for data.',
  toolsSecondary:
    'Also used in production: Java and NestJS, Docker and Kubernetes, Splunk, Sentry and Grafana for monitoring, HyperPay and Apple Pay for payments, and the T24 core banking platform.',

  beforeAllThis: [
    '<strong>First place in Sudan</strong> at IEEEXtreme, a 24-hour global programming contest (2019). Two-time winning team at the CodeKing hackathon (2016, 2017).',
    '<strong>Top-20 startup</strong> in the Netherlands Embassy’s Orange Corner program (2021).',
    '<strong>Bachelor of Software Engineering (Honours)</strong>, Alneelain University, 2019. My final project was a security-testing tool for Scrum teams.',
    'Founding committee member of the IEEE branch at AlNeelain University, and a volunteer with Takafoul Orphan Care.',
  ],

  rightNowUpdated: 'December 2026',
  certProgress: 25,
  reading: {
    title: '[Book or paper title]',
    description: '[Author] · [why it matters to your work]',
  },
  studying: {
    title: '[Certification name]',
    description: '[Issuer] · aiming for [Month Year]',
  },

  contactCards: [
    {
      label: 'Hiring',
      title: 'Let’s talk about the role.',
      body: 'Senior engineering at a bank, fintech or retailer. I can start the conversation with a quick call.',
      emailSubject: 'About a role',
      linkText: 'Start the conversation →',
    },
    {
      label: 'Coffee',
      title: 'Let me invite you to a coffee.',
      body: 'My treat, no agenda needed. If you’re in Riyadh, or happy to chat online, I’m always up for a friendly talk about software, careers or ideas.',
      emailSubject: 'Coffee invite accepted',
      linkText: 'Accept the invite →',
    },
    {
      label: 'Rumble',
      title: 'Let’s have an ideas royal rumble.',
      body: 'You bring your wildest idea, I bring mine. We throw them all in the ring, and whichever is left standing, we build together just for fun.',
      emailSubject: 'Ideas royal rumble',
      linkText: 'Enter the ring →',
    },
  ] satisfies ContactCard[],

  contactLanguageLine:
    'I speak English and Arabic, but I listen in every language. So don’t hesitate and write to me in yours. It’s a slippery slope anyway.',
} as const;
