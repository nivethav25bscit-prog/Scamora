import { colors } from '../theme/theme';

export const WARNING_LEVELS = {
  CRITICAL: 'Critical',
  HIGH: 'High',
  MODERATE: 'Moderate',
};

export const scamCategories = [
  {
    id: 'online-shopping',
    title: 'Online Shopping Scams',
    description:
      'Fake e-commerce stores, counterfeit listings, and advance-payment traps offering unrealistic discounts.',
    icon: '🛒',
    warningLevel: WARNING_LEVELS.HIGH,
    warningColor: colors.warningYellow,
    examples: [
      'Cloned shopping websites with 80–90% off deals',
      'Sellers demanding direct bank/UPI transfer outside the platform',
    ],
    legalTip:
      'Under consumer protection laws, you have the right to verified seller details and dispute unauthorized charges.',
  },
  {
    id: 'upi',
    title: 'UPI Scams',
    description:
      'Fraudulent collect requests, fake QR codes, and screen-sharing tricks that drain linked bank accounts.',
    icon: '📲',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    examples: [
      'Scanning a QR code or entering your UPI PIN to "receive" money',
      'Fake customer care asking you to install remote-access apps',
    ],
    legalTip:
      'You never need to enter a UPI PIN to receive funds. Report unauthorized UPI debits to your bank and 1930 immediately.',
  },
  {
    id: 'phishing',
    title: 'Phishing Scams',
    description:
      'Deceptive emails, SMS (smishing), or links impersonating banks, couriers, or government portals to steal credentials.',
    icon: '🎣',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    examples: [
      'Urgent KYC suspension SMS with a shortened login link',
      'Fake parcel delivery fee pages asking for card details',
    ],
    legalTip:
      'Verify official domain URLs independently; phishing is punishable under cybercrime and IT fraud statutes.',
  },
  {
    id: 'job',
    title: 'Job Scams',
    description:
      'Fake work-from-home offers, task-based prepaid schemes, and recruiters charging upfront registration or training fees.',
    icon: '💼',
    warningLevel: WARNING_LEVELS.HIGH,
    warningColor: colors.warningYellow,
    examples: [
      'Pay-per-like or review tasks that require escalating deposits',
      'Fake offer letters asking for security deposits or passport copies',
    ],
    legalTip:
      'Legitimate employers do not charge fees for interviews or job offers. Preserve chat logs and payment receipts.',
  },
  {
    id: 'investment',
    title: 'Investment Scams',
    description:
      'Unregistered trading apps, Ponzi schemes, and crypto groups promising guaranteed high returns with zero risk.',
    icon: '📈',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    examples: [
      'Telegram/WhatsApp stock tips with fake profit dashboards',
      'Blocked withdrawals unless "tax" or "unlock" fees are paid',
    ],
    legalTip:
      'Always verify investment platforms with your national securities regulator before transferring funds.',
  },
  {
    id: 'lottery',
    title: 'Lottery & Prize Scams',
    description:
      'Unsolicited messages claiming you won a lottery, giveaway, or sweepstakes and demanding processing taxes upfront.',
    icon: '🎟️',
    warningLevel: WARNING_LEVELS.MODERATE,
    warningColor: colors.neonCyan,
    examples: [
      'Unexpected international lottery or Lucky Draw SMS',
      'Requests for gift cards or processing fees to claim a prize',
    ],
    legalTip:
      'A genuine prize never requires advance payment. Do not share bank or ID details with unknown senders.',
  },
  {
    id: 'social-media',
    title: 'Social Media Scams',
    description:
      'Impersonated friend accounts, hacked profiles, fake charity appeals, and romance or extortion traps.',
    icon: '💬',
    warningLevel: WARNING_LEVELS.HIGH,
    warningColor: colors.warningYellow,
    examples: [
      'Cloned profile of a friend asking for urgent emergency money',
      'Fake verified giveaway links stealing account credentials',
    ],
    legalTip:
      'Enable two-factor authentication and verify money requests via a separate voice call before sending funds.',
  },
  {
    id: 'banking',
    title: 'Banking & Card Scams',
    description:
      'Vishing calls from fake bank officers asking for CVV, OTP, or card PINs to "block" or "upgrade" your account.',
    icon: '🏦',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    examples: [
      'Caller claiming your credit card reward points are expiring',
      'Fake loan approval calls requesting advance processing charges',
    ],
    legalTip:
      'Banks never ask for OTPs, PINs, or CVVs. Promptly reporting unauthorized transactions limits your liability.',
  },
  {
    id: 'identity-theft',
    title: 'Identity Theft Scams',
    description:
      'Unauthorized use of your Aadhaar, PAN, SSN, passport, or biometrics to open loans, SIM cards, or fraudulent accounts.',
    icon: '🪪',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    examples: [
      'Sharing unmasked ID photos on untrusted loan or rental apps',
      'Fraudulent SIM swap or unauthorized credit inquiries in your name',
    ],
    legalTip:
      'Lock your biometrics when unused, monitor credit reports regularly, and file a cybercrime report on misuse.',
  },
];

export default scamCategories;
