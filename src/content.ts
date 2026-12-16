// ─────────────────────────────────────────────────────────────
// ALL SITE COPY LIVES HERE. Source of truth: docs/CLIENT_BRIEF.md.
// Never add facts that are not in the brief. Unknowns are marked PLACEHOLDER / TODO and tracked in the brief's
// "Open questions". Image paths point to /public/assets/** and fall back to a neutral placeholder if the file is
// missing, so the site never shows a broken image.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'Lulek Capital',
  legal: 'Lulek Capital Management Limited',
  registrationNo: 'PVT-LRUYXMZJ',
  incorporated: 2023,
  tagline: 'We’re Your Trusted Partner in the World of Investments and Financial Security.',
  phones: [
    { display: '+254 721 159 594', href: 'tel:+254721159594', primary: true },
    { display: '+254 771 512 874', href: 'tel:+254771512874', primary: false },
  ],
  // 0721 159 594 is the primary and WhatsApp number until the client says otherwise (brief → Contact).
  whatsapp: 'https://wa.me/254721159594',
  emails: [
    { label: 'General', address: 'info@lulekcapitalmanagement.co.ke' },
    { label: 'Managing Director', address: 'lemek@lulekcapitalmanagement.co.ke' },
  ],
  address: 'Kenya House Complex, 6th Floor, Koinange Street, Nairobi (CBD)', // brief open question 1: address not yet confirmed
  poBox: 'P.O. Box 2223 – 00621, Nairobi',
  domain: 'www.lulekcapitalmanagement.co.ke',
  // Google Maps. The address itself is still unconfirmed (brief open question 1); update this query when it is.
  mapsQuery: 'Kenya House, Koinange Street, Nairobi',
  // TODO-confirm: office hours were not provided in the brief (open question 7). Shown as given by the project owner.
  hours: 'Mon – Fri · 08:00 – 17:00',
}

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Diaspora', href: '/diaspora' },
  { label: 'Team', href: '/team' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
]

export const hero = {
  eyebrow: 'Investment · Wealth · Risk Advisory — Nairobi',
  // Built on the brand promise: a trusted partner in investments and financial security.
  title: ['Your partner in', 'investments and', 'financial security.'],
  sub: 'A Nairobi-based financial services firm offering investment advisory, wealth advisory and risk management to individuals and businesses across Eastern Africa, and to Kenyans in the diaspora.',
  primary: { label: 'Book a consultation', href: '/contact' },
  secondary: { label: 'Explore services', href: '/services' },
}

export const about = {
  title: ['A partner for every', 'shilling you invest.'],
  paragraph:
    'Lulek Capital Management Limited is a Nairobi-based financial services firm offering investment advisory, wealth advisory and risk management to individuals and businesses across Eastern Africa, and to Kenyans in the diaspora. Our multi-manager approach gives you access to a diverse range of investment opportunities through a trusted network of financial institutions.',
  mission:
    'To empower individuals and businesses across Eastern Africa to unlock financial prosperity. Through strategic investment guidance, comprehensive risk management, and unwavering integrity, we are committed to delivering personalized solutions that safeguard and grow our clients’ wealth.',
  vision:
    'To be the trusted financial partner for individuals and businesses in Eastern Africa, recognized for our expertise, transparency, and commitment to financial security and sustainable growth.',
  established: 2023,
  badge: 'Est. 2023 · Nairobi, Kenya',
}

export const values = [
  { title: 'Integrity', body: 'We prioritize serving our clients’ best interests, delivering reliable financial security solutions.' },
  { title: 'Innovation', body: 'We embrace new ideas and approaches to adapt to evolving market conditions and client needs.' },
  { title: 'Transparency', body: 'We maintain open and transparent communication regarding financial products, services, and performance.' },
  { title: 'Client-Centric Approach', body: 'We are dedicated to building enduring partnerships based on trust, collaboration, and mutual success.' },
]

