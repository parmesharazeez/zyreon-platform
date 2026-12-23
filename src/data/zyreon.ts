export const FOUNDER = {
  name: 'Parmeshar',
  fullName: 'Parmeshar Azeez Singh Bawa',
  role: 'Founder, Zyreon',
  linkedin: 'https://www.linkedin.com/in/parmeshar/',
  instagram: 'https://www.instagram.com/zyreon.co/',
  instagramHandle: '@zyreon.co',
  email: 'zyreonsupport@gmail.com',
};

export function gmailCompose(
  to = FOUNDER.email,
  subject = 'Working with Zyreon',
  body = '',
) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return 'https://mail.google.com/mail/?' + params.toString();
}

export interface AgencyPillar {
  num: string;
  id: string;
  title: string;
  kicker: string;
  summary: string;
  bullets: string[];
  tags: string[];
  href: string;
  cta: string;
}

export const AGENCY_PILLARS: AgencyPillar[] = [
  {
    num: '01',
    id: 'brand',
    title: 'Brand & Narrative Architecture',
    kicker: 'Clarity before volume',
    summary:
      'People do not buy what they cannot feel or understand in five seconds. We distill what your brand stands for, who it transforms, and the exact message that earns immediate trust.',
    bullets: [
      'Positioning and category narrative built around real human outcomes.',
      'Messaging frameworks that align founders, sales, and creative under one voice.',
      'Visual & editorial direction designed to stand out without shouting.',
      'High-converting landing page copy and information architecture.',
    ],
    tags: ['Positioning', 'Brand Voice', 'Messaging', 'Identity Direction'],
    href: '/contact',
    cta: 'Audit your message',
  },
  {
    num: '02',
    id: 'media',
    title: 'Creative Content & Attention Engines',
    kicker: 'Strategy meets creativity',
    summary:
      'Attention fades fast when content feels transactional. We build founder-led storytelling and multi-channel distribution systems that turn everyday insights into compounding recognition.',
    bullets: [
      'Founder & executive LinkedIn presence engineered for authority and real conversations.',
      'Editorial content calendars grounded in audience pain, not empty trends.',
      'Short-form and long-form creative production pipelines built for consistency.',
      'Organic discovery architecture spanning search, social, and AI answer engines.',
    ],
    tags: ['Founder Content', 'Storytelling', 'Multi-Channel', 'Organic Discovery'],
    href: '/contact',
    cta: 'Build your engine',
  },
  {
    num: '03',
    id: 'growth',
    title: 'Pipeline & Conversion Systems',
    kicker: 'Attention turned into impact',
    summary:
      'Growth stalls when marketing and sales live in separate worlds. We connect audience capture, outbound outreach, CRM automation, and retention loops so momentum turns into measurable lives changed.',
    bullets: [
      'End-to-end funnel architecture from first impression to booked conversation.',
      'Targeted outbound & partnership systems built on clean, verified research.',
      'Single-source-of-truth CRM workflows with zero manual re-keying.',
      'Instrumentation and weekly optimization tied to real revenue and client outcomes.',
    ],
    tags: ['Funnel Design', 'Outbound Systems', 'CRM Automation', 'Conversion'],
    href: '/contact',
    cta: 'Map your growth',
  },
];

export const AGENCY_METHOD = [
  {
    num: '01',
    title: 'Listen',
    description:
      'We audit your story, audience, and funnel to find why trust leaks before spending a dollar on amplification.',
  },
  {
    num: '02',
    title: 'Clarify',
    description:
      'You get a crisp strategic blueprint: positioning, creative direction, channel priorities, and conversion paths.',
  },
  {
    num: '03',
    title: 'Create',
    description:
      'Strategy meets creativity. We ship the messaging, brand assets, content systems, and acquisition pipelines.',
  },
  {
    num: '04',
    title: 'Transform',
    description:
      'We measure real human resonance and pipeline growth every week—compounding what genuinely moves people.',
  },
];

