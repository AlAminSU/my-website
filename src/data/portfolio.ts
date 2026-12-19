/**
 * ============================================================================
 * PORTFOLIO DATA — Edit your personal details, links, images & projects here
 * ============================================================================
 * All generated assets live in /src/assets/images/.
 * Replace any placeholder URLs (social links, YouTube/Vimeo embeds, Play Store,
 * GitHub, WhatsApp number) with your live links when publishing.
 */

export const IMAGES = {
  showreelStudio: '/src/assets/images/hero_showreel_studio_1797693842613.jpg',
  portrait: '/src/assets/images/portrait_md_al_amin_1797693845924.jpg',
  commercialEdit: '/src/assets/images/portfolio_commercial_edit_1797693845846.jpg',
  motionGraphics: '/src/assets/images/portfolio_motion_graphics_1797693845527.jpg',
  reelsVertical: '/src/assets/images/portfolio_reels_vertical_1797693847511.jpg',
  androidShowcase: '/src/assets/images/android_app_showcase_1797693845834.jpg',
} as const;

export const PERSONAL_INFO = {
  name: 'Md Al Amin',
  monogram: 'MA',
  title: 'Video Editor, Motion Graphics Designer & Android App Developer',
  roles: ['Video Editor', 'Motion Graphics Designer', 'Android App Developer'],
  education: 'BSc in Computer Science & Engineering (CSE)',
  tagline:
    'I turn raw footage into stories that move people, and ideas into apps that work.',
  shortIntro:
    'BSc in CSE graduate from Bangladesh blending cinematic post-production, bespoke motion design, and reliable Android app development using Java.',
  bio: 'I am Md Al Amin, a Computer Science & Engineering (CSE) graduate from Bangladesh who combines visual creativity with strong technical execution. I craft engaging video edits, clean motion graphics, and color-graded brand stories while building practical Android applications in Java using Android Studio, XML layouts, Firebase, SQLite, and REST APIs. Whether on a film timeline or inside an app screen, my focus is clarity, smooth flow, and real-world reliability.',
  location: 'Bangladesh',
  email: 'mdalamin02536@gmail.com',
  // Replace with your real WhatsApp number (digits only with country code for wa.me)
  phoneDisplay: '+880 1XXX-XXXXXX',
  whatsappUrl: 'https://wa.me/8801XXXXXXXXX',
  availability: 'Available for freelance & full-time roles',
};

// Replace these values with your exact project numbers
export const METRICS = [
  { value: 4, suffix: '+', label: 'Years of Experience', detail: 'Video, motion & Java Android' },
  { value: 120, suffix: '+', label: 'Projects Completed', detail: 'Films, reels & mobile apps' },
  { value: 65, suffix: '+', label: 'Happy Clients', detail: 'Creators, brands & businesses' },
  { value: 98, suffix: '%', label: 'On-Time Delivery', detail: 'Across global timezones' },
];

export interface SkillItem {
  name: string;
  level: number;
  note: string;
}

export const CREATIVE_SKILLS: SkillItem[] = [
  { name: 'After Effects', level: 92, note: 'Motion graphics, kinetic type & VFX' },
  { name: 'Premiere Pro', level: 95, note: 'Narrative pacing, YouTube & commercial cuts' },
  { name: 'DaVinci Resolve', level: 88, note: 'Color grading, LUT design & finishing' },
  { name: 'CapCut', level: 90, note: 'Fast-paced Reels, Shorts & viral captions' },
  { name: 'Photoshop', level: 86, note: 'Thumbnails, compositing & key visuals' },
];