export const whyChooseUs = {
  eyebrow: 'Why choose us',
  title: 'More than a financial services provider.',
  intro:
    'We are more than just a financial services provider. We are your strategic partner in achieving financial security and growth. With us you gain:',
  image: '/assets/services/why-choose-us.jpg',
  stock: 'business meeting office',
  benefits: [
    { icon: 'BadgeCheck', title: 'Expert investment guidance from seasoned professionals' },
    { icon: 'SlidersHorizontal', title: 'Customized solutions tailored to your risk profile and objectives' },
    { icon: 'Network', title: 'A trusted network of global financial institutions' },
    { icon: 'ShieldCheck', title: 'Comprehensive risk management strategies to safeguard your assets' },
  ],
}

export type Service = {
  id: string
  slug: string
  title: string
  summary: string
  points: string[]
  image: string | null
  /** Unsplash search used as a stand-in until the client's own photo exists at `image`. Generic scenes only, never people presented as staff or clients. */
  stock: string
  icon: string
  /** draft = detail copy still to be confirmed by the client (brief → Services 6–8) */
  draft?: boolean
}

export const services: Service[] = [
  {
    id: 'investment-advisory', slug: 'investment-advisory', icon: 'TrendingUp', stock: 'stock market chart analysis',
    title: 'Investment Advisory',
    summary: 'Expert guidance through the complexities of investment management.',
    points: ['Customized Investment Portfolios', 'Risk Mitigation Strategies', 'Continuous Monitoring and Adjustments', 'Holistic Financial Planning'],
    image: '/assets/services/investment-advisory.jpg',
  },
  {
    id: 'wealth-advisory', slug: 'wealth-advisory', icon: 'PiggyBank', stock: 'wealth planning savings',
    title: 'Wealth Advisory',
    summary: 'Personalized financial strategies to optimize financial well-being and secure your future.',
    points: ['Tailored Strategies', 'Diversification', 'Risk Management', 'Transparent Reporting'],
    image: '/assets/services/wealth-advisory.jpg',
  },
  {
    id: 'risk-management', slug: 'risk-management-insurance', icon: 'ShieldCheck', stock: 'umbrella rain protection',
    title: 'Risk Management & Insurance',
    summary: 'Identify, assess and mitigate financial risks so investments stay secure; includes insurance business.',
    points: ['Asset Protection', 'Regulatory Compliance', 'Client Trust Building', 'Financial Stability'],
    image: '/assets/services/risk-management.jpg',
  },
  {
    id: 'mortgage-real-estate', slug: 'mortgage-real-estate-advisory', icon: 'Building2', stock: 'modern house keys',
    title: 'Mortgage & Real Estate Advisory',
    summary: 'Expert guidance on financing, property valuation and real estate investment.',
    points: ['Mortgage Advisory', 'Real Estate Investment', 'Market Analysis', 'Property Valuation'],
    image: '/assets/services/mortgage-real-estate.jpg',
  },
  {
    id: 'diaspora-liaison', slug: 'diaspora-liaison', icon: 'Globe', stock: 'airplane window travel',
    title: 'Diaspora Liaison',
    summary: 'Helping Kenyans abroad reach global financial goals and secure a prosperous future, wherever they are.',
    points: ['Global Expertise', 'Customized Solutions', 'Cultural Sensitivity', 'Financial Growth'],
    image: '/assets/services/diaspora-liaison.jpg',
  },
  {
    id: 'tax-advisory-pensions', slug: 'tax-advisory-pensions', icon: 'Calculator', stock: 'calculator tax documents',
    title: 'Tax Advisory & Pensions',
    summary: 'Led by CPA Stephen Ndungu.',
    points: [], image: null, draft: true, // PLACEHOLDER: detail copy to be confirmed (open question 6)
  },
  {
    id: 'estate-succession-planning', slug: 'estate-succession-planning', icon: 'ScrollText', stock: 'family home garden',
    title: 'Estate & Succession Planning',
    summary: 'Estate and succession planning.',
    points: [], image: null, draft: true, // PLACEHOLDER: detail copy to be confirmed (open question 6)
  },
  {
    id: 'esg-compliance-training', slug: 'esg-compliance-training', icon: 'Leaf', stock: 'wind turbines green landscape',
    title: 'ESG Compliance Training',
    summary: 'ESG compliance training.',
    points: [], image: null, draft: true, // PLACEHOLDER: detail copy to be confirmed (open question 6)
  },
]

export type TeamGroupId = 'leadership' | 'advisory-heads' | 'wealth-advisors'

