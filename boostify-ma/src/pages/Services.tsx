import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Filter, ShieldCheck, Check } from 'lucide-react';
import { ServicePackage, Platform } from '../types';
import { SERVICES_DATA } from '../data/services';
import ServiceCard from '../components/ServiceCard';

interface ServicesProps {
  onSelectPackage: (item: ServicePackage) => void;
}

const platformMetrics: Record<Platform, { id: string; label: string }[]> = {
  tiktok: [
    { id: 'followers', label: 'Followers (المتابعين)' },
    { id: 'likes', label: 'Post Likes (الإعجابات)' },
    { id: 'views', label: 'Video Views (المشاهدات)' },
  ],
  instagram: [
    { id: 'followers', label: 'Followers (المتابعين)' },
    { id: 'likes', label: 'Post Likes (الإعجابات)' },
    { id: 'views', label: 'Video Views (المشاهدات)' },
  ],
  facebook: [
    { id: 'followers', label: 'Followers (المتابعين)' },
    { id: 'likes', label: 'Post Likes (الإعجابات)' },
    { id: 'minutes', label: 'Watch Minutes (دقائق المشاهدة)' },
  ],
  youtube: [
    { id: 'subscribers', label: 'Subscribers (المشتركين)' },
    { id: 'likes', label: 'Post Likes (الإعجابات)' },
    { id: 'hours', label: 'Watch Hours (ساعات المشاهدة)' },
  ],
};