export const DEV_SKILLS: SkillItem[] = [
  { name: 'Android (Java)', level: 90, note: 'Native Android apps built strictly with Java' },
  { name: 'Android Studio', level: 92, note: 'Gradle builds, debugging, profiling & releases' },
  { name: 'XML Layouts', level: 90, note: 'Responsive Material UI & ConstraintLayout' },
  { name: 'Firebase', level: 86, note: 'Auth, Realtime DB / Firestore & Cloud Storage' },
  { name: 'SQLite', level: 84, note: 'Offline-first local records & account storage' },
  { name: 'REST API', level: 82, note: 'JSON integration, Retrofit / Volley networking' },
  { name: 'Git / GitHub', level: 86, note: 'Version control & collaborative repositories' },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
  icon: 'film' | 'sparkles' | 'palette' | 'youtube' | 'smartphone' | 'layers' | 'code';
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Video Editing',
    description:
      'Story-driven cuts with intentional pacing, crisp sound design, and seamless transitions for brands and documentaries.',
    deliverables: '4K Export · Sound Design · Clean Cut',
    icon: 'film',
  },
  {
    number: '02',
    title: 'Motion Graphics',
    description:
      'Custom 2D/3D explainer animations, broadcast lower-thirds, kinetic typography, and product launch visuals.',
    deliverables: 'After Effects · Source Files · Alpha Render',
    icon: 'sparkles',
  },
  {
    number: '03',
    title: 'Color Grading',
    description:
      'Balanced, cinematic looks graded in DaVinci Resolve to give footage cohesion, depth, and emotional tone.',
    deliverables: 'Rec.709 / Log · Skin Tones · Custom Look',
    icon: 'palette',
  },
  {
    number: '04',
    title: 'YouTube Content Editing',
    description:
      'High-retention long-form edits built around viewer hooks, pattern interrupts, B-roll layering, and clear audio.',
    deliverables: 'Hooks · Captions · Retention Pacing',
    icon: 'youtube',
  },
  {
    number: '05',
    title: 'Reels & Shorts Editing',
    description:
      'Vertical edits tailored for Instagram Reels, TikTok, and YouTube Shorts with crisp captions and energetic rhythm.',
    deliverables: '9:16 Master · Dynamic Captions · SFX',
    icon: 'smartphone',
  },
  {
    number: '06',
    title: 'Logo Animation',
    description:
      'Memorable brand intros, stingers, and minimalist vector reveals ready for video intros, websites, and presentations.',
    deliverables: 'MP4 · Transparent MOV · Lottie Ready',
    icon: 'layers',
  },
  {
    number: '07',
    title: 'Android App Development (Java)',
    description:
      'Dependable, responsive native Android applications engineered in Java using Android Studio, XML layouts, Firebase, SQLite, and REST APIs.',
    deliverables: 'Java · XML UI · Firebase / SQLite',
    icon: 'code',
  },
];

export type PortfolioCategory = 'All' | 'Video Editing' | 'Motion Graphics' | 'Reels';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  client: string;
  year: string;
  duration: string;
  tools: string;
  summary: string;
  thumbnail?: string;
  visualVariant?: 'timeline' | 'typography' | 'grades' | 'social';
  /** Replace with a real YouTube/Vimeo embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID) */
  videoEmbedUrl?: string;
  /** Optional direct MP4 file URL */
  videoFileUrl?: string;
}