export type TeamMember = {
  slug: string
  name: string
  firstName: string
  role: string
  group: TeamGroupId
  /** Area of focus, shown when there is no bio. Taken from the role/title only (never invented). */
  focus: string
  /** Real bio from the brief, or null (then only role + focus are shown; never invent a bio). */
  bio: string | null
  /** Portrait base path (no extension). The optimiser writes `<base>-480.webp` and `<base>-960.webp`. */
  photo: string
  /** CSS object-position for the 3:4 frame, tuned per portrait so faces line up. TODO: fine-tune once photos are in. */
  facePosition: string
}

export const teamGroups: { id: TeamGroupId; label: string; blurb: string }[] = [
  { id: 'leadership', label: 'Leadership', blurb: 'Setting the direction for Lulek Capital.' },
  { id: 'advisory-heads', label: 'Advisory Heads', blurb: 'Leading our specialist advisory areas.' },
  { id: 'wealth-advisors', label: 'Wealth Advisors', blurb: 'Working directly with clients on their wealth.' },
]

export const team: TeamMember[] = [
  { slug: 'oltele-lemek', name: 'FA. Oltele Lemek', firstName: 'Oltele', role: 'CEO & Managing Partner', group: 'leadership', focus: 'Strategy and client leadership', bio: 'Seasoned and accomplished financial professional with over 15 years of experience in senior financial management, investment management, and strategic advisory services.', photo: '/assets/team/fa-lemek-ceo', facePosition: '50% 20%' },
  { slug: 'lucy-nduati', name: 'Lucy K. Nduati', firstName: 'Lucy', role: 'Director, Finance & Strategy', group: 'leadership', focus: 'Finance & Strategy', bio: null, photo: '/assets/team/lucy-nduati', facePosition: '50% 20%' }, // PLACEHOLDER: bio not provided
  { slug: 'jamine-kipruto', name: 'Jamine Kipruto', firstName: 'Jamine', role: 'Director, Diaspora Business', group: 'leadership', focus: 'Diaspora Business', bio: 'A Kenyan citizen living in Sweden. A professional social worker and manager working for the Swedish government, and dedicated to making a meaningful impact on the lives of individuals and communities.', photo: '/assets/team/jamine-kipruto', facePosition: '50% 20%' },
  { slug: 'gilbert-leklabu', name: 'Gilbert Leklabu', firstName: 'Gilbert', role: 'Head, Mortgage & Real Estate Advisory', group: 'advisory-heads', focus: 'Mortgage & Real Estate Advisory', bio: 'Experienced Mortgage and Real Estate Advisory expert with a solid background spanning 10+ years in the real estate and financial sectors.', photo: '/assets/team/gilbert-leklabu', facePosition: '50% 20%' },
  { slug: 'stephen-ndungu', name: 'CPA Stephen Ndungu', firstName: 'Stephen', role: 'Head, Tax Advisory & Pensions', group: 'advisory-heads', focus: 'Tax Advisory & Pensions', bio: 'Has over 15 years experience in the financial sector in areas of custody and investor services, pension administration and insurance, fund management, investment banking, real estate investments trusts, accounting, auditing, tax, risk and compliance.', photo: '/assets/team/stephen-ndungu', facePosition: '50% 20%' },
  { slug: 'jenita-ayugi', name: 'Jenita A. Ayugi', firstName: 'Jenita', role: 'Wealth Advisor', group: 'wealth-advisors', focus: 'Wealth Advisory', bio: null, photo: '/assets/team/jenita-ayugi', facePosition: '50% 20%' }, // PLACEHOLDER: bio not provided
  { slug: 'ikapes-challine', name: 'Ikapes C. Challine', firstName: 'Ikapes', role: 'Wealth Advisor', group: 'wealth-advisors', focus: 'Wealth Advisory', bio: null, photo: '/assets/team/ikapes-challine', facePosition: '50% 20%' }, // PLACEHOLDER: bio not provided
]

/** Pull quote for the CEO feature card. Not supplied yet, so the site shows a neutral "coming soon" note instead. */
// DRAFT quote — client to supply
export const ceoQuote: string | null = null

export const findTeamMember = (slug?: string | null) => team.find((m) => m.slug === slug)