export interface TransformationCase {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  pillar: string;
  focus: string;
  challenge: string;
  approach: string[];
  impact: string[];
}

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: '01',
    kicker: 'Engagement 01 · Brand & Story',
    title: 'Repositioning a founder-led brand around human transformation',
    summary:
      'Turning scattered product features into a clear, resonant story that earns trust from the first scroll.',
    pillar: 'Brand & Narrative',
    focus: 'Recognition & Trust',
    challenge:
      'Strong work was getting overlooked because the website spoke in generic industry jargon. Prospective clients could not tell why it mattered to their real lives or how to start.',
    approach: [
      'Rebuilt the core brand narrative around the customer’s real before-and-after transformation.',
      'Paired editorial long-form positioning with high-contrast visual direction built to stand out.',
      'Replaced buried contact forms with an intuitive diagnostic onboarding flow.',
    ],
    impact: [
      'Immediate clarity across homepage, social profiles, and founder outreach.',
      'Higher-intent inbound conversations from people aligned with the mission.',
      'A unified message the entire team can stand behind confidently.',
    ],
  },
  {
    id: '02',
    kicker: 'Engagement 02 · Media & Trust',
    title: 'Founder-led content engine that builds authority without burnout',
    summary:
      'One focused weekly creative rhythm feeding LinkedIn, newsletter, and organic discovery seamlessly.',
    pillar: 'Creative & Attention',
    focus: 'Compounding Reach',
    challenge:
      'Posting whenever there was spare time led to inconsistent reach, flat engagement, and zero predictable pipeline from social channels.',
    approach: [
      'Designed an editorial pillar system balancing personal conviction, client lessons, and practical craft.',
      'Created repeatable visual post templates blending bold modern typography with human storytelling.',
      'Wired content engagement directly into follow-up workflows and discovery calls.',
    ],
    impact: [
      'Consistent weekly presence without the founder spending nights staring at a blank screen.',
      'Warm inbound replies replacing cold pitches as audience trust compounded.',
      'Clear visibility into which topics genuinely resonated with real people.',
    ],
  },
  {
    id: '03',
    kicker: 'Engagement 03 · Growth Systems',
    title: 'Connecting story, outbound, and CRM into one growth loop',
    summary:
      'Unifying audience research, personalized outreach, and conversion tracking so no meaningful relationship slips.',
    pillar: 'Pipeline & Conversion',
    focus: 'Sustainable Scale',
    challenge:
      'Spreadsheets, scattered DMs, and disconnected landing pages meant great prospects fell through the cracks and nobody knew which channel actually worked.',
    approach: [
      'Built a clean prospect research and relevance-scoring workflow tailored to ideal partners.',
      'Aligned landing pages with outbound messaging so every click felt personal and coherent.',
      'Consolidated tracking into one transparent view from first touch to live engagement.',
    ],
    impact: [
      'Hours of manual busywork replaced by human-centered, well-timed conversations.',
      'Higher reply and booking quality because outreach led with genuine value.',
      'A repeatable growth foundation built to scale alongside the team.',
    ],
  },
];

export interface InsightPost {
  slug: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  category: string;
  paragraphs: string[];
  takeaways: string[];
}

