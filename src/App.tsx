import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  Film,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Play,
  Send,
  Smartphone,
  Sparkles,
  Youtube,
} from 'lucide-react';
import {
  ANDROID_APPS,
  CREATIVE_SKILLS,
  DEV_SKILLS,
  EXPERIENCE_TIMELINE,
  FEATURED_SHOWREEL,
  IMAGES,
  METRICS,
  PERSONAL_INFO,
  PORTFOLIO_ITEMS,
  PRICING_PACKAGES,
  SERVICES,
  SOCIAL_LINKS,
  TESTIMONIALS,
  type PortfolioCategory,
  type PortfolioItem,
  type ServiceItem,
} from './data/portfolio';
import {
  AnimatedCounter,
  CustomCursor,
  Preloader,
  Reveal,
  TypingRole,
} from './components/InteractiveEffects';
import { Navbar } from './components/Navbar';
import { LightboxModal } from './components/LightboxModal';
import { AppDeviceArtwork, PortfolioArtwork } from './components/SectionVisuals';

const FILTER_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Video Editing',
  'Motion Graphics',
  'Reels',
];

const MARQUEE_ITEMS = [
  'Video Editing',
  'Motion Graphics',
  'Color Grading',
  'YouTube Retention',
  'Reels & Shorts',
  'Logo Animation',
  'Android (Java)',
  'XML · Firebase · SQLite',
];

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--accent)]';
  switch (name) {
    case 'film':
      return <Film className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'youtube':
      return <Youtube className={cls} />;
    case 'smartphone':
      return <Smartphone className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
  }
}