export type Partner = {
  name: string
  /** Logo path: /assets/partners/<slug>.png */
  logo: string
  /** Show the logo (true) or the name as text only (false). */
  showLogo: boolean
}

const partnerNames = ['Sanlam', 'APA Insurance', 'Bupa', 'Aetna', 'Cigna', 'AIG', 'Old Mutual', 'Jubilee Insurance', 'Heritage Insurance', 'ICEA LION Group', 'Madison', 'Britam', 'Abans']
const slugify = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// TODO (Open Question #5 in docs/CLIENT_BRIEF.md): written confirmation that each partner logo may be displayed is still
// outstanding. `showLogo` defaults to true for all; set it to false for any partner whose permission is not confirmed
// and the site shows the name as plain text instead.
export const partners: Partner[] = partnerNames.map((name) => ({ name, logo: `/assets/partners/${slugify(name)}.png`, showLogo: true }))

export const partnersIntro = {
  title: 'A trusted network of leading insurers and financial institutions',
  // From the brief's differentiator: the multi-manager approach.
  body: 'Our multi-manager approach gives you access to a diverse range of investment opportunities through a trusted network of financial institutions.',
  footnote: 'Logos are trademarks of their respective owners.',
}

export const stats: { value?: number; text?: string; suffix?: string; label: string }[] = [
  { text: 'Est. 2023', label: 'Incorporated in Kenya · Nairobi' },
  { value: services.length, label: 'Advisory services' },
  { value: partners.length, label: 'Partner institutions' },
  { value: 15, suffix: '+', label: 'Years’ leadership experience' },
]

export const insights = {
  title: 'Insights — coming soon',
  intro: 'Practical guides from our advisers are on the way. Here is what we will cover first.',
  topics: [
    { cat: 'Diaspora', title: 'Investing back home from abroad: where to start', teaser: 'A practical introduction for Kenyans living overseas.' },
    { cat: 'Risk & Insurance', title: 'Choosing the right insurance cover', teaser: 'What to look for, and which questions to ask before you sign.' },
    { cat: 'Mortgage & Real Estate', title: 'First-time mortgage tips', teaser: 'How financing works and what to prepare before you apply.' },
  ],
}

// ─────────────────────────────────────────────────────────────
// Service detail pages
// ─────────────────────────────────────────────────────────────

export type ServiceDetail = {
  /** One entry per service point (same order as `Service.points`): an icon plus a 1–2 sentence expansion. */
  help: { icon: string; text: string }[]
  personas: { title: string; text: string }[]
}