export const INSIGHTS: InsightPost[] = [
  {
    slug: 'marketing-that-transforms-lives',
    date: 'November 2026',
    readTime: '4 min read',
    category: 'Philosophy',
    title: 'Why real marketing starts by caring about human outcomes',
    summary:
      'Loud tactics buy fleeting clicks. Purpose-led brand marketing connects message, audience, and trust so growth changes lives on both sides.',
    paragraphs: [
      'Too much modern marketing treats people like metrics on a dashboard—impressions to farm, funnels to squeeze, attention to hijack for three seconds before moving on. It works briefly, and then trust erodes.',
      'At Zyreon, we start from a simpler truth: every great business exists to change someone’s day, confidence, health, craft, or livelihood for the better. When your marketing forgets that human transformation, no amount of ad spend or clever hooks can rescue it.',
      'When strategy meets creativity in service of real people, everything clicks. Your message sounds honest, your creative stands out because it actually says something, and growth becomes a byproduct of genuine trust.',
    ],
    takeaways: [
      'Lead with the real transformation your client experiences, not empty feature lists.',
      'Trust compounds faster—and costs less over time—than loud short-term tricks.',
      'Every touchpoint should respect the person reading it.',
    ],
  },
  {
    slug: 'strategy-meets-creativity',
    date: 'November 2026',
    readTime: '4 min read',
    category: 'Brand Craft',
    title: 'Where strategy meets creativity (and why either alone fails)',
    summary:
      'Pure strategy without creative taste is invisible; pure aesthetics without strategic direction never converts.',
    paragraphs: [
      'Businesses usually split into two traps. One hires pure strategists who deliver sixty-page decks full of buzzwords nobody remembers. The other hires designers who make something pretty that fails to explain what the company actually does.',
      'Brand marketing works only when both live in the same room. Strategy sharpens who we are speaking to, what tension we resolve, and why now. Creativity gives that truth a voice, visual rhythm, and emotional weight that stops someone mid-scroll.',
      'Built to stand out means earning attention with taste and keeping it with clarity.',
    ],
    takeaways: [
      'A clear headline beats a clever riddle every single time.',
      'Visual distinction should reinforce your message, never compete with it.',
      'Align narrative, design, and conversion path in one sprint.',
    ],
  },
  {
    slug: 'founder-led-growth-on-linkedin',
    date: 'October 2026',
    readTime: '5 min read',
    category: 'Distribution',
    title: 'Building recognition through founder-led storytelling',
    summary:
      'People connect with builders before they ever trust logos. How to turn lived conviction into consistent growth.',
    paragraphs: [
      'Corporate brand accounts rarely spark real trust anymore. Readers gravitate toward founders and operators who share how they think, what they are building, and why they care.',
      'Founder-led growth does not mean manufacturing fake drama or chasing viral templates. It means documenting real lessons, sharp observations, and client transformations with consistency.',
      'When your personal narrative and your agency’s systems pull in the same direction, every post strengthens the exact conversations you want to have.',
    ],
    takeaways: [
      'Write for one specific person facing a real problem you know deeply.',
      'Pair transparent thinking with a clear next step for people ready to work together.',
      'Consistency over six months outperforms one viral spike.',
    ],
  },
  {
    slug: 'from-scattered-tactics-to-growth-systems',
    date: 'October 2026',
    readTime: '4 min read',
    category: 'Growth Systems',
    title: 'Replacing random acts of marketing with one cohesive engine',
    summary:
      'When content, brand positioning, and pipeline share one plan, every ounce of effort reinforces the rest.',
    paragraphs: [
      'Most growing brands run marketing in fragments: someone posts on social, someone else tweaks landing pages, and sales improvises outreach in a separate inbox. Effort goes up while clarity drops.',
      'Connecting message, audience, and purpose into one growth system removes that friction. Insights from real sales conversations sharpen content; resonant content warms outbound; clear pages convert attention without pushy tactics.',
      'That is how small, ambitious teams create outsized impact without burning out.',
    ],
    takeaways: [
      'Feed real client questions directly back into your content and copy.',
      'Keep one clean journey from discovery to assessment to partnership.',
      'Instrument what actually builds trust and pipeline, then double down.',
    ],
  },
];

// Secondary workspace data preserved for direct platform routes
export interface LessonData {
  id: string;
  title: string;
  content: string;
  order: number;
  completed: boolean;
  locked: boolean;
  mission: {
    question: string;
    criteria: string;
  };
}

export interface WorkshopData {
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  skills: string[];
  slug: string;
  layer: string;
  studentsCount: string;
  lessons: LessonData[];
}