export const FEATURED_SHOWREEL: PortfolioItem = {
  id: 'showreel-2026',
  title: 'Showreel — Film, Motion & Color',
  category: 'Video Editing',
  client: 'Selected Commercial & Creator Work',
  year: '2026',
  duration: '01:48',
  tools: 'Premiere Pro · After Effects · DaVinci Resolve',
  summary:
    'A curated montage of commercial cuts, broadcast motion identity packages, short-form retention reels, and cinema color grades produced over the last two years.',
  thumbnail: IMAGES.showreelStudio,
  // Replace with your YouTube/Vimeo embed link:
  // videoEmbedUrl: 'https://www.youtube.com/embed/YOUR_SHOWREEL_ID',
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'night-coupe-commercial',
    title: 'Midnight Drive — Automotive Spec Ad',
    category: 'Video Editing',
    client: 'Velocity Media Lab',
    year: '2026',
    duration: '01:15',
    tools: 'DaVinci Resolve · Premiere Pro',
    summary:
      'High-contrast night tunnel commercial edited on the beat with layered engine foley, speed ramps, and cool steel-blue cinema grading.',
    thumbnail: IMAGES.commercialEdit,
  },
  {
    id: 'obsidian-brand-opener',
    title: 'Obsidian Ribbon — Broadcast Opener',
    category: 'Motion Graphics',
    client: 'Northlight Studio',
    year: '2026',
    duration: '00:42',
    tools: 'After Effects · Illustrator',
    summary:
      'Sculptural glass-inspired title sequence and modular lower-thirds package engineered for keynote launches and digital campaigns.',
    thumbnail: IMAGES.motionGraphics,
  },
  {
    id: 'urban-night-reel',
    title: 'City Pulse — Creator Documentary Reel',
    category: 'Reels',
    client: 'Streetframe Collective',
    year: '2025',
    duration: '00:54',
    tools: 'Premiere Pro · After Effects',
    summary:
      'Fast-paced vertical documentary edit capturing handheld street filmmaking with kinetic subtitle treatments and crisp match cuts.',
    thumbnail: IMAGES.reelsVertical,
  },
  {
    id: 'kinetic-launch-film',
    title: 'Signal Zero — SaaS Product Launch',
    category: 'Motion Graphics',
    client: 'MetricFlow',
    year: '2025',
    duration: '01:30',
    tools: 'After Effects · Photoshop',
    summary:
      'Clean UI choreography, smooth camera moves, and crisp typographic storytelling built to turn technical product specs into a sharp launch film.',
    visualVariant: 'typography',
  },
  {
    id: 'creator-doc-cut',
    title: 'Behind the Build — YouTube Essay Edit',
    category: 'Video Editing',
    client: 'TechCraft Channel',
    year: '2025',
    duration: '12:08',
    tools: 'Premiere Pro · DaVinci Resolve',
    summary:
      'Retention-focused long-form essay edit combining tight A-roll trimming, structured chapter cards, animated diagrams, and subtle room tone grading.',
    visualVariant: 'timeline',
  },
  {
    id: 'retention-shorts-pack',
    title: 'High-Retention Shorts Series (Vol. 04)',
    category: 'Reels',
    client: 'Founder Daily',
    year: '2026',
    duration: '00:38',
    tools: 'Premiere Pro · After Effects',
    summary:
      'Batch of 15 vertical shorts designed for Instagram Reels and YouTube Shorts with rapid 3-second visual hooks and clean editorial typography.',
    visualVariant: 'social',
  },
];

export interface AndroidAppItem {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  techStack: string;
  visualVariant: 'samiti' | 'ecommerce';
  playStoreUrl: string;
  githubUrl: string;
}

export const ANDROID_APPS: AndroidAppItem[] = [
  {
    id: 'samiti-management-app',
    name: 'Samiti Management App',
    category: 'Finance · Cooperative Society',
    description:
      'A cooperative society (samiti) management app where monthly member subscriptions and deposits are recorded cleanly and monthly accounts are maintained accurately.',
    features: [
      'Member list & profile management',
      'Monthly payment (taka) entry',
      'Due / paid status tracking',
      'Monthly and yearly account reports',
      'Live total fund balance calculation',
    ],
    techStack: 'Java · Android Studio · XML · Firebase / SQLite',
    visualVariant: 'samiti',
    // Replace with your live Play Store & GitHub URLs
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'ecommerce-clothing-app',
    name: 'E-commerce Clothing App',
    category: 'Shopping · Retail Business',
    description:
      'An online clothing business app built for smooth mobile browsing, clear product presentation, fast checkout, and transparent post-order updates.',
    features: [
      'Structured product categories',
      'Detailed product view & sizing',
      'Interactive shopping cart',
      'Streamlined order placement',
      'Real-time order status tracking',
    ],
    techStack: 'Java · Android Studio · XML · Firebase',
    visualVariant: 'ecommerce',
    // Replace with your live Play Store & GitHub URLs
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com/',
  },
];

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  type: 'Work' | 'Education';
  description: string;
}