export default function App() {
  // Dark / Light mode persisted to localStorage
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light') return false;
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  // Portfolio filtering & lightbox
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedMedia, setSelectedMedia] = useState<PortfolioItem | null>(null);

  const filteredPortfolio =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  // Testimonials carousel (auto-sliding with pause on hover)
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (carouselPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  // Contact form state & validation
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: 'Video Editing' as 'Video Editing' | 'Motion Graphics' | 'Android App',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSelectPlan = (projectType: 'Video Editing' | 'Motion Graphics' | 'Android App', planName: string) => {
    setFormState((prev) => ({
      ...prev,
      projectType,
      message: prev.message || `Hi Al Amin, I'm interested in the ${planName} package for my upcoming project.`,
    }));
    setSubmitted(false);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formState.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formState.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(formState.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (formState.message.trim().length < 12) {
      errors.message = 'Please share a short project brief (at least 12 characters).';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTestimonial = TESTIMONIALS[testimonialIndex];

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Preloader />
      <CustomCursor />

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        {/* =================================================================
            1. HERO SECTION — Balanced 2-Column Split + Metric Strip Below
            ================================================================= */}
        <section className="hero-ambient-glow relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Hierarchy, typing role, tagline & CTAs */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-sm font-medium text-[var(--text-muted)]">
                  {PERSONAL_INFO.location} · {PERSONAL_INFO.availability}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-[var(--text)]">
                  {PERSONAL_INFO.name}
                </h1>

                <p className="mt-3 font-display text-xl font-semibold text-[var(--accent)] sm:text-2xl">
                  <TypingRole roles={PERSONAL_INFO.roles} />
                </p>

                <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-[var(--text)] sm:text-xl">
                  “{PERSONAL_INFO.tagline}”
                </p>

                <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
                  {PERSONAL_INFO.shortIntro}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#portfolio"
                    className="btn-accent inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold"
                  >
                    View My Work
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="btn-outline inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold"
                  >
                    Hire Me
                  </a>
                </div>
              </div>

              {/* Right Column: Portrait visual card matching column height */}
              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0F1A] shadow-[0_24px_60px_-28px_rgba(0,168,255,0.45)] sm:min-h-[460px] lg:min-h-0">
                  <img
                    src={IMAGES.portrait}
                    alt="Portrait of Md Al Amin, Video Editor, Motion Graphics Designer and Android App Developer"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="text-xs text-[#C7D2E3]">
                        CSE Graduate · Visual &amp; Mobile Craft
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMedia(FEATURED_SHOWREEL)}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-black/55 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Showreel
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column metric strip below hero split */}
            <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-8 lg:mt-16 lg:grid-cols-4 lg:gap-8">
              {METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">{metric.label}</p>
                  <p className="mt-0.5 text-xs text-[var(--text-subtle)]">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle editorial marquee divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)] py-3.5"
        >
          <div className="marquee-track flex items-center gap-10 whitespace-nowrap text-xs font-medium tracking-wider text-[var(--text-subtle)] uppercase">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((word, idx) => (
              <span key={idx} className="inline-flex items-center gap-10">
                <span>{word}</span>
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              </span>
            ))}
          </div>
        </div>

        {/* =================================================================
            2. ABOUT ME
            ================================================================= */}
        <section id="about" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0F1A]">
                    <img
                      src={IMAGES.showreelStudio}
                      alt="Color grading and video editing workstation"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/11] w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D]/60 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm font-medium text-[var(--accent)]">About Me</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    Storytelling instinct meets engineering discipline.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)]">
                    {PERSONAL_INFO.bio}
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                      <div>
                        <p className="text-xs text-[var(--text-subtle)]">Education</p>
                        <p className="mt-0.5 text-sm font-semibold text-[var(--text)]">
                          {PERSONAL_INFO.education}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                      <div>
                        <p className="text-xs text-[var(--text-subtle)]">Base &amp; Remote Work</p>
                        <p className="mt-0.5 text-sm font-semibold text-[var(--text)]">
                          {PERSONAL_INFO.location} · Serving clients worldwide
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* =================================================================
            3. SKILLS & SOFTWARE
            ================================================================= */}
        <section
          id="skills"
          className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[var(--accent)]">Skills &amp; Software</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  Two disciplines, one focused toolkit.
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Creative Stack */}
              <Reveal>
                <div className="surface-card h-full rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                    <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                      Creative &amp; Post-Production
                    </h3>
                    <span className="text-xs text-[var(--text-subtle)]">{CREATIVE_SKILLS.length} tools</span>
                  </div>
                  <div className="mt-6 space-y-5">
                    {CREATIVE_SKILLS.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-[var(--text)]">
                            {skill.name}
                          </span>
                          <span className="tabular-nums text-xs font-medium text-[var(--accent)]">
                            {skill.level}%
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[var(--text-subtle)]">{skill.note}</p>
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                          <div
                            className="skill-fill h-full rounded-full"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Development Stack */}
              <Reveal delay={100}>
                <div className="surface-card h-full rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                    <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                      Android &amp; Engineering
                    </h3>
                    <span className="text-xs text-[var(--text-subtle)]">{DEV_SKILLS.length} tools</span>
                  </div>
                  <div className="mt-6 space-y-5">
                    {DEV_SKILLS.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-[var(--text)]">
                            {skill.name}
                          </span>
                          <span className="tabular-nums text-xs font-medium text-[var(--accent)]">
                            {skill.level}%
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[var(--text-subtle)]">{skill.note}</p>
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                          <div
                            className="skill-fill h-full rounded-full"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* =================================================================
            4. SERVICES
            ================================================================= */}
        <section id="services" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[var(--accent)]">Services</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    Built for attention on screen and speed in hand.
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-[var(--text-muted)]">
                  End-to-end execution across video post-production, motion identity, and Android mobile apps.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service, idx) => (
                <Reveal key={service.number} delay={idx * 45}>
                  <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
                          <ServiceIcon name={service.icon} />
                        </div>
                        <span className="tabular-nums text-xs font-medium text-[var(--text-subtle)]">
                          {service.number}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-[var(--text)]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {service.description}
                      </p>
                    </div>
                    <p className="mt-6 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-subtle)]">
                      {service.deliverables}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            5. PORTFOLIO / SHOWREEL
            ================================================================= */}
        <section
          id="portfolio"
          className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[var(--accent)]">Portfolio &amp; Showreel</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    Selected films, motion systems &amp; reels.
                  </h2>
                </div>

                {/* Interactive Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter portfolio projects"
                  className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1"
                >
                  {FILTER_CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(category)}
                        className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                          active
                            ? 'bg-[var(--accent)] text-[#030712] shadow-sm'
                            : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Featured Showreel Banner */}
            <Reveal className="mt-10">
              <button
                type="button"
                onClick={() => setSelectedMedia(FEATURED_SHOWREEL)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#05070D] text-left transition-all hover:border-[var(--accent)]"
              >
                <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden sm:aspect-[21/9]">
                  <img
                    src={FEATURED_SHOWREEL.thumbnail}
                    alt={FEATURED_SHOWREEL.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/40 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#00E5FF]/60 bg-[#05070D]/70 text-white shadow-[0_0_40px_rgba(0,168,255,0.45)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play className="ml-0.5 h-7 w-7 fill-[#00E5FF] text-[#00E5FF]" />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-end sm:p-8">
                    <div>
                      <p className="text-xs font-medium text-[#00E5FF]">
                        Featured Showreel · {FEATURED_SHOWREEL.year} · {FEATURED_SHOWREEL.duration}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                        {FEATURED_SHOWREEL.title}
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-white/80">
                      {FEATURED_SHOWREEL.tools}
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>

            {/* Filterable Gallery Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPortfolio.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedMedia(item)}
                  className="surface-card group flex flex-col overflow-hidden rounded-2xl text-left"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#05070D]">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <PortfolioArtwork
                        variant={item.visualVariant || 'typography'}
                        title={item.title}
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                    <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:border-[#00E5FF] group-hover:text-[#00E5FF]">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[var(--text-subtle)]">
                        {item.category} · {item.year} · {item.duration}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.summary}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 text-xs font-medium text-[var(--text-subtle)] border-t border-[var(--border)]">
                      {item.client}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            6. ANDROID APPS
            ================================================================= */}
        <section id="apps" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[var(--accent)]">Android Apps (Java)</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    Practical mobile apps built with Java &amp; XML.
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-[var(--text-muted)]">
                  Real-world tools for cooperative society accounting and online retail built in Android Studio.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {ANDROID_APPS.map((app, idx) => (
                <Reveal key={app.id} delay={idx * 80}>
                  <article className="surface-card flex h-full flex-col overflow-hidden rounded-2xl">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#05070D]">
                      <AppDeviceArtwork variant={app.visualVariant} name={app.name} />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <p className="text-xs text-[var(--text-subtle)]">{app.category}</p>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold text-[var(--text)]">
                          {app.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                          {app.description}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
                          {app.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs text-[var(--text-muted)]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <p className="mt-5 text-xs font-medium text-[var(--accent)]">
                          {app.techStack}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-5">
                        <a
                          href={app.playStoreUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-accent inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm"
                        >
                          Play Store
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={app.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-outline inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm"
                        >
                          GitHub
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            7. EXPERIENCE & EDUCATION TIMELINE
            ================================================================= */}
        <section
          id="experience"
          className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[var(--accent)]">Experience &amp; Education</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  The path so far.
                </h2>
              </div>
            </Reveal>

            <div className="relative mt-12 space-y-10 pl-8 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-[var(--border-strong)] sm:pl-10">
              {EXPERIENCE_TIMELINE.map((entry, idx) => (
                <Reveal key={entry.role} delay={idx * 60}>
                  <article className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-elevated)] sm:-left-10"
                    />
                    <div className="surface-card rounded-2xl p-6">
                      <p className="text-xs font-medium text-[var(--accent)]">
                        {entry.period} · {entry.type}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--text)]">
                        {entry.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text-subtle)]">
                        {entry.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                        {entry.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            8. TESTIMONIALS (Auto-sliding Carousel)
            ================================================================= */}
        <section id="testimonials" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-medium text-[var(--accent)]">Client Words</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    Feedback from collaborators.
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIndex(
                        (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Reveal>

            <div
              className="surface-card mt-10 rounded-2xl p-7 sm:p-10"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              <blockquote className="text-lg leading-relaxed text-[var(--text)] sm:text-xl">
                “{currentTestimonial.quote}”
              </blockquote>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-display text-sm font-bold text-[var(--accent)]">
                    {currentTestimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">
                      {currentTestimonial.name}
                    </p>
                    <p className="text-xs text-[var(--text-subtle)]">
                      {currentTestimonial.role} · {currentTestimonial.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === testimonialIndex}
                      aria-label={`Show testimonial from ${t.name}`}
                      onClick={() => setTestimonialIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === testimonialIndex
                          ? 'w-7 bg-[var(--accent)]'
                          : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--accent)]/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            9. PRICING PACKAGES (Video Editing)
            ================================================================= */}
        <section
          id="pricing"
          className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[var(--accent)]">Pricing</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  Simple packages for video editing.
                </h2>
                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  Need a retainer or an Android app estimate? Reach out below for a tailored quote.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PRICING_PACKAGES.map((pkg, idx) => (
                <Reveal key={pkg.id} delay={idx * 70}>
                  <article
                    className={`surface-card flex h-full flex-col justify-between rounded-2xl p-7 ${
                      pkg.highlighted
                        ? 'border-[var(--accent)]/60 shadow-[0_18px_48px_-24px_var(--accent-glow)]'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                          {pkg.name}
                        </h3>
                        {pkg.highlighted && (
                          <span className="text-xs font-semibold text-[var(--accent)]">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <p className="mt-4 flex items-baseline gap-2">
                        <span className="font-display text-4xl font-bold tabular-nums text-[var(--text)]">
                          {pkg.price}
                        </span>
                        <span className="text-xs text-[var(--text-subtle)]">{pkg.cadence}</span>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                        {pkg.description}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[var(--border)] pt-6">
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectPlan(pkg.projectType, pkg.name)}
                      className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold ${
                        pkg.highlighted ? 'btn-accent' : 'btn-outline'
                      }`}
                    >
                      Choose {pkg.name}
                    </button>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            10. CONTACT
            ================================================================= */}
        <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="text-sm font-medium text-[var(--accent)]">Contact</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  Let’s build your next video or app.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                  Share a quick note about your footage, brand goals, or mobile app idea. I typically reply within 24 hours.
                </p>

                <div className="mt-8 space-y-4 border-t border-[var(--border)] pt-6">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex min-w-0 items-center gap-3 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span className="truncate">{PERSONAL_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-[var(--accent)]" />
                    Message on WhatsApp
                  </a>
                </div>

                <div className="mt-8 border-t border-[var(--border)] pt-6">
                  <p className="text-xs font-medium text-[var(--text-subtle)]">Social Profiles</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                      >
                        {social.label}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={90} className="lg:col-span-7">
                <form
                  onSubmit={handleFormSubmit}
                  noValidate
                  className="surface-card rounded-2xl p-6 sm:p-8"
                >
                  {submitted ? (
                    <div className="flex flex-col items-start gap-4 py-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Check className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                        Message received!
                      </h3>
                      <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                        Thanks, {formState.name}. Your {formState.projectType} inquiry has been captured in this preview. For instant delivery, email{' '}
                        <a
                          href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                            `Project Inquiry: ${formState.projectType}`
                          )}&body=${encodeURIComponent(formState.message)}`}
                          className="font-medium text-[var(--accent)] underline underline-offset-4"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormState({
                            name: '',
                            email: '',
                            projectType: 'Video Editing',
                            message: '',
                          });
                        }}
                        className="btn-outline mt-2 inline-flex min-h-[42px] items-center rounded-lg px-5 py-2 text-sm font-semibold"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-medium text-[var(--text)]"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={formState.name}
                            onChange={(e) => {
                              setFormState((s) => ({ ...s, name: e.target.value }));
                              if (formErrors.name) setFormErrors((err) => ({ ...err, name: '' }));
                            }}
                            placeholder="Your full name"
                            className="mt-2 min-h-[46px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:outline-none"
                          />
                          {formErrors.name && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
                              {formErrors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-medium text-[var(--text)]"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={formState.email}
                            onChange={(e) => {
                              setFormState((s) => ({ ...s, email: e.target.value }));
                              if (formErrors.email) setFormErrors((err) => ({ ...err, email: '' }));
                            }}
                            placeholder="you@example.com"
                            className="mt-2 min-h-[46px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:outline-none"
                          />
                          {formErrors.email && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
                              {formErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-type"
                          className="block text-sm font-medium text-[var(--text)]"
                        >
                          Project Type
                        </label>
                        <select
                          id="contact-type"
                          value={formState.projectType}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              projectType: e.target.value as
                                | 'Video Editing'
                                | 'Motion Graphics'
                                | 'Android App',
                            }))
                          }
                          className="mt-2 min-h-[46px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                        >
                          <option value="Video Editing">Video Editing</option>
                          <option value="Motion Graphics">Motion Graphics</option>
                          <option value="Android App">Android App</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-[var(--text)]"
                        >
                          Project Details
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={formState.message}
                          onChange={(e) => {
                            setFormState((s) => ({ ...s, message: e.target.value }));
                            if (formErrors.message)
                              setFormErrors((err) => ({ ...err, message: '' }));
                          }}
                          placeholder="Tell me about your timeline, references, or goals..."
                          className="mt-2 w-full resize-none rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:outline-none"
                        />
                        {formErrors.message && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
                            {formErrors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="btn-accent inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold sm:w-auto"
                      >
                        Send Message
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          11. FOOTER
          ================================================================= */}
      <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)] py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <a
                href="#top"
                className="font-display text-xl font-bold tracking-tight text-[var(--text)]"
              >
                {PERSONAL_INFO.name}
              </a>
              <p className="mt-1 text-xs text-[var(--text-subtle)]">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]">
              <a href="#about" className="hover:text-[var(--accent)]">About</a>
              <a href="#services" className="hover:text-[var(--accent)]">Services</a>
              <a href="#portfolio" className="hover:text-[var(--accent)]">Work</a>
              <a href="#apps" className="hover:text-[var(--accent)]">Apps</a>
              <a href="#pricing" className="hover:text-[var(--accent)]">Pricing</a>
              <a href="#contact" className="hover:text-[var(--accent)]">Contact</a>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="btn-outline inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-subtle)] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--accent)]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Lightbox Video Modal */}
      <LightboxModal item={selectedMedia} onClose={() => setSelectedMedia(null)} />
    </div>
  );
}
