import React from 'react';
import { motion } from 'motion/react';
import { Rocket, ShieldCheck, Zap, Users, Heart, Star, Compass, ArrowRight, CheckCircle2, MessageCircle, HelpCircle } from 'lucide-react';
import { ServicePackage, Page } from '../types';
import { SERVICES_DATA, REVIEWS_DATA, FAQ_DATA } from '../data/services';
import ServiceCard from '../components/ServiceCard';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
  onSelectPackage: (item: ServicePackage) => void;
}

export default function Home({ setCurrentPage, onSelectPackage }: HomeProps) {
  // Get popular packages
  const popularPackages = SERVICES_DATA.filter((pkg) => pkg.popular).slice(0, 3);
  const faqPreview = FAQ_DATA.slice(0, 3);

  const stats = [
    { label: 'Elated Clients Network', count: '14,000+', icon: <Users size={22} className="text-brand-accent" /> },
    { label: 'Influence Orders Dispatched', count: '94,000+', icon: <Rocket size={22} className="text-brand-accent" /> },
    { label: 'SLA Support Availability', count: '24/7 Hotline', icon: <MessageCircle size={22} className="text-brand-accent" /> },
  ];

  const highlights = [
    {
      title: 'Military-Grade Safety Protocols',
      description: 'Your account integrity is our absolute focal point. We deploy manual drip delivery, organic speed configurations, and safe navigation flows. Passwords are never requested.',
      icon: <ShieldCheck size={28} className="text-brand-accent" />,
    },
    {
      title: 'Accelerated Fulfillment Engine',
      description: 'Experience rapid, highly fluid dispatch. Most campaign sequences activate within minutes of your WhatsApp verification. Real, solid, high-retention profiles.',
      icon: <Zap size={28} className="text-brand-accent" />,
    },
    {
      title: 'Lifetime Integrity Guaranteed',
      description: 'We insulate our clients against platform updates. Should a minor shift occur, our premium automatic replenishment guidelines replenish your metrics forever.',
      icon: <CheckCircle2 size={28} className="text-brand-accent" />,
    },
    {
      title: 'Personalized Campaign Managers',
      description: 'You are not left to automated portals. Every order links to a premium dedicated WhatsApp Advisor who manages your specific timeline and guarantees perfection.',
      icon: <Compass size={28} className="text-brand-accent" />,
    },
  ];

  return (
    <div className="space-y-24 pb-16" id="home-page-container">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden" id="hero-section">
        {/* Modern abstract high-end visual glowing nodes background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.12),transparent_50%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.06),transparent_60%)]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative">
          {/* Elite tag */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 flex max-w-fit items-center gap-1.5 rounded-full border border-brand-accent/25 bg-brand-accent/10 px-4 py-1.5 text-[10px] font-bold tracking-widest text-brand-accent uppercase font-mono"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-accent animate-ping" />
            Vetted Influence Engineering Agency
          </motion.div>

          {/* Core Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-black tracking-tight text-white sm:text-6xl max-w-4xl mx-auto leading-none font-display uppercase"
          >
            Boost Your{' '}
            <span className="bg-gradient-to-r from-brand-accent to-indigo-400 bg-clip-text text-transparent">
              Social Presence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed"
          >
            Align with Casablanca’s most prestigious growth desk. Expand reach, accelerate dynamic traffic, and supercharge credibility across TikTok, Instagram, Facebook, and YouTube.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => {
                setCurrentPage('services');
                setTimeout(() => {
                  const el = document.getElementById('services-grid-anchor');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
              }}
              className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-accent to-indigo-600 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-accent/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              id="hero-order-now-btn"
            >
              Order Now
              <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                setCurrentPage('services');
                window.scrollTo({ top: 350, behavior: 'smooth' });
              }}
              className="rounded-full border border-brand-border bg-brand-surface/40 px-7 py-4 text-xs font-bold uppercase tracking-wider text-neutral-300 transition-all hover:bg-neutral-900 hover:text-white cursor-pointer"
              id="hero-services-btn"
            >
              View Services
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8" id="stats-section">
        <div className="rounded-3xl border border-brand-border bg-brand-surface/40 p-8 md:p-12 backdrop-blur-sm relative">
          <div className="absolute top-0 right-1/2 translate-x-1/2 -z-10 h-20 w-3/4 rounded-full bg-brand-accent/5 blur-3xl" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-brand-border">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center text-center p-4 sm:first:pl-0 sm:last:pr-0">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-black border border-brand-border shadow-inner">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-black text-white tracking-tight font-display">{stat.count}</h3>
                <p className="mt-1.5 text-[9px] text-neutral-500 uppercase font-bold tracking-widest font-mono">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8" id="why-choose-us-section">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-widest uppercase text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full border border-brand-accent/20 font-mono">
            Unrivaled Experience
          </span>
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl mt-4 font-display uppercase">
            Designed For Extreme Social Growth
          </h2>
          <p className="mt-4 text-sm text-neutral-400">
            We avoid automated panels, low retention bots, and password requirements. Our procedures align precisely with modern high-level compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((feat, index) => (
            <div
              key={index}
              className="glass-panel rounded-3xl p-6 hover:border-brand-accent/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-border bg-black/60">
                  {feat.icon}
                </div>
                <h3 className="text-sm font-extrabold text-white tracking-tight">{feat.title}</h3>
                <p className="mt-3 text-[11px] leading-relaxed text-neutral-400">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. POPULAR PACKAGES */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8" id="popular-packages-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold tracking-widest uppercase text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full border border-brand-accent/20 font-mono">
              In High Demand
            </span>
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl mt-4 font-display uppercase">
              Popular Dynamic Acceleration Packs
            </h2>
            <p className="mt-4 text-sm text-neutral-400">
              Select one of our signature fast-track packages matching TikTok, Instagram, and Facebook profiles, monitored with lifetime replenishment backing.
            </p>
          </div>
          <button
            onClick={() => {
              setCurrentPage('services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-brand-accent hover:text-indigo-400 transition-colors cursor-pointer group uppercase font-mono tracking-widest"
          >
            Explore Dashboard
            <ArrowRight size={13} className="transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3" id="popular-services-grid">
          {popularPackages.map((pkg) => (
            <ServiceCard key={pkg.id} packageItem={pkg} onOrder={onSelectPackage} />
          ))}
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 relative" id="testimonials-section">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.04),transparent_50%)]" />

        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-widest uppercase text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full border border-brand-accent/20 font-mono">
            Client Reviews
          </span>
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl mt-4 font-display uppercase">
            Vouched By Elite Brands
          </h2>
          <p className="mt-4 text-sm text-neutral-400">
            Here is what digital creators and emerging brands from Rabat, Casablanca, and across the globe share after campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {REVIEWS_DATA.map((review) => (
            <div
              key={review.id}
              className="glass-panel rounded-3xl p-6 flex flex-col justify-between shadow-xl relative"
            >
              <div>
                <div className="flex items-center gap-1 mb-4 text-yellow-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-brand-border pt-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-full object-cover border border-brand-accent/20 shadow-md"
                />
                <div className="text-left">
                  <h4 className="text-xs font-bold text-white leading-tight">{review.name}</h4>
                  <p className="text-[10px] text-neutral-500 mt-0.5">{review.handle} • {review.date}</p>
                </div>
                <span className="text-[10px] font-mono text-neutral-500 ml-auto border border-brand-border rounded px-1.5 py-0.5 bg-black/40">
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ PREVIEW */}
      <section className="mx-auto max-w-4xl px-6" id="faq-preview-section">
        <div className="text-center mb-12">
          <span className="text-[10px] font-bold tracking-widest uppercase text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full border border-brand-accent/20 font-mono">
            Direct Answers
          </span>
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl mt-4 font-display uppercase">
            Quick Inquiries Check
          </h2>
        </div>

        <div className="rounded-3xl border border-brand-border bg-brand-surface/40 p-6 md:p-8 space-y-4 backdrop-blur-sm">
          {faqPreview.map((faq) => (
            <div
              key={faq.id}
              className="border-b border-brand-border pb-4 last:border-0 last:pb-0"
            >
              <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                <HelpCircle size={14} className="text-brand-accent text-shrink-0" />
                {faq.question}
              </h4>
              <p className="text-xs text-neutral-400 mt-2 pl-5 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => {
              setCurrentPage('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full border border-brand-border bg-black/40 text-xs font-bold uppercase tracking-wider text-neutral-300 hover:bg-neutral-900/60 hover:text-white transition-all cursor-pointer font-mono"
            id="faq-preview-more-btn"
          >
            Access Full Regulatory FAQ
            <ArrowRight size={12} className="text-neutral-500" />
          </button>
        </div>
      </section>
    </div>
  );
}
