// Shared non-destructive defaults so newly added CMS fields always have clean fallbacks
// while preserving 100% of existing saved data in src/data/content.json.

export const DEFAULT_DISCIPLINES = [
  'BRAND STRATEGY',
  'MULTI-OUTLET SCALE',
  'META ADS & ROAS',
  'CREATOR LAUNCHES',
  'SHORT-FORM REELS',
  'CREATIVE DIRECTION',
  'AI AUTOMATION',
]

export const DEFAULT_THESIS_POINTS = [
  {
    num: '01',
    title: 'Positioning Before Spend',
    text: 'Clarify what makes the brand unmistakable before putting a rupee behind paid ads.',
  },
  {
    num: '02',
    title: 'Culture-First Storytelling',
    text: 'Local-insight reels and 100+ creator launches built to earn attention organically.',
  },
  {
    num: '03',
    title: 'Revenue-Accountable Growth',
    text: 'Every campaign ties back to real store revenue, seat capacity, and repeat demand.',
  },
]

export const DEFAULT_ABOUT_IMPACT = [
  { value: '450%', label: 'Monthly Sales Growth', note: 'House of Falafel (₹4L → ₹22L)' },
  { value: '₹32L+', label: 'Flagship Launch Month', note: '40 → 150 Seat Expansion' },
  { value: '12M+', label: 'Campaign Reach', note: 'Organic Reels & Paid Meta' },
  { value: '100+', label: 'Creators Activated', note: 'City-Wide Launch Events' },
]

export const DEFAULT_HOF_TRAJECTORY = [
  { stage: 'Baseline', amount: '₹4L', sub: 'Starting monthly revenue', pct: 16, accent: false },
  { stage: 'Scaled Run-Rate', amount: '₹22L', sub: '+450% across 3 outlets', pct: 69, accent: false },
  { stage: 'Flagship Launch', amount: '₹32L+', sub: 'Single-month peak (150 seats)', pct: 100, accent: true },
]

export const DEFAULT_SERVICE_PLAYBOOKS: Record<
  string,
  { outcome: string; stage: string; deliverables: string[] }
> = {
  'Social Media Management': {
    outcome: 'Brand Authority',
    stage: 'Launch & Retain',
    deliverables: ['Content Calendars', 'Community Growth', 'Monthly Reporting'],
  },
  'Content Strategy': {
    outcome: '12M+ Reach Potential',
    stage: 'Awareness & Scale',
    deliverables: ['Narrative Pillars', 'Reel Hooks', 'Campaign Scripting'],
  },
  'Meta Ads': {
    outcome: 'Revenue & ROAS',
    stage: 'Growth & Scale',
    deliverables: ['Full-Funnel Setup', 'Creative Testing', 'Hyper-Local Targeting'],
  },
  'Creative Direction': {
    outcome: 'Visual Consistency',
    stage: 'Rebrand & Launch',
    deliverables: ['Shoot Direction', 'Visual Identity', 'Ad Art Direction'],
  },
  'AI Automation': {
    outcome: '3× Faster Execution',
    stage: 'Operations Scale',
    deliverables: ['Content Workflows', 'Insight Mining', 'Automated Funnels'],
  },
  'Growth Strategy': {
    outcome: '+450% Scale Playbook',
    stage: 'Multi-Outlet Scale',
    deliverables: ['Market Audit', 'Creator Launches', 'Revenue Roadmaps'],
  },
}

export const DEFAULT_PILLARS = [
  { code: 'I', title: 'Brand Strategy', items: ['Market Positioning', 'Brand Architecture', 'Launch Playbooks', 'Cultural Relevance'] },
  { code: 'II', title: 'Performance & Growth', items: ['Meta Ads Manager', 'Full-Funnel CAC / ROAS', 'Hyper-Local Demand', 'Conversion Testing'] },
  { code: 'III', title: 'Content & Production', items: ['Short-Form Reels', 'Video Direction', 'Editorial Calendars', 'Copywriting'] },
  { code: 'IV', title: 'Modern Operations', items: ['Creator Networks', 'AI-Assisted Workflows', 'Insight Mining', 'Performance Reporting'] },
]

