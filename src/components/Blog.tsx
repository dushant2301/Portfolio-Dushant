import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Link2,
  X,
} from 'lucide-react';
import { BLOG_CATEGORIES, SITE_URL, blogsData } from '../data/blogs';
import { BlogCategory, BlogPost } from '../types';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_TITLE = 'Dushant Sewatkar | Portfolio & Engineering Blog';
const DEFAULT_DESCRIPTION =
  'Portfolio and engineering blog of Dushant Sewatkar — B.Tech CSE student building full-stack web apps, offline-first healthcare tools, and clean UI systems.';
const DEFAULT_KEYWORDS =
  'Dushant Sewatkar, developer portfolio, engineering blog, React, Firebase, SQLite, Supabase, GSAP, HealthTech, Cybersecurity';

function setMetaTag(selector: string, attrs: Record<string, string>, content: string) {
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    Object.entries(attrs).forEach(([key, value]) => tag!.setAttribute(key, value));
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function formatReadableDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(() => {
    if (typeof window === 'undefined') return null;
    const slug = getSlugFromPath(window.location.pathname);
    return slug ? blogsData.find((post) => post.slug === slug) ?? null : null;
  });
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return blogsData;
    return blogsData.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  // Handle direct /blog or /blog/:slug URL on initial mount & browser Back/Forward
  useEffect(() => {
    const syncFromUrl = () => {
      const slug = getSlugFromPath(window.location.pathname);
      if (slug) {
        const match = blogsData.find((post) => post.slug === slug) ?? null;
        setSelectedPost(match);
      } else {
        setSelectedPost(null);
      }
    };

    if (window.location.pathname.startsWith('/blog')) {
      requestAnimationFrame(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }

    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  // Lightweight GSAP ScrollTrigger batch reveal respecting prefers-reduced-motion
  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.blog-card', container);
        if (cards.length === 0) return;

        gsap.set(cards, { opacity: 0, y: 18 });

        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform',
            });
          },
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.blog-card', container);
        gsap.set(cards, { opacity: 1, y: 0 });
      });
    }, container);

    return () => ctx.revert();
  }, [activeCategory]);

  // Dynamic SEO tags, canonical URL, Open Graph & JSON-LD BlogPosting schema
  useEffect(() => {
    const jsonLdId = 'blog-posting-jsonld';
    const existingScript = document.getElementById(jsonLdId);
    if (existingScript) existingScript.remove();

    if (selectedPost) {
      const postUrl = `${SITE_URL}/blog/${selectedPost.slug}`;
      document.title = selectedPost.metaTitle;
      setMetaTag('meta[name="description"]', { name: 'description' }, selectedPost.metaDescription);
      setMetaTag('meta[name="keywords"]', { name: 'keywords' }, selectedPost.keywords.join(', '));
      setMetaTag('meta[property="og:type"]', { property: 'og:type' }, 'article');
      setMetaTag('meta[property="og:title"]', { property: 'og:title' }, selectedPost.metaTitle);
      setMetaTag(
        'meta[property="og:description"]',
        { property: 'og:description' },
        selectedPost.metaDescription
      );
      setMetaTag('meta[property="og:url"]', { property: 'og:url' }, postUrl);
      setCanonical(postUrl);

      const schema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: selectedPost.title,
        description: selectedPost.metaDescription,
        datePublished: selectedPost.publishedDate,
        dateModified: selectedPost.publishedDate,
        articleSection: selectedPost.category,
        keywords: selectedPost.keywords.join(', '),
        url: postUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': postUrl,
        },
        author: {
          '@type': 'Person',
          name: 'Dushant Sewatkar',
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Person',
          name: 'Dushant Sewatkar',
          url: SITE_URL,
        },
      };

      const script = document.createElement('script');
      script.id = jsonLdId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    } else {
      document.title = DEFAULT_TITLE;
      setMetaTag('meta[name="description"]', { name: 'description' }, DEFAULT_DESCRIPTION);
      setMetaTag('meta[name="keywords"]', { name: 'keywords' }, DEFAULT_KEYWORDS);
      setMetaTag('meta[property="og:type"]', { property: 'og:type' }, 'website');
      setMetaTag('meta[property="og:title"]', { property: 'og:title' }, DEFAULT_TITLE);
      setMetaTag('meta[property="og:description"]', { property: 'og:description' }, DEFAULT_DESCRIPTION);
      setMetaTag('meta[property="og:url"]', { property: 'og:url' }, `${SITE_URL}/`);
      setCanonical(`${SITE_URL}/`);
    }

    return () => {
      const cleanupScript = document.getElementById(jsonLdId);
      if (cleanupScript) cleanupScript.remove();
    };
  }, [selectedPost]);

  // Modal keyboard accessibility (Esc to close, focus management, body scroll lock)
  useEffect(() => {
    if (!selectedPost) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClosePost();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPost]);

  const handleOpenPost = (post: BlogPost, trigger?: HTMLElement | null) => {
    lastTriggerRef.current = trigger ?? null;
    setSelectedPost(post);
    const targetPath = `/blog/${post.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ blogSlug: post.slug }, '', targetPath);
    }
  };

  const handleClosePost = () => {
    setSelectedPost(null);
    if (window.location.pathname.startsWith('/blog/')) {
      window.history.pushState({}, '', '/#blog');
    }
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const handleCopyPostLink = async (slug: string) => {
    const url = `${SITE_URL}/blog/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      setCopiedSlug(null);
    }
  };

  const handleInternalProjectClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    setSelectedPost(null);
    if (window.location.pathname.startsWith('/blog/')) {
      window.history.pushState({}, '', '/');
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <section
      id="blog"
      ref={sectionRef}
      aria-labelledby="blog-heading"
      className="py-16 md:py-20 border-t border-white/5"
    >
      {/* Section Header */}
      <header className="text-left mb-10">
        <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-widest mb-3">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Technical Notes &amp; Case Studies</span>
        </div>
        <h2
          id="blog-heading"
          className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight text-gradient uppercase"
        >
          Engineering Blog
        </h2>
        <div className="h-[2px] bg-primary-container w-[100px] mt-3" />
        <p className="font-sans text-sm sm:text-base text-text-secondary max-w-2xl mt-4 leading-relaxed">
          Practical write-ups on hackathon architecture, offline-resilient HealthTech workflows,
          cybersecurity CTFs, UI motion engineering, and cloud deployment checklists.
        </p>
      </header>

      {/* Category Filter Pills */}
      <nav
        aria-label="Filter blog posts by category"
        className="flex flex-wrap gap-2.5 mb-10"
      >
        {BLOG_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-custom ${
                isActive
                  ? 'bg-primary text-on-primary border-primary shadow-[0_0_16px_rgba(173,198,255,0.28)]'
                  : 'bg-[#1e1f23]/60 text-text-secondary border-white/10 hover:border-primary/40 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </nav>

      {/* Blog Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="blog-card glass-panel rounded-[24px] p-6 sm:p-7 flex flex-col justify-between group hover:border-white/15 transition-all duration-300 hover-glow text-left"
          >
            <div className="flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full font-semibold">
                  {post.category}
                </span>
                <div className="flex items-center gap-3 text-outline">
                  <time dateTime={post.publishedDate} className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatReadableDate(post.publishedDate)}
                  </time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug group-hover:text-primary transition-colors">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleOpenPost(post, e.currentTarget);
                  }}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  {post.title}
                </a>
              </h3>

              <p className="font-sans text-sm text-text-secondary leading-relaxed">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {post.keywords.slice(0, 3).map((keyword) => (
                  <span
                    key={keyword}
                    className="px-2 py-0.5 bg-white/5 text-on-surface-variant border border-white/5 rounded text-[11px] font-medium"
                  >
                    #{keyword.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={(e) => handleOpenPost(post, e.currentTarget)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-0.5"
              >
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleCopyPostLink(post.slug);
                }}
                aria-label={`Copy link to ${post.title}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-outline hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-2 py-1"
              >
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copiedSlug === post.slug ? 'Copied!' : 'Link'}</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={handleClosePost}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-reader-title"
            aria-describedby="blog-reader-description"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-[24px] p-5 sm:p-8 md:p-10 text-left relative border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
          >
            {/* Top Modal Bar */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full font-semibold">
                  {selectedPost.category}
                </span>
                <time dateTime={selectedPost.publishedDate} className="text-outline inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {formatReadableDate(selectedPost.publishedDate)}
                </time>
                <span className="text-outline inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {selectedPost.readTime}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClosePost}
                aria-label="Close article reader"
                className="shrink-0 p-2 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <article className="mt-6">
              <header className="mb-8">
                <h1
                  id="blog-reader-title"
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight"
                >
                  {selectedPost.title}
                </h1>
                <p
                  id="blog-reader-description"
                  className="font-sans text-sm sm:text-base text-text-secondary mt-3 leading-relaxed"
                >
                  {selectedPost.metaDescription}
                </p>
              </header>

              {/* Article Body */}
              <div className="flex flex-col gap-7">
                {selectedPost.content.map((section) => (
                  <section key={section.heading} className="flex flex-col gap-3">
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="list-disc pl-5 flex flex-col gap-2 text-sm sm:text-base text-on-surface-variant leading-relaxed marker:text-primary">
                        {section.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {section.code && (
                      <div className="mt-2 rounded-xl overflow-hidden border border-white/10 bg-[#0d0e12]">
                        <div className="px-4 py-2 bg-white/5 border-b border-white/5 text-xs font-medium text-primary">
                          {section.code.label}
                        </div>
                        <pre className="p-4 text-xs sm:text-sm text-on-surface overflow-x-auto leading-relaxed">
                          <code>{section.code.snippet}</code>
                        </pre>
                      </div>
                    )}

                    {section.callout && (
                      <blockquote className="mt-2 border-l-2 border-primary pl-4 py-1 text-sm sm:text-base italic text-text-secondary bg-primary/5 rounded-r-lg pr-3">
                        {section.callout}
                      </blockquote>
                    )}
                  </section>
                ))}
              </div>

              {/* Internal Links to Featured Projects */}
              <nav
                aria-label="Related portfolio projects"
                className="mt-10 pt-6 border-t border-white/10"
              >
                <h3 className="font-display text-base sm:text-lg font-bold text-white mb-4">
                  Related Projects
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedPost.relatedProjects.map((project) => (
                    <a
                      key={project.name}
                      href={project.href}
                      target={project.external ? '_blank' : undefined}
                      rel={project.external ? 'noopener noreferrer' : undefined}
                      onClick={
                        project.external
                          ? undefined
                          : (e) => handleInternalProjectClick(e, project.href)
                      }
                      className="flex items-start justify-between gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/40 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <div>
                        <span className="font-display text-sm font-bold text-white block">
                          {project.name}
                        </span>
                        <span className="font-sans text-xs text-text-secondary mt-1 block">
                          {project.description}
                        </span>
                      </div>
                      {project.external ? (
                        <ExternalLink className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                    </a>
                  ))}
                </div>
              </nav>

              {/* Modal Footer */}
              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyPostLink(selectedPost.slug)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Link2 className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>
                    {copiedSlug === selectedPost.slug ? 'Link Copied' : 'Copy Article URL'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleClosePost}
                  className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-primary text-on-primary hover:bg-primary/90 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Back to Blog
                </button>
              </div>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