// DRAFT — client to approve. Everything in this block is generic explanatory copy written for the website;
// it deliberately contains no numbers, guarantees or named products. Draft services (Tax, Estate, ESG) have no entry.
export const serviceDetails: Record<string, ServiceDetail> = {
  'investment-advisory': {
    help: [
      { icon: 'Briefcase', text: 'We design a portfolio around your goals, time horizon and comfort with risk, drawing on a range of opportunities through our network of partner institutions.' },
      { icon: 'Shield', text: 'We identify the risks that matter for your situation and put sensible measures in place to limit the impact of market swings on your plan.' },
      { icon: 'Eye', text: 'Markets and personal circumstances change. We keep your portfolio under review and recommend adjustments when your needs or conditions shift.' },
      { icon: 'Compass', text: 'We look beyond individual investments to your wider financial picture, so saving, investing and protection work together toward your goals.' },
    ],
    personas: [
      { title: 'Salaried professional', text: 'Building long-term savings alongside a regular income and wanting a clear, structured plan.' },
      { title: 'SME owner', text: 'Balancing business needs with personal wealth and looking for guidance on where surplus funds can work harder.' },
      { title: 'Kenyan abroad', text: 'Investing from overseas and wanting a trusted local partner to help navigate opportunities back home.' },
    ],
  },
  'wealth-advisory': {
    help: [
      { icon: 'Target', text: 'Your strategy reflects your family, income and ambitions rather than a one-size-fits-all template.' },
      { icon: 'Layers', text: 'We help you spread your wealth across different types of assets and providers so you are not relying on any single source of return.' },
      { icon: 'Shield', text: 'We weigh protection alongside growth, so unexpected events are less likely to disrupt the wealth you have built.' },
      { icon: 'FileCheck', text: 'You receive clear, regular updates on how your wealth is positioned, written in plain language.' },
    ],
    personas: [
      { title: 'Established professional', text: 'Holding accumulated savings and wanting to organise and grow them with purpose.' },
      { title: 'Business owner', text: 'Planning for personal wealth beyond the business and the day-to-day running of it.' },
      { title: 'Family planner', text: 'Thinking about the next generation and how to build something lasting for them.' },
    ],
  },
  'risk-management': {
    help: [
      { icon: 'Lock', text: 'We help you identify what needs protecting, from property to income, and match it with suitable cover and safeguards.' },
      { icon: 'Scale', text: 'We work within the regulatory framework that applies to insurance business and advise you on staying on the right side of it.' },
      { icon: 'Handshake', text: 'We build relationships on clear communication and straightforward advice, so you always understand the cover you hold.' },
      { icon: 'Umbrella', text: 'By planning for risks before they materialise, we help you keep your finances steady through unexpected events.' },
    ],
    personas: [
      { title: 'Family household', text: 'Wanting to protect income, home and dependants against the unexpected.' },
      { title: 'SME owner', text: 'Looking to safeguard the business, its people and its assets.' },
      { title: 'Salaried professional', text: 'Wanting to understand existing cover and fill any gaps.' },
    ],
  },
  'mortgage-real-estate': {
    help: [
      { icon: 'KeyRound', text: 'We explain your financing options and help you prepare for the application, so you can borrow with confidence.' },
      { icon: 'Building2', text: 'We discuss how property can fit into your wider portfolio and what to consider before committing.' },
      { icon: 'ChartLine', text: 'We help you read the property market so your decisions rest on evidence rather than guesswork.' },
      { icon: 'ClipboardCheck', text: 'We guide you through understanding what a property is worth, so you negotiate and invest from an informed position.' },
    ],
    personas: [
      { title: 'First-time buyer', text: 'Navigating financing and the buying process for the first time.' },
      { title: 'Property investor', text: 'Considering real estate as part of a broader investment plan.' },
      { title: 'Kenyan abroad', text: 'Looking to buy or invest in property back home from overseas.' },
    ],
  },
  'diaspora-liaison': {
    help: [
      { icon: 'Globe', text: 'We connect you with opportunities and institutions that work across borders, so you can pursue goals at home and abroad.' },
      { icon: 'SlidersHorizontal', text: 'Plans are shaped around your circumstances overseas and your intentions for Kenya.' },
      { icon: 'Users', text: 'We understand the expectations and responsibilities that come with supporting family and building a future back home.' },
      { icon: 'Sprout', text: 'We help you channel what you earn abroad into steady, purposeful growth.' },
    ],
    personas: [
      { title: 'Professional abroad', text: 'Earning overseas and wanting a trusted local partner to help build wealth in Kenya.' },
      { title: 'Family supporter', text: 'Supporting relatives back home and wanting that support to be well planned.' },
      { title: 'Returning resident', text: 'Planning an eventual move home and preparing financially for it.' },
    ],
  },
}

export const howItWorks = [
  { title: 'Consultation', text: 'We start with a conversation about your goals, circumstances and questions.' },
  { title: 'Needs analysis', text: 'We review your position and work out what matters most to you.' },
  { title: 'Tailored plan', text: 'We recommend a plan shaped around your objectives and risk profile.' },
  { title: 'Ongoing review', text: 'We check in regularly and adjust as your needs change.' },
]

/** Lead advisor per service (by team member name). Anything not listed is led by FA. Oltele Lemek. */
const LEAD_ADVISOR: Record<string, string> = {
  'mortgage-real-estate': 'Gilbert Leklabu',
  'diaspora-liaison': 'Jamine Kipruto',
  'tax-advisory-pensions': 'CPA Stephen Ndungu',
}
export const leadAdvisorFor = (serviceId: string): TeamMember =>
  team.find((m) => m.name === (LEAD_ADVISOR[serviceId] ?? 'FA. Oltele Lemek')) ?? team[0]