export default function Services({ onSelectPackage }: ServicesProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('tiktok');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Custom Booster input state variables
  const [customAmountStr, setCustomAmountStr] = useState('25000');
  const [customAmount, setCustomAmount] = useState<number>(25000);
  const [selectedCustomMetric, setSelectedCustomMetric] = useState<string>('followers');

  const platforms: { id: Platform; label: string; icon: React.ReactNode; slogan: string; colorClass: string; activeColor: string }[] = [
    {
      id: 'tiktok',
      label: 'TikTok',
      icon: (
        <svg className="w-5 h-5 transition-all duration-300" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.74-4.01-1.72-.06 3.06-.01 6.13-.07 9.19-.1 1.96-.8 3.96-2.22 5.31-1.57 1.59-3.92 2.4-6.19 2.21-2.93-.15-5.74-2.1-6.66-4.93-1.07-3.13-.08-6.9 2.51-8.79 1.4-1.03 3.19-1.5 4.93-1.41v4.01c-.96-.13-1.99.1-2.79.72-1.02.77-1.42 2.21-1.01 3.44.43 1.34 1.86 2.28 3.27 2.22 1.56-.01 2.87-1.35 2.89-2.93-.01-5-.01-10-.01-15z" />
        </svg>
      ),
      slogan: 'Go Viral Instantly on For You Feeds',
      colorClass: 'text-neutral-400 group-hover:text-cyan-400',
      activeColor: 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]'
    },
    {
      id: 'instagram',
      label: 'Instagram',
      icon: (
        <svg className="w-5 h-5 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
      slogan: 'Crystallize Elite Persona Metrics',
      colorClass: 'text-neutral-400 group-hover:text-pink-500',
      activeColor: 'text-pink-400 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]'
    },
    {
      id: 'facebook',
      label: 'Facebook',
      icon: (
        <svg className="w-5 h-5 transition-all duration-300" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
      slogan: 'Establish Business Authority Presence',
      colorClass: 'text-neutral-400 group-hover:text-blue-500',
      activeColor: 'text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]'
    },
    {
      id: 'youtube',
      label: 'YouTube',
      icon: (
        <svg className="w-5 h-5 transition-all duration-300" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837z" />
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
        </svg>
      ),
      slogan: 'Unlock Partner Monetization Safely',
      colorClass: 'text-neutral-400 group-hover:text-red-500',
      activeColor: 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]'
    },
  ];

  // Derive unique categories for selected platform
  const filteredByPlatform = SERVICES_DATA.filter((pkg) => pkg.platform === selectedPlatform);
  
  const types = ['all', ...Array.from(new Set(filteredByPlatform.map((pkg) => pkg.type)))];

  const typeLabels: Record<string, string> = {
    all: 'All / الكل',
    followers: 'Followers (المتابعين)',
    likes: 'Likes (الإعجابات)',
    views: 'Views (المشاهدات)',
    subscribers: 'Subscribers (المشتركين)',
    page_likes: 'Page Likes (لايكات الصفحة)',
    minutes: 'Watch Minutes (دقائق المشاهدة)',
    hours: 'Watch Hours (ساعات المشاهدة)',
  };

  const filteredPackages = filteredByPlatform.filter((pkg) => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || pkg.type === selectedType;
    return matchesSearch && matchesType;
  });

  const currentMetrics = platformMetrics[selectedPlatform] || [];

  // Custom Booster pricing and SLA configuration
  const getCustomPriceAndSLA = (platform: Platform, type: string, amount: number) => {
    let rate = 0.03; // basic rate in DH
    let sla = '1 - 3 Hours';
    
    if (platform === 'tiktok') {
      if (type === 'followers') {
        rate = amount >= 10000 ? 0.035 : 0.04;
        sla = amount >= 10000 ? '24 - 72 Hours' : amount >= 5000 ? '12 - 24 Hours' : '3 - 12 Hours';
      } else if (type === 'likes') {
        rate = amount >= 10000 ? 0.011 : 0.02;
        sla = amount >= 5000 ? '12 - 24 Hours' : '2 - 6 Hours';
      } else if (type === 'views') {
        rate = 0.006;
        sla = amount >= 10000 ? '2 - 6 Hours' : '1 - 2 Hours';
      }
    } else if (platform === 'instagram') {
      if (type === 'followers') {
        rate = amount >= 10000 ? 0.019 : 0.03;
        sla = amount >= 10000 ? '24 - 48 Hours' : '6 - 12 Hours';
      } else if (type === 'likes') {
        rate = amount >= 10000 ? 0.006 : 0.01;
        sla = '2 - 8 Hours';
      } else if (type === 'views') {
        rate = 0.003;
        sla = '1 - 4 Hours';
      }
    } else if (platform === 'facebook') {
      if (type === 'followers') {
        rate = amount >= 10000 ? 0.035 : 0.04;
        sla = '12 - 36 Hours';
      } else if (type === 'likes') {
        rate = amount >= 10000 ? 0.011 : 0.02;
        sla = '2 - 8 Hours';
      } else if (type === 'minutes') {
        rate = 0.003;
        sla = '12 - 36 Hours';
      }
    } else if (platform === 'youtube') {
      if (type === 'subscribers') {
        rate = amount >= 10000 ? 0.105 : 0.16;
        sla = amount >= 5000 ? '4 - 10 Days' : '2 - 5 Days';
      } else if (type === 'likes') {
        rate = amount >= 10000 ? 0.032 : 0.05;
        sla = '12 - 48 Hours';
      } else if (type === 'hours') {
        rate = 0.275;
        sla = '2 - 5 Days';
      }
    }

    const rawPrice = amount * rate;
    const price = Math.max(5, Math.round(rawPrice)); // min 5 DH

    return { price, sla };
  };

  const { price: customPrice, sla: customSLA } = getCustomPriceAndSLA(selectedPlatform, selectedCustomMetric, customAmount);

  const handleAmountChange = (val: string) => {
    const cleanVal = val.replace(/\D/g, '');
    if (cleanVal === '') {
      setCustomAmountStr('');
      setCustomAmount(0);
      return;
    }
    const num = parseInt(cleanVal, 10);
    setCustomAmountStr(cleanVal);
    setCustomAmount(num);
  };

  const handleCheckoutCustom = () => {
    if (customAmount < 100) return;
    
    const metricLabelMap: Record<string, string> = {
      followers: 'Followers',
      likes: 'Likes',
      views: 'Views',
      subscribers: 'Subscribers',
      page_likes: 'Page Likes',
    };
    
    const formattedMetricName = metricLabelMap[selectedCustomMetric] || selectedCustomMetric;
    const customPkg: ServicePackage = {
      id: `custom-${selectedPlatform}-${selectedCustomMetric}-${customAmount}`,
      name: `${customAmount.toLocaleString()} Custom ${formattedMetricName}`,
      platform: selectedPlatform,
      type: selectedCustomMetric as any,
      amount: customAmount,
      price: customPrice,
      deliveryTime: customSLA,
      description: `Premium customized campaign tailored specifically for ${customAmount.toLocaleString()} real-time organic-style growth slot delivery.`,
      features: [
        'Safe high-retention entities',
        'Lifetime Refill Warranty backed',
        'GDPR compliant delivery corridors',
        'No administrative passwords required'
      ],
    };
    onSelectPackage(customPkg);
  };

  return (
    <div className="pt-32 pb-16 space-y-12" id="services-page-container">
      {/* Page header and title */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative" id="services-header-section">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-32 w-1/2 rounded-full bg-brand-accent/10 blur-3xl" />
        
        <span className="text-[10px] font-mono font-bold tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-full px-3 py-1 uppercase">
          Dynamic Growth Desk
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight sm:text-5xl mt-4 font-display uppercase">
          Premium Growth Packages
        </h1>
        <p className="text-sm text-neutral-400 mt-4 max-w-xl mx-auto">
          Scale your metrics elegantly. Check out our high-retention social media amplification configurations below. Zero-risk, fully compliant execution.
        </p>

        {/* Dynamic platform pill selectors */}
        <div className="mt-12 max-w-lg mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2 border border-brand-border bg-brand-surface/40 p-1.5 rounded-2xl backdrop-blur-sm" id="platform-selectors-wrap">
          {platforms.map((plat) => {
            const isSel = selectedPlatform === plat.id;
            return (
              <button
                key={plat.id}
                onClick={() => {
                  setSelectedPlatform(plat.id);
                  setSelectedType('all');
                  setSearchQuery('');
                  // Sync custom metric type selection
                  const firstMetric = platformMetrics[plat.id]?.[0]?.id || 'followers';
                  setSelectedCustomMetric(firstMetric);
                }}
                className={`group relative flex flex-col items-center justify-center p-2.5 rounded-xl cursor-pointer transition-all duration-300 ${
                  isSel ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'
                }`}
                id={`plat-sel-${plat.id}`}
              >
                {isSel && (
                  <motion.div
                    layoutId="platform-pill"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-accent/90 to-indigo-600/90 shadow-lg shadow-brand-accent/15"
                  />
                )}
                <span className={`text-xl relative z-10 mb-1 transition-colors duration-300 ${isSel ? plat.activeColor : plat.colorClass}`}>
                  {plat.icon}
                </span>
                <span className="text-xs font-bold relative z-10 tracking-wide font-sans">{plat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid Anchor point for standard scroll navigation */}
      <span id="services-grid-anchor" className="block" />

      {/* Live platform tagline banner */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-2xl border border-brand-border bg-black/20 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <p className="text-xs text-neutral-400 tracking-wide">
              Selected Corridor:{' '}
              <span className="text-white font-bold capitalize font-mono">
                {platforms.find((p) => p.id === selectedPlatform)?.label} Real-time Engine
              </span>{' '}
              • <span className="italic text-brand-accent">"{platforms.find((p) => p.id === selectedPlatform)?.slogan}"</span>
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-500 border border-brand-border rounded px-2.5 py-1 bg-black/40">
            <ShieldCheck size={12} className="text-emerald-500" />
            Anti-Drop Warranty Included
          </div>
        </div>
      </div>

      {/* Target Custom Booster Accelerator Configurator */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4" id="custom-accelerator-section">
        <div className="rounded-3xl border border-brand-border bg-brand-surface/20 p-6 md:p-10 relative overflow-hidden backdrop-blur-sm">
          {/* Background visual orb decoration */}
          <div className="absolute top-0 right-0 -z-10 h-48 w-48 rounded-full bg-brand-accent/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 -z-10 h-48 w-48 rounded-full bg-indigo-500/5 blur-3xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Configuration Details (Left Columns) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div>
                <span className="text-[9px] font-mono font-bold tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-full px-2.5 py-0.5 uppercase">
                  Bespoke Accelerator Module
                </span>
                <h2 className="text-xl font-black text-white tracking-tight mt-2 uppercase font-display">
                  Configure Your Custom Volume
                </h2>
                <p className="text-xs text-neutral-400 mt-1 max-w-lg leading-relaxed">
                  Choose any metric target quantity tailored directly to your social brand specifications. Our systems automatically formulate optimal drip delivery pacing for maximum account protection.
                </p>
              </div>

              {/* Selected Platform Display Indicator */}
              <div className="flex items-center gap-3 bg-black/30 border border-brand-border p-3 rounded-2xl w-fit">
                <span className="text-xl">{platforms.find((p) => p.id === selectedPlatform)?.icon}</span>
                <div>
                  <p className="text-[10px] font-mono font-bold text-neutral-500 uppercase">Target Platform Corridor</p>
                  <p className="text-xs text-white font-bold capitalize font-sans">{selectedPlatform} Core Network</p>
                </div>
              </div>

              {/* Step 1: Select Metric Signal Type */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider">
                  Step 1: Choose Metric Signal
                </label>
                <div className="flex flex-wrap gap-2">
                  {currentMetrics.map((met) => {
                    const isActive = selectedCustomMetric === met.id;
                    return (
                      <button
                        key={met.id}
                        type="button"
                        onClick={() => setSelectedCustomMetric(met.id)}
                        className={`text-xs font-bold tracking-wide rounded-xl px-4 py-2.5 border transition-all cursor-pointer ${
                          isActive
                            ? 'border-brand-accent bg-brand-accent/15 text-brand-accent shadow-sm'
                            : 'border-brand-border bg-black/40 text-neutral-400 hover:text-white hover:border-neutral-700'
                        }`}
                      >
                        {met.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Input Custom Quantity */}
              <div className="space-y-3">
                <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider">
                  Step 2: Input Your Desired Amount
                </label>
                <div className="space-y-2">
                  <div className="relative max-w-sm">
                    <input
                      type="text"
                      value={customAmountStr}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      placeholder="e.g. 25000"
                      className="w-full text-base font-bold text-white rounded-xl border border-brand-border bg-black/60 px-4 py-3 placeholder-neutral-700 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none tracking-wide"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest">
                      Units
                    </span>
                  </div>

                  {/* Validation warning status line */}
                  {customAmount < 100 && customAmountStr !== '' && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      ⚠️ Minimum custom quantity is 100 to ensure dispatch security.
                    </p>
                  )}
                  {customAmount > 100000 && (
                    <p className="text-xs text-amber-400 flex items-center gap-1">
                      ⚡ For campaigns exceeding 100k, delivery scheduler executes in gradual enterprise milestones.
                    </p>
                  )}

                  {/* Quick Presets chips list */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                    <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-wider mr-1">
                      Presets:
                    </span>
                    {[1000, 5000, 10000, 20000, 25000, 50000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setCustomAmount(preset);
                          setCustomAmountStr(preset.toString());
                        }}
                        className={`text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                          customAmount === preset
                            ? 'bg-brand-accent/15 border-brand-accent/50 text-brand-accent'
                            : 'border-brand-border bg-black/20 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
                        }`}
                      >
                        {preset >= 1000 ? `${preset / 1000}k` : preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Calculator Summary Widget (Right Columns) */}
            <div className="lg:col-span-1 border-brand-border lg:border-l lg:h-32 hidden lg:block" />

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-brand-border bg-black/50 p-6 flex flex-col justify-between h-full relative overflow-hidden">
                {/* Subtle live status pulse decor */}
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[8px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
                  <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" />
                  Dynamic Pricing
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest">
                      Calculated Price
                    </p>
                    <div className="flex items-baseline mt-1.5">
                      <span className="text-2xl font-black text-white font-display">{customAmount >= 100 ? customPrice.toLocaleString('en-US') : '0'}</span>
                      <span className="text-[10px] text-brand-accent font-mono ml-1.5 uppercase font-bold">DH</span>
                    </div>
                  </div>

                  <div className="border-t border-brand-border/60 pt-4 space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-400">Pacing SLA:</span>
                      <span className="text-white font-semibold font-mono">{customAmount >= 100 ? customSLA : 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-400">Retention Shield:</span>
                      <span className="text-emerald-400 font-bold">Lifetime Refill</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-400">Account Safety:</span>
                      <span className="text-white font-semibold">100% Compliant</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckoutCustom}
                  disabled={customAmount < 100}
                  className={`w-full mt-6 flex items-center justify-center gap-2.5 rounded-xl py-3.5 px-4 text-xs font-black uppercase tracking-widest text-white transition-all duration-300 cursor-pointer ${
                    customAmount >= 100
                      ? 'bg-gradient-to-r from-brand-accent to-indigo-600 hover:from-brand-accent/95 hover:to-indigo-550 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(99,102,241,0.45)] border border-indigo-400/30'
                      : 'bg-neutral-800 border border-brand-border text-neutral-500 cursor-not-allowed'
                  }`}
                >
                  Order Now
                  <Sparkles size={13} className={customAmount >= 100 ? 'animate-pulse text-yellow-300' : ''} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and search parameters */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500 pointer-events-none">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Search specific metrics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-brand-border bg-black pl-9 pr-4 py-2 text-xs text-white placeholder-neutral-500 transition-all focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
              id="search-packages-input"
            />
          </div>

          {/* Sub-type categories filter */}
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto overflow-x-auto justify-start sm:justify-end">
            <span className="text-[10px] font-bold text-neutral-500 tracking-wider uppercase flex items-center gap-1.5 font-mono mr-2">
              <Filter size={10} /> Filter metrics:
            </span>
            {types.map((type) => {
              const isActive = selectedType === type;
              return (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`rounded-lg px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-brand-accent/15 border border-brand-accent/30 text-brand-accent'
                      : 'border border-brand-border text-neutral-400 hover:bg-neutral-900 hover:text-white'
                  }`}
                >
                  {typeLabels[type] || type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic packages grid with animation wrapper */}
        <AnimatePresence mode="popLayout">
          {filteredPackages.length > 0 ? (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              id="services-packages-grid"
            >
              {filteredPackages.map((pkg) => (
                <ServiceCard key={pkg.id} packageItem={pkg} onOrder={onSelectPackage} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-brand-border bg-brand-surface/40 p-16 text-center"
              id="empty-services-view"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black border border-brand-border mx-auto text-neutral-500 mb-4">
                <Search size={20} />
              </div>
              <h3 className="text-base font-bold text-white uppercase">No package matches criteria</h3>
              <p className="text-xs text-neutral-400 mt-2 max-w-sm mx-auto leading-relaxed">
                We design custom tailored bulk campaigns on demand. Contact our Private Support Desk over WhatsApp directly for specialized rate quotes.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Safety framework warning strip */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-accent/10 bg-gradient-to-r from-brand-accent/5 via-indigo-500/5 to-transparent p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* Subtle decoration lines */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-full blur-2xl" />
          
          <div className="text-left space-y-2">
            <h4 className="text-sm font-black text-white flex items-center gap-2 uppercase">
              <Sparkles size={14} className="text-brand-accent" />
              Boostify MA Safety Compliance Standard
            </h4>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              We never perform unsafe automation sequences, API hijacking, or bot farm bursts. All metrics are safely delivered by a highly distributed network of select real entities under private, encrypted corridors.
            </p>
          </div>
          <div className="flex gap-4 border-r-0 md:border-l border-brand-border md:pl-8 py-1 shrink-0 w-full md:w-auto">
            <div className="space-y-1">
              <p className="text-[10px] font-mono font-bold text-neutral-500 tracking-wider">SECURE SHIELD</p>
              <p className="text-xs text-white font-semibold">100% Guaranteed safe</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
