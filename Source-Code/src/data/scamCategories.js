import { colors } from '../theme/theme.js';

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
    meaning:
      'Online shopping scams occur when fraudsters set up fake storefronts, cloned marketplace listings, or deceptive social media ads to collect payments for goods that are never delivered or are counterfeit.',
    howItWorks: [
      'Scammers run sponsored ads or cloned websites showing trending electronics or branded goods at 70–90% discounts.',
      'Buyers are pressured with countdown timers or "limited stock" alerts to pay via direct UPI/bank transfer instead of protected escrow.',
      'After payment, the seller sends a fake tracking link, blocks the buyer, or ships an empty/worthless parcel.',
    ],
    warningSigns: [
      'Prices far below market value on newly created or misspelled domains.',
      'No verified physical address, customer care number, or return policy.',
      'Seller insists on advance UPI/wallet transfer or disables Cash on Delivery.',
    ],
    preventionMethods: [
      'Shop only on established platforms or verify the exact HTTPS domain spelling.',
      'Use credit cards or official platform payment gateways that support chargebacks.',
      'Check independent reviews and domain age before ordering from an unfamiliar store.',
    ],
    practicalExample:
      'A user clicks a social media ad for wireless earbuds priced at ₹499 (regularly ₹8,999). The checkout page only accepts direct UPI transfer to a personal ID. After paying, the website disappears and no tracking update ever arrives.',
    legalTip:
      'Under consumer protection laws, you have the right to verified seller details and to dispute unauthorized or fraudulent charges with your bank.',
  },
  {
    id: 'upi',
    title: 'UPI Scams',
    description:
      'Fraudulent collect requests, fake QR codes, and screen-sharing tricks that drain linked bank accounts.',
    icon: '📲',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    meaning:
      'UPI scams exploit real-time Unified Payments Interface transactions by tricking victims into authorizing outgoing payments or revealing their UPI PIN under the false pretense of receiving money.',
    howItWorks: [
      'A fraudster poses as an online buyer, customer care agent, or cashback representative.',
      'They send a UPI "Collect Request" or QR code claiming you must scan and enter your PIN to receive a refund or payment.',
      'Entering the UPI PIN actually debits your bank account instantly.',
    ],
    warningSigns: [
      'Someone asks you to scan a QR code or enter your UPI PIN to receive money.',
      'Requests to install screen-sharing apps (AnyDesk, TeamViewer) for "KYC" or "refunds".',
      'Urgent collect requests from unknown UPI handles with misleading names like "Refund-Support".',
    ],
    preventionMethods: [
      'Remember: a UPI PIN is ONLY required to send money, never to receive it.',
      'Decline unknown collect requests immediately and block the sender.',
      'Never share your screen or OTPs while banking or payment apps are open.',
    ],
    practicalExample:
      'A seller lists a used sofa online. A "buyer" offers to pay ₹12,000 immediately and sends a QR code saying "Scan and enter PIN to accept ₹12,000." The seller enters their PIN and ₹12,000 is deducted instead of credited.',
    legalTip:
      'Report unauthorized UPI debits to your bank and call the National Cybercrime Helpline (1930) within the golden hour to freeze recipient accounts.',
  },
  {
    id: 'phishing',
    title: 'Phishing Scams',
    description:
      'Deceptive emails, SMS (smishing), or links impersonating banks, couriers, or government portals to steal credentials.',
    icon: '🎣',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    meaning:
      'Phishing is a social-engineering attack where scammers impersonate trusted institutions via email, SMS, or messaging apps to steal login passwords, card numbers, or OTPs.',
    howItWorks: [
      'Victims receive an urgent message warning of account suspension, unpaid traffic fines, or failed parcel delivery.',
      'The message contains a lookalike link leading to a fake login or payment page.',
      'Once credentials or OTPs are entered, attackers log into the real account and drain funds.',
    ],
    warningSigns: [
      'Shortened URLs or lookalike domains (e.g., "sbi-kyc-update.xyz" instead of official bank domains).',
      'Urgent threats of account closure within 24 hours.',
      'Generic greetings, spelling mistakes, or requests for sensitive PINs/CVVs.',
    ],
    preventionMethods: [
      'Never click links in unsolicited SMS or emails; open the official app or type the URL manually.',
      'Check the sender address and full domain name carefully.',
      'Enable multi-factor authentication (MFA) on banking and email accounts.',
    ],
    practicalExample:
      'An SMS reads: "Your bank account will be blocked today. Update KYC immediately at bit.ly/kyc-verify." Clicking it opens a fake bank login page that captures the user’s net-banking password and OTP.',
    legalTip:
      'Phishing and electronic impersonation are punishable offenses under cybercrime and IT fraud statutes; preserve the SMS/email headers as evidence.',
  },
  {
    id: 'job',
    title: 'Job Scams',
    description:
      'Fake work-from-home offers, task-based prepaid schemes, and recruiters charging upfront registration or training fees.',
    icon: '💼',
    warningLevel: WARNING_LEVELS.HIGH,
    warningColor: colors.warningYellow,
    meaning:
      'Job scams target job seekers with fake remote roles, part-time "task" earnings, or fraudulent corporate offer letters designed to extract upfront fees or personal identity documents.',
    howItWorks: [
      'Scammers contact victims via messaging apps offering high daily pay for simple tasks like liking videos or rating hotels.',
      'They pay a small initial amount (e.g., ₹200) to build trust, then require "prepaid merchant tasks" or security deposits to unlock larger payouts.',
      'Once large deposits are made, the platform freezes withdrawals and demands more fees.',
    ],
    warningSigns: [
      'Guaranteed high income for minimal effort with no formal interview.',
      'Requests for registration, training, laptop, or "task upgrade" deposits.',
      'Recruiters communicating only on Telegram/WhatsApp using free email domains.',
    ],
    preventionMethods: [
      'Never pay money to get a job or unlock earned wages.',
      'Verify job openings on the company’s official careers page.',
      'Avoid sharing unmasked bank or national ID documents before verifying the employer.',
    ],
    practicalExample:
      'A student receives a WhatsApp message offering ₹3,000/day for rating products. After earning ₹300 on day one, they are added to a Telegram group requiring a ₹10,000 "VIP task deposit" which is never returned.',
    legalTip:
      'Legitimate employers do not charge fees for interviews or job offers. Save chat logs, Telegram handles, and payment receipts for cybercrime reporting.',
  },
  {
    id: 'investment',
    title: 'Investment Scams',
    description:
      'Unregistered trading apps, Ponzi schemes, and crypto groups promising guaranteed high returns with zero risk.',
    icon: '📈',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    meaning:
      'Investment scams lure victims into fake stock, forex, or cryptocurrency platforms that display fabricated profit charts while stealing deposited capital.',
    howItWorks: [
      'Victims are added to "VIP Trading" groups with fake mentors and bot accounts posting daily profit screenshots.',
      'They are guided to install an unregistered trading APK or web app not listed on official app stores.',
      'After depositing savings, withdrawals are blocked unless the victim pays fake "capital gains taxes" or "unlock fees."',
    ],
    warningSigns: [
      'Promises of guaranteed 20–50% weekly or monthly returns with zero risk.',
      'Pressure to install trading apps via APK links instead of official app stores.',
      'Demands for additional deposits to withdraw your own money.',
    ],
    preventionMethods: [
      'Verify brokers and advisors on your national securities regulator’s official registry.',
      'Never trust unsolicited trading tips or celebrity deepfake investment ads.',
      'Download financial apps exclusively from official app stores.',
    ],
    practicalExample:
      'An investor joins a Telegram stock-tip group and downloads a custom trading app. Their ₹50,000 deposit appears to grow to ₹2,40,000 on the dashboard, but the app demands ₹40,000 in "withdrawal tax" and then shuts down.',
    legalTip:
      'Report unregistered investment schemes to both the cybercrime portal and your financial securities regulator.',
  },
  {
    id: 'lottery',
    title: 'Lottery & Prize Scams',
    description:
      'Unsolicited messages claiming you won a lottery, giveaway, or sweepstakes and demanding processing taxes upfront.',
    icon: '🎟️',
    warningLevel: WARNING_LEVELS.MODERATE,
    warningColor: colors.neonCyan,
    meaning:
      'Lottery and prize scams trick victims into believing they won an unexpected cash prize, car, or giveaway, then demand advance fees for "taxes, customs, or processing."',
    howItWorks: [
      'Scammers send an email, SMS, or WhatsApp message congratulating the victim on winning a branded lucky draw.',
      'They show forged certificates or government-style stamps to look legitimate.',
      'Victims are asked to pay a "refundable processing fee" or "GST" before the prize is released.',
    ],
    warningSigns: [
      'Winning a contest or lottery you never entered.',
      'Requests for upfront tax, courier, or verification fees via UPI or gift cards.',
      'Extreme secrecy or urgency ("claim within 2 hours or forfeit").',
    ],
    preventionMethods: [
      'Ignore and block unsolicited prize notifications.',
      'Never pay a fee to collect a supposed prize or giveaway.',
      'Never share bank account details or ID copies with unknown prize agents.',
    ],
    practicalExample:
      'A user receives a message with a fake company logo claiming they won ₹25,00,000 in a mobile number lucky draw, asking for ₹4,500 as "RBI clearance charge" to release the transfer.',
    legalTip:
      'Genuine lotteries deduct applicable taxes from winnings directly and never demand advance payments from winners.',
  },
  {
    id: 'social-media',
    title: 'Social Media Scams',
    description:
      'Impersonated friend accounts, hacked profiles, fake charity appeals, and romance or extortion traps.',
    icon: '💬',
    warningLevel: WARNING_LEVELS.HIGH,
    warningColor: colors.warningYellow,
    meaning:
      'Social media scams use compromised or cloned profiles on Instagram, Facebook, or WhatsApp to exploit personal trust, steal accounts, or extort money.',
    howItWorks: [
      'Scammers copy a friend’s profile photo and name to create a duplicate account (or hack an existing one).',
      'They message contacts claiming an urgent medical or travel emergency and ask for a quick transfer.',
      'In other variants, they send "Look who died" or "Vote for me" phishing links to hijack more accounts.',
    ],
    warningSigns: [
      'A friend suddenly messages from a new account asking for urgent money.',
      'Requests for a 6-digit verification code sent to your phone ("I accidentally sent my code to you").',
      'Suspicious links shared by a known contact with unusual phrasing.',
    ],
    preventionMethods: [
      'Always verify emergency money requests with a direct voice or video call.',
      'Never share SMS verification codes or two-factor authentication OTPs with anyone.',
      'Set social profiles to private and enable app-based 2FA.',
    ],
    practicalExample:
      'A scammer clones a college friend’s Instagram profile and DMs: "My UPI is down and I’m stuck at the hospital—please send ₹5,000, I’ll return it tonight." A quick phone call to the real friend exposes the fake account.',
    legalTip:
      'Report impersonation accounts on the platform immediately and alert contacts so others are not deceived.',
  },
  {
    id: 'banking',
    title: 'Banking & Card Scams',
    description:
      'Vishing calls from fake bank officers asking for CVV, OTP, or card PINs to "block" or "upgrade" your account.',
    icon: '🏦',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    meaning:
      'Banking and card scams (often via voice phishing or "vishing") involve callers impersonating bank security teams or credit card departments to steal OTPs, CVVs, or card numbers.',
    howItWorks: [
      'The caller already knows basic leaked info (like your name or last 4 card digits) to sound authentic.',
      'They claim an unauthorized transaction is underway or reward points are expiring today.',
      'They ask you to read out the OTP "to cancel the transaction" or "redeem points," which actually authorizes a fraudulent charge.',
    ],
    warningSigns: [
      'Caller asks for your OTP, CVV, PIN, or full card number.',
      'Background call-center noise paired with pressure not to hang up.',
      'Calls from personal 10-digit mobile numbers claiming to be bank headquarters.',
    ],
    preventionMethods: [
      'Hang up immediately and call the official toll-free number printed on the back of your card.',
      'Remember: banks never ask for OTPs, PINs, or CVVs for any reason.',
      'Enable transaction alerts and set low daily limits for international/online card use.',
    ],
    practicalExample:
      'A caller claims to be from the card fraud desk: "Someone tried to spend ₹18,000 on your card. Read the OTP you just received so I can block it." Reading the OTP completes the fraudster’s purchase.',
    legalTip:
      'Under central bank zero-liability guidelines, promptly reporting unauthorized card transactions protects you from financial loss.',
  },
  {
    id: 'identity-theft',
    title: 'Identity Theft Scams',
    description:
      'Unauthorized use of your Aadhaar, PAN, SSN, passport, or biometrics to open loans, SIM cards, or fraudulent accounts.',
    icon: '🪪',
    warningLevel: WARNING_LEVELS.CRITICAL,
    warningColor: colors.dangerRed,
    meaning:
      'Identity theft occurs when criminals obtain and misuse your government IDs, biometrics, or personal records to take out loans, register SIM cards, or commit fraud in your name.',
    howItWorks: [
      'Attackers collect leaked ID photos from shady loan apps, fake rental listings, or unsecured public Wi-Fi.',
      'They use forged or stolen ID copies to pass weak e-KYC checks on instant-loan or telecom portals.',
      'Victims only discover the theft when collection agencies call or unknown accounts appear on their credit report.',
    ],
    warningSigns: [
      'Sudden loss of mobile network signal (possible SIM swap attack).',
      'Unrecognized credit inquiries, loans, or tax notices in your name.',
      'OTPs arriving for services or government portals you did not access.',
    ],
    preventionMethods: [
      'Use masked ID copies (hiding the first 8 digits where permitted) and watermark the purpose & date on shared documents.',
      'Lock your biometrics on official identity portals when not actively using them.',
      'Check your credit report and linked mobile numbers periodically.',
    ],
    practicalExample:
      'A user uploads unmasked ID and selfie photos to an unverified instant-loan app. Months later, they receive recovery notices for three microloans opened using their stolen KYC.',
    legalTip:
      'File a formal cybercrime complaint and notify credit bureaus immediately to flag fraudulent accounts and protect your credit record.',
  },
];

export default scamCategories;
