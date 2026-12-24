/**
 * Scamora Quiz Question Bank
 * 20 scam-awareness questions covering UPI Fraud, Phishing, Fake Jobs,
 * OTP Theft, and Online Shopping Scams.
 */

export const quizQuestions = [
  // 1-4: UPI Fraud
  {
    id: 'q1',
    category: 'UPI Fraud',
    question:
      'When someone wants to send you money via UPI, what do you need to enter?',
    options: [
      'Your 4- or 6-digit UPI PIN',
      'Nothing — you only enter your UPI PIN to send money',
      'Your ATM card CVV and expiry date',
      'A one-time password from your email',
    ],
    correctIndex: 1,
    explanation:
      'A UPI PIN is ONLY required to authorize outgoing payments. You never need to enter a PIN or scan a QR code to receive money.',
  },
  {
    id: 'q2',
    category: 'UPI Fraud',
    question:
      'An online buyer sends you a QR code and says "Scan this to receive your ₹5,000 payment." What is this?',
    options: [
      'A standard UPI instant-receive feature',
      'A bank verification check',
      'A UPI scam designed to debit money from your account',
      'A faster way to link your bank account',
    ],
    correctIndex: 2,
    explanation:
      'Scanning a QR code and entering your UPI PIN always sends money out of your account, never into it.',
  },
  {
    id: 'q3',
    category: 'UPI Fraud',
    question:
      'You receive an unexpected UPI "Collect Request" from a handle named "Cashback-Reward@ybl". What should you do?',
    options: [
      'Approve it and enter your UPI PIN to claim the reward',
      'Decline the request and block or report the sender',
      'Forward it to your friends so they can claim it too',
      'Reply with your bank account number',
    ],
    correctIndex: 1,
    explanation:
      'Collect requests pull money from your account when approved. Always decline unknown collect requests.',
  },
  {
    id: 'q4',
    category: 'UPI Fraud',
    question:
      'If money is fraudulently debited from your UPI account, what is the fastest national helpline to call in India?',
    options: ['100', '1930', '1800-000', '1122'],
    correctIndex: 1,
    explanation:
      'Dialing 1930 (National Cybercrime Helpline) or reporting at cybercrime.gov.in immediately helps freeze the fraudster’s account.',
  },

  // 5-8: Phishing
  {
    id: 'q5',
    category: 'Phishing',
    question:
      'You receive an SMS: "Your bank account will be blocked in 2 hours. Update KYC at bit.ly/bank-kyc." What is the safest action?',
    options: [
      'Click the link immediately and log in',
      'Reply to the SMS with your customer ID',
      'Ignore the link and check your official banking app directly',
      'Forward the SMS to your family group',
    ],
    correctIndex: 2,
    explanation:
      'Banks do not send shortened links demanding urgent KYC updates. Always verify directly inside your official banking app.',
  },
  {
    id: 'q6',
    category: 'Phishing',
    question:
      'Which of the following is a classic sign of a phishing email or website?',
    options: [
      'The URL uses a lookalike domain like "paypa1-support.xyz"',
      'The page loads over HTTPS on the official company domain',
      'The email addresses you by your full registered name without links',
      'You requested the password reset yourself seconds ago',
    ],
    correctIndex: 0,
    explanation:
      'Scammers often swap letters or numbers (like "1" for "l") and use unusual domains to mimic trusted brands.',
  },
  {
    id: 'q7',
    category: 'Phishing',
    question:
      'What does "smishing" refer to in cybersecurity awareness?',
    options: [
      'Phishing attacks carried out through SMS text messages',
      'Backing up your phone contacts to the cloud',
      'Encrypting your Wi-Fi router password',
      'Reporting spam calls to your telecom provider',
    ],
    correctIndex: 0,
    explanation:
      'Smishing (SMS phishing) uses deceptive text messages with malicious links or fake helpline numbers to steal credentials.',
  },
  {
    id: 'q8',
    category: 'Phishing',
    question:
      'Why should you check the sender’s full email address rather than just the display name?',
    options: [
      'Display names can be easily faked to look like "Support Team"',
      'Email apps hide the subject line otherwise',
      'It increases your internet download speed',
      'It automatically blocks all attachments',
    ],
    correctIndex: 0,
    explanation:
      'Anyone can set a display name to "Bank Security", while the actual email domain reveals a personal or suspicious address.',
  },

  // 9-12: Fake Jobs
  {
    id: 'q9',
    category: 'Fake Jobs',
    question:
      'A recruiter on Telegram offers ₹3,000/day for liking videos, but asks for a ₹5,000 "VIP task deposit" first. What is this?',
    options: [
      'A standard corporate onboarding fee',
      'A prepaid task job scam',
      'A government-verified freelance program',
      'A normal tax deduction',
    ],
    correctIndex: 1,
    explanation:
      'Task-based job scams pay small amounts initially to build trust, then steal larger "deposits" and block withdrawals.',
  },
  {
    id: 'q10',
    category: 'Fake Jobs',
    question:
      'Which statement is true about legitimate employers?',
    options: [
      'They require a refundable security deposit before your interview',
      'They conduct interviews solely via encrypted chat without video or voice',
      'They never charge candidates money for interviews, training, or job offers',
      'They ask for your banking PIN to set up payroll',
    ],
    correctIndex: 2,
    explanation:
      'Legitimate companies pay you for work—they never ask candidates to pay fees to get hired.',
  },
  {
    id: 'q11',
    category: 'Fake Jobs',
    question:
      'You receive an offer letter from a major tech company, but the sender uses "hr.companyname@gmail.com". What should you do?',
    options: [
      'Pay the registration fee right away',
      'Send unmasked copies of your passport and bank passbook',
      'Verify the job opening on the company’s official careers website',
      'Install the APK file attached to the email',
    ],
    correctIndex: 2,
    explanation:
      'Official corporate recruiters use their company domain, not free webmail addresses. Always verify on the official careers page.',
  },
  {
    id: 'q12',
    category: 'Fake Jobs',
    question:
      'If you already paid a fake recruiter, what evidence should you preserve before reporting?',
    options: [
      'Delete the chat so they cannot contact you again',
      'Screenshots of chats, payment receipts, UPI IDs, and phone numbers',
      'Only your resume',
      'Nothing, because digital chats are not useful',
    ],
    correctIndex: 1,
    explanation:
      'Preserving transaction IDs, screenshots, and contact handles is critical for cybercrime investigators to trace the funds.',
  },

  // 13-16: OTP Theft
  {
    id: 'q13',
    category: 'OTP Theft',
    question:
      'A caller claiming to be from your bank says: "Read out the OTP you just received so I can cancel a fraudulent transaction." What happens if you share it?',
    options: [
      'The bank cancels the fraud immediately',
      'You authorize the fraudster’s transaction and lose money',
      'Your card limit is automatically doubled',
      'Your account becomes permanently immune to scams',
    ],
    correctIndex: 1,
    explanation:
      'OTPs authorize transactions or logins. Fraudsters use urgency to trick you into reading the OTP that completes their theft.',
  },
  {
    id: 'q14',
    category: 'OTP Theft',
    question:
      'A friend messages you on WhatsApp: "I accidentally sent my 6-digit login code to your number, please forward it." What is likely happening?',
    options: [
      'WhatsApp is upgrading your account',
      'An attacker is trying to hijack your WhatsApp or social account',
      'Your SIM card needs a software patch',
      'Your friend is backing up their photos',
    ],
    correctIndex: 1,
    explanation:
      'Attackers trigger a verification code to your phone and impersonate a friend to steal your account.',
  },
  {
    id: 'q15',
    category: 'OTP Theft',
    question:
      'Why should you never install remote-access apps like AnyDesk or TeamViewer at a stranger’s request?',
    options: [
      'They drain your phone battery slightly faster',
      'They let the scammer view your screen, capture OTPs, and control your banking apps',
      'They delete all your contacts automatically',
      'They disable Bluetooth permanently',
    ],
    correctIndex: 1,
    explanation:
      'Screen-sharing apps give fraudsters live visibility into incoming OTP notifications and full remote control over your device.',
  },
  {
    id: 'q16',
    category: 'OTP Theft',
    question:
      'What should you do if you suspect someone tricked you into sharing an OTP for your bank account?',
    options: [
      'Wait until the end of the month to check your statement',
      'Call your bank immediately to block cards/net-banking and report on 1930',
      'Turn off your phone for 24 hours',
      'Post the OTP on social media to warn others',
    ],
    correctIndex: 1,
    explanation:
      'Immediate bank notification freezes compromised channels and helps limit your liability under banking regulations.',
  },

  // 17-20: Online Shopping Scams
  {
    id: 'q17',
    category: 'Online Shopping',
    question:
      'A social media ad sells a flagship smartphone for ₹2,999 (90% off) and only accepts direct UPI transfer. What is the biggest red flag?',
    options: [
      'The website uses dark mode',
      'Unrealistic discount combined with no protected payment gateway',
      'The product has multiple color options',
      'Shipping takes 3 to 5 business days',
    ],
    correctIndex: 1,
    explanation:
      'Extreme discounts paired with direct personal UPI transfers (no buyer protection or COD) are hallmarks of fake shopping sites.',
  },
  {
    id: 'q18',
    category: 'Online Shopping',
    question:
      'Which payment method generally offers the strongest dispute and chargeback protection when shopping online?',
    options: [
      'Direct bank transfer to a stranger’s account',
      'Gift cards or crypto vouchers',
      'Credit card or official marketplace escrow checkout',
      'Sending cash through a courier',
    ],
    correctIndex: 2,
    explanation:
      'Credit cards and official marketplace escrow systems let you raise formal disputes if goods are never delivered.',
  },
  {
    id: 'q19',
    category: 'Online Shopping',
    question:
      'Before buying from an unfamiliar online store, what should you verify?',
    options: [
      'Only the number of likes on their social media post',
      'Domain spelling, physical address, customer support, and independent reviews',
      'Whether the site has a countdown timer',
      'Whether the seller uses a personal WhatsApp number',
    ],
    correctIndex: 1,
    explanation:
      'Checking domain authenticity, verifiable contact details, and independent third-party reviews helps spot cloned storefronts.',
  },
  {
    id: 'q20',
    category: 'Online Shopping',
    question:
      'An online seller asks you to pay an extra "customs clearance fee" via UPI after you already paid at checkout. What should you do?',
    options: [
      'Pay the extra fee quickly so the parcel arrives',
      'Refuse to pay outside the official platform and report the seller',
      'Share your debit card PIN to verify your identity',
      'Send your Aadhaar copy over WhatsApp',
    ],
    correctIndex: 1,
    explanation:
      'Demanding extra off-platform fees after checkout is a common advance-fee shopping scam. Report the listing immediately.',
  },
];

export default quizQuestions;