/** Related services shown at the bottom of each detail page (by service id). */
export const relatedServices: Record<string, string[]> = {
  'investment-advisory': ['wealth-advisory', 'risk-management', 'tax-advisory-pensions'],
  'wealth-advisory': ['investment-advisory', 'estate-succession-planning', 'tax-advisory-pensions'],
  'risk-management': ['wealth-advisory', 'estate-succession-planning', 'mortgage-real-estate'],
  'mortgage-real-estate': ['diaspora-liaison', 'investment-advisory', 'risk-management'],
  'diaspora-liaison': ['investment-advisory', 'mortgage-real-estate', 'wealth-advisory'],
  'tax-advisory-pensions': ['wealth-advisory', 'estate-succession-planning', 'investment-advisory'],
  'estate-succession-planning': ['wealth-advisory', 'tax-advisory-pensions', 'risk-management'],
  'esg-compliance-training': ['risk-management', 'investment-advisory', 'wealth-advisory'],
}

export const findService = (slug?: string) => services.find((s) => s.slug === slug)

/** Diaspora Liaison has its own landing page; every other service uses /services/:slug. */
export const servicePath = (slug: string) => (slug === 'diaspora-liaison' ? '/diaspora' : `/services/${slug}`)

// ─────────────────────────────────────────────────────────────
// /diaspora landing page. DRAFT copy, client to approve. Facts come from the brief only: Jamine Kipruto is a Kenyan
// based in Sweden (social worker and manager in Swedish government service). No returns, fees, legal or tax promises.
// ─────────────────────────────────────────────────────────────
export const diaspora = {
  eyebrow: 'Diaspora Liaison',
  // DRAFT, client to approve. Alternatives are in the delivery note.
  title: 'Invest back home with confidence, wherever you are.',
  sub: 'Lulek Capital helps Kenyans in Europe, the UK, the US and the Gulf reach their financial goals back home, with a Nairobi team and an advisor who understands life abroad.',
  regions: ['Europe', 'United Kingdom', 'United States', 'Gulf'],
  // DRAFT — client to approve. Each row maps to one Lulek service by slug.
  painPoints: [
    {
      icon: 'Eye',
      pain: 'It’s hard to trust what you can’t see.',
      painBody: 'You are far away, and it is natural to want clear visibility over where your money is and how it is being handled.',
      solution: 'A named advisor and a clear way to stay informed.',
      solutionBody: 'We agree up front how you would like to be kept in the loop, and we explain each step in plain language.',
      service: 'investment-advisory',
    },
    {
      icon: 'Building2',
      pain: 'Finding property and mortgages you can rely on.',
      painBody: 'Looking for property or financing in Kenya from another country can feel uncertain, especially without people on the ground.',
      solution: 'Guidance on financing, valuation and property, from Nairobi.',
      solutionBody: 'Our Mortgage & Real Estate team helps you think through your options and the questions worth asking before you commit.',
      service: 'mortgage-real-estate-advisory',
    },
    {
      icon: 'Umbrella',
      pain: 'Looking after family at home.',
      painBody: 'Parents, siblings and children in Kenya depend on you. You want them protected if something unexpected happens.',
      solution: 'Insurance and risk cover to discuss for your family.',
      solutionBody: 'We help you understand the protection options available and how they fit your family’s situation.',
      service: 'risk-management-insurance',
    },
  ],
  // DRAFT — client to approve. Generic on purpose: no legal or tax promises.
  faqs: [
    { q: 'Can I start while I’m abroad?', a: 'In many cases, yes. Much of the process can be handled by phone, video call and email. What is possible depends on your circumstances, so the best first step is a conversation.' },
    { q: 'How do you keep me updated?', a: 'We agree with you at the start how and how often you would like to hear from us, whether that is WhatsApp, email or a video call.' },
    { q: 'Which services are most relevant for Kenyans abroad?', a: 'It depends on your goals. People commonly ask us about investing, property and mortgage advice, and insurance for family in Kenya. Your advisor will talk through what fits.' },
    { q: 'I’m in a different time zone. Can we still talk?', a: 'Yes. Use the meeting time helper on this page to see our office hours in your local time, then tell us what suits you in the form.' },
    { q: 'What happens on the first call?', a: 'An introductory conversation to understand your goals, where you are based and what you would like help with. It is a chance to ask questions and see whether we are the right fit.' },
  ],
  faqDisclaimer: 'General information only. This is not legal, tax or investment advice, and rules differ depending on where you live. Your advisor will discuss your own circumstances.',
}

