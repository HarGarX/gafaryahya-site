export interface ProjectResult {
  big: string;
  small: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  num: string;
  title: string;
  org: string;
  tagline: string;
  situation: string;
  change: string;
  note: string;
  results: ProjectResult[];
  did: string[];
  role: string;
  tools: string[];
  gallery: string[];
  links: ProjectLink[];
  logo?: string;
}

export const projects: Project[] = [
  {
    id: 'albil',
    num: '01',
    title: 'AlBiladverse',
    org: 'Bank Albilad · 2025 to now',
    logo: '/logos/bank-albilad.webp',
    tagline: 'A banking app for children under 13',
    situation:
      'The project had stalled. I took it over, rebuilt the server side so it could grow, and now lead the work with the vendor and the bank’s own teams, within the bank’s compliance rules.',
    change:
      'Requests from the app to the bank’s core system got 30 % faster at the median. Monthly active users grew 45 % in the first release cycle, because we tracked where children dropped off and fixed those moments.',
    note: 'About 10K users so far, invited from Albilad’s 2M+ mobile banking customers.',
    results: [
      { big: '30%', small: 'faster requests from app to core banking system (median)' },
      { big: '+45%', small: 'monthly active users in the first release cycle' },
      { big: '~10K', small: 'users, onboarded from 2M+ banking customers' },
    ],
    did: [
      'Took over a stalled digital banking project and redesigned its Express.js backend API for scale, together with the solution architect.',
      'Led development with the vendor on selected parts of the app, including the in-app metaverse, a virtual game that engages children.',
      'Integrated the app with the bank’s internal APIs, T24 core banking and API Connect.',
      'Cut median end-to-end response time by 30 % across the app, backend, middleware and banking platform, by redesigning backend and client code paths and adding caching.',
      'Designed database indexing, read/write replication and sharding for scale, and enforced database standards for the bank’s compliance and regulatory requirements.',
      'Run the services on OpenShift and Kubernetes and monitor them with Splunk and AppDynamics.',
      'Ran brainstorming sessions with business stakeholders to turn an engagement goal into feasible features, and added metrics to every change so the business can track results.',
    ],
    role: 'Senior Software Engineer. I lead development and coordinate rollouts with the vendor and the bank’s core-banking teams.',
    tools: ['Flutter', 'Express.js', 'OpenShift', 'Kubernetes', 'Splunk', 'AppDynamics', 'T24', 'API Connect'],
    gallery: ['/projects/albil/screen-1.jpg', '/projects/albil/screen-2.jpg', '/projects/albil/screen-3.jpg'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/sa/app/albiladverse/id6504278462' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.albilad.albiladverse' },
      { label: 'Bank Albilad Kids', url: 'https://www.bankalbilad.com.sa/en/about/social-responsibility/Pages/kids-center.aspx' },
    ],
  },
  {
    id: 'iktissab',
    num: '02',
    title: 'Iktissab',
    org: 'Al-Othaim Markets · 2023 to 2025',
    logo: '/logos/al-othaim.webp',
    tagline: 'The loyalty app of a major retailer',
    situation:
      'An older app was holding the business back. I led a two-developer team that rebuilt it in Flutter, with a structure designed to keep growing.',
    change:
      'We put the prepaid-card purchase inside the app and made paying quick, including Apple Pay through HyperPay. Sales of that product rose 70 % in six months.',
    note: 'The app now serves about 650K people. I also set up automated release builds and crash and usage tracking.',
    results: [
      { big: '~650K', small: 'people use the rebuilt app' },
      { big: '+70%', small: 'prepaid-card sales in six months' },
    ],
    did: [
      'Led the rebuild of the Iktissab app from Ionic to Flutter with a two-developer team, redesigning the architecture for scalability.',
      'Integrated the prepaid-card (voucher) product into the app and streamlined the purchase journey around online payments.',
      'Added online payments through the HyperPay API, with a focus on Apple Pay, across web and mobile.',
      'Built a CI/CD pipeline with CodeMagic for mobile builds and releases.',
      'Deployed analytics and Crashlytics to find user pain points and improve responsiveness and performance.',
      'Wrote stored procedures and triggers for reporting, backups and data correlation, and used database logs and internal search tools to investigate issues.',
      'Supported the web team on Ionic and Angular integrations so mobile and web stayed consistent.',
    ],
    role: 'Senior Software Engineer. I led the rebuild with a team of two developers.',
    tools: ['Flutter', 'HyperPay', 'Apple Pay', 'CodeMagic', 'Firebase Analytics', 'Crashlytics', 'SQL'],
    gallery: ['/projects/iktissab/screen-1.jpg', '/projects/iktissab/screen-2.jpg', '/projects/iktissab/screen-3.jpg'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.othaim.Iktissab' },
      { label: 'Iktissab Web', url: 'https://iktissab.othaimmarkets.com/' },
      { label: 'Al-Othaim Markets', url: 'https://www.othaimmarkets.com/en' },
    ],
  },
  {
    id: 'laps',
    num: '03',
    title: 'A subscription business, automated',
    org: 'Disruptive Laps, Toronto (remote) · 2021 to 2023',
    logo: '/logos/disruptive-laps.webp',
    tagline: 'From spreadsheets and phone calls to a platform',
    situation:
      'Subscriptions ran on spreadsheets and phone calls, which meant slow work and missed or doubled deliveries.',
    change:
      'I built the platform and the mobile app that replaced it, with recurring billing and a tool for the call-center team. Work that took about two weeks now finishes in hours, saving roughly 2,000 hours a month.',
    note: '16,000+ monthly subscribers and over 500K transactions run through it.',
    results: [
      { big: '16,000+', small: 'monthly active subscribers' },
      { big: '500K+', small: 'combined transactions' },
      { big: '~2,000 h', small: 'of manual work saved per month' },
    ],
    did: [
      'Replaced a manual Excel and phone-based process with a fully automated subscription platform, built with Node.js, Express.js, PostgreSQL, Redis and a Bull queue.',
      'Integrated Recharge Payments and Shopify for recurring billing, and built an internal call-center tool, transaction history, cancellation management and per-user order history.',
      'Fixed missed and over-delivered orders by improving delivery accuracy.',
      'Optimized the database schema and designed replication and sharding to cut load times and handle high volume.',
      'Used webhooks to keep payment records in sync with internal systems in real time.',
      'Set up monitoring with Sentry, Morgan logs, Grafana and Uptime Kuma, and wrote unit, integration and regression tests for the API.',
      'Built the companion mobile app for subscriptions, session access and podcast streaming with the business team.',
    ],
    role: 'Senior Software Engineer, remote. Part-time at first, then full-time.',
    tools: ['Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'Bull', 'Recharge', 'Shopify', 'Sentry', 'Grafana', 'DigitalOcean'],
    gallery: ['/projects/laps/screen-1.jpg', '/projects/laps/screen-2.jpg', '/projects/laps/screen-3.jpg'],
    links: [
      { label: 'Noor Kids', url: 'https://noorkids.com/' },
    ],
  },
  {
    id: 'jwava',
    num: '04',
    title: 'Tools for restaurants and shops',
    org: 'Jwava Technologies · 2022 to 2023',
    logo: '/logos/jwava.webp',
    tagline: 'The systems behind three production apps',
    situation: 'Three production apps needed a dependable engine underneath.',
    change:
      'I built the system behind a cashier app that handles live payments, a business app for staff, stock and expenses, and a kitchen display that speeds up orders.',
    note: 'Handles real-time transactions and several third-party payment gateways.',
    results: [{ big: '3', small: 'production Flutter apps supported by the backend' }],
    did: [
      'Built NestJS services for users, vendors and employees, alongside a Java core platform.',
      'Designed the backend for a cashier app used across restaurants and retail, with real-time transactions and third-party payment gateways.',
      'Developed backend services for a business app that manages employees, inventory and expenses.',
      'Designed the backend for a kitchen display system that streamlines order processing in commercial kitchens.',
      'Built and maintained REST APIs and managed Redis and AWS infrastructure for high-throughput processing.',
      'Practiced test-driven development and added Elasticsearch and telemetry for search and monitoring.',
    ],
    role: 'Senior Software Engineer, owning the backend architecture.',
    tools: ['NestJS', 'Java', 'Redis', 'AWS', 'Elasticsearch', 'REST APIs'],
    gallery: ['/projects/jwava/screen-1.jpg', '/projects/jwava/screen-2.jpg'],
    links: [
      { label: 'Jwava', url: 'https://jwava.com/' },
    ],
  },
  {
    id: 'maxpay',
    num: '05',
    title: 'MAX Pay',
    org: 'Maxnet Digital Services, Khartoum · 2019 to 2021',
    logo: '/logos/maxnet.webp',
    tagline: 'A payment app built from phone to server',
    situation:
      'A payment app built end to end: Flutter on the phone and Java Spring Boot behind it.',
    change:
      'Alongside it, I developed and maintained the online payment systems of Sudan’s largest internet provider, making them more reliable and cutting processing delays. Automated builds sped up every release.',
    note: 'Payments have been the thread running through my work ever since.',
    results: [],
    did: [
      'Built MAX Pay, a payment application, with Flutter for mobile and Java Spring Boot for the backend.',
      'Developed and maintained online payment systems for Sudan’s largest internet provider, improving reliability and reducing processing delays.',
      'Used CodeMagic and Azure DevOps to streamline development and shorten release cycles.',
    ],
    role: 'Software Engineer, working on both the app and the server.',
    tools: ['Flutter', 'Java Spring Boot', 'CodeMagic', 'Azure DevOps'],
    gallery: ['/projects/maxpay/screen-1.jpg'],
    links: [
      { label: 'Maxnet', url: 'https://www.maxnet-sd.com/' },
    ],
  },
  {
    id: 'yalla',
    num: '06',
    title: 'Yalla-Wash and Smart EPay Pro',
    org: 'Altkamul Altigania, Khartoum · 2018 to 2019',
    logo: '/logos/altkamul.webp',
    tagline: 'First apps in the stores, first card readers',
    situation:
      'My first professional role, where I shipped a consumer app and learned how software meets hardware at the till.',
    change:
      'I took Yalla-Wash live on Google Play and the App Store, and built a point-of-sale system that tracks device status and reports on operations.',
    note: 'Also built the front end of a device-management web app for controlling devices remotely.',
    results: [{ big: '2', small: 'app stores: Google Play and the App Store' }],
    did: [
      'Shipped the Yalla-Wash mobile app to Google Play and the App Store.',
      'Built the front end of a Mobile Device Management web application in Angular, for remote device control.',
      'Developed Smart EPay Pro, a POS management system that controls device status and availability and produces operational reports.',
      'Integrated hardware and payment systems using Socket.io, SunmiSDK and VerifoneSDK.',
    ],
    role: 'Software Engineer.',
    tools: ['Mobile apps', 'Angular', 'Socket.io', 'SunmiSDK', 'VerifoneSDK'],
    gallery: ['/projects/yalla/screen-1.jpg', '/projects/yalla/screen-2.jpg', '/projects/yalla/screen-3.jpg'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.altkamul.yallawash' },
      { label: 'Altkamul', url: 'https://www.altkamul.com/' },
    ],
  },
];