export const WORKSHOPS: WorkshopData[] = [
  {
    title: 'Brand Positioning & Narrative',
    description: 'Clarify who you transform, sharpen your core message, and replace generic copy with trust-building positioning.',
    duration: '4 hours',
    difficulty: 'Beginner',
    xp: 500,
    skills: ['Positioning', 'Messaging', 'Audience Clarity'],
    slug: 'ai-foundations',
    layer: 'Pillar 01 · Brand',
    studentsCount: 'Zyreon Playbook',
    lessons: [
      {
        id: 'l1',
        title: 'Message, Audience, and Purpose',
        content:
          'Great brand marketing aligns three anchors: a clear message, a specific audience, and an unmistakable human purpose.\n\nBefore writing headlines or launching campaigns, define the exact before-and-after shift your client experiences.',
        order: 1,
        completed: true,
        locked: false,
        mission: {
          question: 'Summarize your brand promise in two sentences: who you serve, what changes in their life or business, and why it matters.',
          criteria: 'Must name a specific audience, concrete transformation, and clear outcome without buzzwords.',
        },
      },
    ],
  },
  {
    title: 'Founder Content & Storytelling',
    description: 'Turn lived conviction and client lessons into consistent narratives that earn recognition and inbound trust.',
    duration: '6 hours',
    difficulty: 'Beginner',
    xp: 800,
    skills: ['LinkedIn Strategy', 'Editorial Rhythm', 'Creative Direction'],
    slug: 'prompt-engineering',
    layer: 'Pillar 02 · Media',
    studentsCount: 'Zyreon Playbook',
    lessons: [
      {
        id: 'p1',
        title: 'Writing With Conviction',
        content:
          'Attention responds to specificity. Share real trade-offs, honest lessons, and transformations instead of recycled platitudes.',
        order: 1,
        completed: true,
        locked: false,
        mission: {
          question: 'Outline one post grounded in a real challenge a client or customer solved this month.',
          criteria: 'Must include a clear hook, lived context, and practical takeaway.',
        },
      },
    ],
  },
  {
    title: 'Growth & Conversion Architecture',
    description: 'Connect storytelling, landing pages, and human-centered outreach into one measurable pipeline.',
    duration: '8 hours',
    difficulty: 'Intermediate',
    xp: 1200,
    skills: ['Conversion Copy', 'Pipeline Design', 'CRM Flow'],
    slug: 'first-ai-app',
    layer: 'Pillar 03 · Growth',
    studentsCount: 'Zyreon Playbook',
    lessons: [
      {
        id: 'a1',
        title: 'Designing Frictionless Next Steps',
        content:
          'Every strong story deserves an intentional path forward—whether a diagnostic assessment, discovery call, or live case walkthrough.',
        order: 1,
        completed: false,
        locked: false,
        mission: {
          question: 'Audit the path from your social profile to your primary call-to-action and identify one point of friction to remove.',
          criteria: 'Must identify a concrete user drop-off point and a specific improvement.',
        },
      },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  answer: number;
}

export interface QuizCategory {
  id: string;
  title: string;
  description: string;
  xp: number;
  duration: string;
  tag: string;
  questions: QuizQuestion[];
}

export const QUIZZES: QuizCategory[] = [
  {
    id: 'ai-fundamentals',
    title: 'Brand Positioning Check',
    description: 'Diagnostic check on narrative clarity, differentiation, and trust signals.',
    xp: 200,
    duration: '5 min',
    tag: 'Brand',
    questions: [
      {
        id: 'q1',
        text: 'What should a visitor understand within five seconds of landing on your homepage?',
        options: [
          'Every internal department on your team',
          'Who you help, what transformation you deliver, and the next step',
          'Your company history since day one',
          'A rotating carousel of ten unrelated slogans',
        ],
        answer: 1,
      },
      {
        id: 'q2',
        text: 'What separates strategy-backed creativity from generic visual design?',
        options: [
          'Using louder gradients and stock slogans',
          'Every visual and headline reinforces a clear audience truth and conversion goal',
          'Hiding the call-to-action until the footer',
          'Writing as much copy as possible',
        ],
        answer: 1,
      },
    ],
  },
];

export const CHALLENGES = [
  {
    id: 'prompt-hacker',
    title: 'Headline Rewrite',
    category: 'Messaging',
    description: 'Transform a vague corporate headline into a clear, human-centered brand statement.',
    requirements: 'Include the target audience, the transformation delivered, and zero filler buzzwords.',
    xp: 1000,
    difficulty: 'Intermediate',
    time: '20 min',
    initialPrompt: 'We leverage synergistic solutions to optimize enterprise growth.',
  },
];