// Replace work entries with your exact companies, roles, and dates
export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    period: '2024 – Present',
    role: 'Freelance Video Editor & Motion Graphics Designer',
    organization: 'Independent · Remote (Bangladesh & Global)',
    type: 'Work',
    description:
      'Partnering with YouTube creators, tech startups, and digital brands on high-retention edits, kinetic brand openers, color grading, and short-form content systems.',
  },
  {
    period: '2023 – Present',
    role: 'Android App Developer (Java)',
    organization: 'Independent / Client Projects (Replace Company)',
    type: 'Work',
    description:
      'Designed and developed native Android applications in Java using Android Studio and XML layouts, integrating Firebase, SQLite offline databases, and REST APIs for business and cooperative clients.',
  },
  {
    period: '2022 – 2023',
    role: 'Junior Motion Graphics Designer & Editor',
    organization: 'Creative Studio Placeholder (Replace Company)',
    type: 'Work',
    description:
      'Edited commercial cuts, social media reels, logo reveals, and promotional graphics under tight turnaround schedules using Premiere Pro and After Effects.',
  },
  {
    period: 'Graduated (CSE)',
    role: 'BSc in Computer Science & Engineering',
    organization: 'University · Bangladesh (Replace Institution)',
    type: 'Education',
    description:
      'Focused on software engineering, Java programming, data structures, databases, Android mobile development, and multimedia systems.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Tanvir Rahman',
    role: 'Creative Producer',
    company: 'Dhaka Digital Media',
    quote:
      'Al Amin turned hours of messy raw interviews into a sharp 10-minute story with effortless pacing and clean color grading. Our audience retention jumped noticeably on the very first upload.',
    initials: 'TR',
  },
  {
    id: 't2',
    name: 'Sarah Jenkins',
    role: 'Founder',
    company: 'MetricFlow Labs',
    quote:
      'Rare combination of visual taste and engineering logic. He built our product launch animation in After Effects and later delivered a rock-solid Java Android prototype with clean XML layouts.',
    initials: 'SJ',
  },
  {
    id: 't3',
    name: 'Nafis Karim',
    role: 'Tech YouTube Creator',
    company: '180K+ Subscribers',
    quote:
      'Every Reel and YouTube essay comes back crisp, sound-designed, and ready to post. He understands viewer attention without drowning videos in noisy gimmicks.',
    initials: 'NK',
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  cadence: string;
  description: string;
  highlighted?: boolean;
  projectType: 'Video Editing' | 'Motion Graphics' | 'Android App';
  features: string[];
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$45',
    cadence: 'per video · up to 5 min',
    description: 'Ideal for clean talking-head edits, Reels, or quick creator cuts.',
    projectType: 'Video Editing',
    features: [
      'Clean cut, pacing & audio balance',
      'Subtle transitions & music sync',
      'Animated captions (on Reels/Shorts)',
      '1080p HD final export',
      '2 revision rounds included',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '$120',
    cadence: 'per video · up to 12 min',
    description: 'Built for YouTube channels and growing brands focused on retention.',
    highlighted: true,
    projectType: 'Video Editing',
    features: [
      'Full narrative edit + B-roll layering',
      'Custom motion graphics & lower-thirds',
      'DaVinci Resolve color grading',
      'Layered sound design & SFX',
      '4K export + 3 revision rounds',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$260',
    cadence: 'per project · custom scope',
    description: 'Commercial films, broadcast motion packages, or full launch assets.',
    projectType: 'Motion Graphics',
    features: [
      'Advanced After Effects motion design',
      'Custom logo animation & title sequence',
      'Cinema color grade & master audio mix',
      '16:9 master + 2 vertical cutdowns',
      'Priority delivery + source project option',
    ],
  },
];

// Replace with your real social media profile links
export const SOCIAL_LINKS = [
  { label: 'YouTube', href: 'https://youtube.com/', handle: '@mdalamin' },
  { label: 'Instagram', href: 'https://instagram.com/', handle: '@mdalamin' },
  { label: 'Facebook', href: 'https://facebook.com/', handle: 'Md Al Amin' },
  { label: 'LinkedIn', href: 'https://linkedin.com/', handle: 'in/mdalamin' },
  { label: 'Behance', href: 'https://behance.net/', handle: 'behance.net' },
  { label: 'GitHub', href: 'https://github.com/', handle: 'github.com' },
];