export const DEFAULT_WORKFLOW_PHASES = [
  { num: '01', title: 'Diagnose', subtitle: 'Market & Cultural Audit', desc: 'Map where demand is leaking, what competitors repeat, and where your brand has an authentic cultural edge.', deliverables: ['Audience Research', 'Channel Audit', 'Opportunity Brief'] },
  { num: '02', title: 'Position', subtitle: 'A Clear Point of View', desc: 'Distill complex goals into one unmistakable argument that reads clearly in a boardroom and stops a thumb scroll.', deliverables: ['Narrative Thesis', 'Campaign Pillars', 'Messaging Framework'] },
  { num: '03', title: 'Execute', subtitle: 'Reels, Ads & Creators', desc: 'Bring the story alive across short-form video, paid Meta distribution, creator launches, and fast creative iteration.', deliverables: ['Video Direction', 'Creator Activations', 'Ad Creative Testing'] },
  { num: '04', title: 'Scale', subtitle: 'Measurement & Compounding', desc: 'Double down on what drives actual revenue, cut waste, and turn launch momentum into steady multi-quarter growth.', deliverables: ['Revenue Reporting', 'Retention Loops', 'Quarterly Roadmap'] },
]

export function mergeWithDefaults(raw: any): any {
  const src = raw && typeof raw === 'object' ? raw : {}

  const rawServices = Array.isArray(src.services?.items) ? src.services.items : []
  const mergedServices = rawServices.map((s: any) => {
    const fallback = DEFAULT_SERVICE_PLAYBOOKS[s?.title] || {
      outcome: 'Measurable Growth',
      stage: 'Growth & Scale',
      deliverables: ['Strategy', 'Execution', 'Reporting'],
    }
    return {
      ...s,
      outcome: s?.outcome || fallback.outcome,
      stage: s?.stage || fallback.stage,
      deliverables: Array.isArray(s?.deliverables) && s.deliverables.length > 0 ? s.deliverables : fallback.deliverables,
    }
  })

  const rawProjects = Array.isArray(src.projects?.items) ? src.projects.items : []
  const mergedProjects = rawProjects.map((p: any) => {
    const isHOF = /falafel|hof/i.test(`${p?.client || ''} ${p?.title || ''}`)
    return {
      ...p,
      verticalReels: Array.isArray(p?.verticalReels) ? p.verticalReels : [],
      horizontalReels: Array.isArray(p?.horizontalReels) ? p.horizontalReels : [],
      gallery: Array.isArray(p?.gallery) ? p.gallery : [],
      objectives: Array.isArray(p?.objectives) ? p.objectives : [],
      services: Array.isArray(p?.services) ? p.services : [],
      results: Array.isArray(p?.results) ? p.results : [],
      tools: Array.isArray(p?.tools) ? p.tools : [],
      trajectoryMeta:
        p?.trajectoryMeta !== undefined
          ? p.trajectoryMeta
          : isHOF
            ? '40 → 150 Seats • 3 Surat Outlets • 100+ Creators'
            : '',
      revenueTrajectory: Array.isArray(p?.revenueTrajectory)
        ? p.revenueTrajectory
        : isHOF
          ? DEFAULT_HOF_TRAJECTORY
          : [],
    }
  })

  return {
    ...src,
    settings: {
      siteName: 'Darsh Pandav',
      siteTitle: 'Digital Marketer & Growth Strategist',
      email: 'darshanpandav2@gmail.com',
      phone: '+91 6355840398',
      location: 'Surat, Gujarat, India',
      ...(src.settings || {}),
    },
    hero: {
      tagline: 'Darsh Pandav',
      title: { line1: 'BRAND MANAGER &', line2: 'GROWTH STRATEGIST', line3: '' },
      subtitle: 'I Build Brands Through Strategy, Storytelling & Creative Thinking',
      cta: { primary: 'Case Study', secondary: 'Reels' },
      stats: [
        { value: '2+', label: 'Years Experience' },
        { value: '50+', label: 'Campaigns' },
        { value: '10M+', label: 'Reach' },
        { value: '200%', label: 'Avg Growth' },
      ],
      ...(src.hero || {}),
      stampText: src.hero?.stampText || 'BRAND • GROWTH • STRATEGY • 2026 •',
      positioning:
        src.hero?.positioning ||
        'Turning cultural storytelling, creator launches & Meta Ads into repeatable revenue.',
      badge: {
        label: 'Flagship Result',
        metric: '₹4L → ₹22L / MO',
        note: '+450% revenue scale for House of Falafel across 3 outlets',
        ...(src.hero?.badge || {}),
      },
    },
    brands: {
      tagline: 'Brands',
      title: "I've Worked With",
      description: 'Trusted by leading brands across industries.',
      items: [],
      ...(src.brands || {}),
      disciplines:
        Array.isArray(src.brands?.disciplines) && src.brands.disciplines.length > 0
          ? src.brands.disciplines
          : DEFAULT_DISCIPLINES,
    },
    about: {
      tagline: 'About Me',
      title: 'Building Brands That Dominate',
      description: '',
      profileImage: '',
      skills: [],
      ...(src.about || {}),
      sectionLabel: src.about?.sectionLabel || '01 — Brand Manager Manifesto',
      sectionRight: src.about?.sectionRight || 'Strategy • Content • Revenue',
      headline: {
        line1: 'BUILDING',
        line2: 'BRANDS THAT',
        highlight: 'DOMINATE',
        ...(src.about?.headline || {}),
      },
      thesisPoints:
        Array.isArray(src.about?.thesisPoints) && src.about.thesisPoints.length > 0
          ? src.about.thesisPoints
          : DEFAULT_THESIS_POINTS,
      collage: {
        featuredLabel: 'Featured Campaign',
        featuredClient: '',
        badgeTop: '₹4L → ₹22L',
        badgeValue: '450%',
        badgeLabel: 'Monthly Growth',
        mainImage: '',
        secondaryImage: '',
        ...(src.about?.collage || {}),
      },
      impact:
        Array.isArray(src.about?.impact) && src.about.impact.length > 0
          ? src.about.impact
          : DEFAULT_ABOUT_IMPACT,
    },
    projects: {
      tagline: 'Portfolio',
      title: 'Featured Work',
      description:
        'Multi-outlet growth campaigns, short-form storytelling, and brand positioning built for measurable commercial impact.',
      ...(src.projects || {}),
      sectionLabel: src.projects?.sectionLabel || '02 — Flagship Growth Proof',
      items: mergedProjects,
    },
    contentShowcase: {
      labels: {
        verticalReels: 'Vertical Videos',
        horizontalReels: 'Horizontal Videos',
        verticalPosts: 'Vertical Posts',
        horizontalPosts: 'Horizontal Posts',
      },
      verticalReels: [],
      horizontalReels: [],
      verticalPosts: [],
      horizontalPosts: [],
      ...(src.contentShowcase || {}),
      titleTop: src.contentShowcase?.titleTop || "WHAT'S UP",
      titleBottom: src.contentShowcase?.titleBottom || 'on socials',
      followText: src.contentShowcase?.followText || 'Follow Darsh on social media',
    },
    services: {
      tagline: 'Services',
      title: 'What I Do',
      description: '',
      ...(src.services || {}),
      sectionLabel: src.services?.sectionLabel || '03 — Campaign Playbook',
      sectionRight: src.services?.sectionRight || 'Deliverables & KPIs',
      items: mergedServices,
    },
    pillars: {
      sectionLabel: src.pillars?.sectionLabel || '04 — Disciplines',
      sectionRight: src.pillars?.sectionRight || 'Four Strategic Pillars',
      items:
        Array.isArray(src.pillars?.items) && src.pillars.items.length > 0
          ? src.pillars.items
          : DEFAULT_PILLARS,
    },
    workflow: {
      tagline: 'Process',
      title: 'How I Work',
      description: '',
      steps: [],
      ...(src.workflow || {}),
      sectionLabel: src.workflow?.sectionLabel || '05 — Growth Operating System',
      phases:
        Array.isArray(src.workflow?.phases) && src.workflow.phases.length > 0
          ? src.workflow.phases
          : DEFAULT_WORKFLOW_PHASES,
    },
    timeline: {
      tagline: 'Journey',
      title: 'My Timeline',
      description: '',
      items: [],
      ...(src.timeline || {}),
      sectionLabel: src.timeline?.sectionLabel || '06 — Track Record',
      sectionRight: src.timeline?.sectionRight || 'Career & Education',
    },
    testimonials: {
      tagline: 'Testimonials',
      title: 'Client Success',
      items: [],
      ...(src.testimonials || {}),
      enabled: src.testimonials?.enabled !== false,
      sectionLabel: src.testimonials?.sectionLabel || '07 — Client Notes',
    },
    contact: {
      tagline: 'Contact',
      title: "Let's build something extraordinary",
      description: '',
      socials: [],
      ...(src.contact || {}),
      footerHeadline: {
        line1: 'ALWAYS',
        line2: 'SCALING',
        line3: 'BRANDS',
        ...(src.contact?.footerHeadline || {}),
      },
    },
  }
}
