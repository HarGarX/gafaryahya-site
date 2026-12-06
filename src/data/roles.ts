export interface Role {
  dates: string;
  org: string;
  role: string;
  line: string;
  logo?: string;
}

export const roles: Role[] = [
  {
    dates: 'Mar 2025 to now',
    org: 'Bank Albilad',
    role: 'Senior Software Engineer · Riyadh',
    line: 'Lead AlBiladverse, the bank’s app for children under 13. Took over a stalled project and made it 30 % faster.',
    logo: '/logos/bank-albilad.webp',
  },
  {
    dates: 'May 2023 to Mar 2025',
    org: 'Al-Othaim Markets',
    role: 'Senior Software Engineer · Riyadh',
    line: 'Rebuilt the Iktissab loyalty app for about 650K users and lifted prepaid-card sales by 70 %.',
    logo: '/logos/al-othaim.webp',
  },
  {
    dates: 'May 2022 to May 2023',
    org: 'Jwava Technologies',
    role: 'Senior Software Engineer · Riyadh',
    line: 'Built the systems behind a cashier app, a business management app and a kitchen display.',
    logo: '/logos/jwava.webp',
  },
  {
    dates: 'Feb 2021 to May 2023',
    org: 'Disruptive Laps',
    role: 'Senior Software Engineer · Toronto, remote',
    line: 'Automated a subscription business for 16,000+ subscribers, saving about 2,000 hours a month.',
    logo: '/logos/disruptive-laps.webp',
  },
  {
    dates: 'Mar 2019 to Jan 2021',
    org: 'Maxnet Digital Services',
    role: 'Software Engineer · Khartoum',
    line: 'Built MAX Pay and the online payment systems of Sudan’s largest internet provider.',
    logo: '/logos/maxnet.webp',
  },
  {
    dates: 'Jan 2018 to Feb 2019',
    org: 'Altkamul Altigania',
    role: 'Software Engineer · Khartoum',
    line: 'Shipped the Yalla-Wash app to both app stores and built a point-of-sale system with card-reader integrations.',
    logo: '/logos/altkamul.webp',
  },
];
