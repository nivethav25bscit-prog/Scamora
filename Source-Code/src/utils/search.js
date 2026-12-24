import scamCategories from '../data/scamCategories.js';

export const EDUCATIONAL_RESOURCES = [
  {
    id: 'res-rights',
    title: 'Digital Safety Rights & Responsibilities',
    description:
      'Consumer rights, privacy responsibilities, safe online practices, and scam response steps.',
    keywords: ['rights', 'privacy', 'legal', 'duties', 'responsibilities', 'consumer'],
    icon: '⚖️',
    route: 'Rights',
  },
  {
    id: 'res-examples',
    title: 'Real-Life Scam Examples',
    description:
      'Educational examples of fake KYC SMS, task job offers, courier links, and UPI QR traps.',
    keywords: ['examples', 'sms', 'job', 'link', 'qr', 'kyc', 'red flags'],
    icon: '🔍',
    route: 'ScamExamples',
  },
  {
    id: 'res-checker',
    title: 'Suspicious Message Checker',
    description:
      'Analyze suspicious SMS messages, emails, or links for common rule-based warning signs.',
    keywords: ['checker', 'analyze', 'message', 'email', 'url', 'link', 'sms'],
    icon: '🛡️',
    route: 'MessageChecker',
  },
  {
    id: 'res-quiz',
    title: 'Scam Awareness Quiz',
    description:
      '20 multiple-choice questions on UPI fraud, phishing, fake jobs, OTP theft, and shopping scams.',
    keywords: ['quiz', 'test', 'questions', 'score', 'practice'],
    icon: '🧠',
    route: 'Quiz',
  },
  {
    id: 'res-emergency',
    title: 'Emergency Assistance & Helpline 1930',
    description:
      'Immediate steps for financial fraud, account compromise, identity theft, and cybercrime.gov.in.',
    keywords: ['emergency', '1930', 'helpline', 'report', 'cybercrime', 'fraud', 'bank'],
    icon: '🚨',
    route: 'Emergency',
  },
  {
    id: 'res-safety-hub',
    title: 'Trusted Safety Resources & Portals',
    description:
      'Official reporting portals (1930, Sanchar Saathi, RBI Sachet, CERT-In) and safety rules.',
    keywords: ['resources', 'portal', 'rbi', 'cert-in', 'sanchar', 'guidelines', 'links'],
    icon: '📘',
    route: 'Resources',
  },
];

export function searchCategoriesAndResources(rawQuery) {
  const query = (rawQuery || '').trim().toLowerCase();

  if (!query) {
    return {
      categories: scamCategories,
      resources: [],
    };
  }

  const categories = scamCategories.filter((item) => {
    const haystack = [
      item.title,
      item.description,
      item.warningLevel,
      item.meaning,
      item.legalTip,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  const resources = EDUCATIONAL_RESOURCES.filter((res) => {
    const haystack = [res.title, res.description, ...(res.keywords || [])]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  return {
    categories,
    resources,
  };
}
