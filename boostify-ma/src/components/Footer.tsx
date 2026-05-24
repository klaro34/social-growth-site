import { useState } from 'react';
import { Rocket, ShieldCheck, Heart, MessageCircle } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [logoError, setLogoError] = useState(false);

  const quickLinks = [
    { label: 'Exquisite Desk', page: 'home' as Page },
    { label: 'Growth Packages', page: 'services' as Page },
    { label: 'FAQ & Safe Practice', page: 'faq' as Page },
    { label: 'Private Support Desk', page: 'contact' as Page },
  ];

  const socialPlatforms = [
    { label: 'TikTok Expansion', id: 'tiktok' },
    { label: 'Instagram Aesthetic', id: 'instagram' },
    { label: 'Facebook Authority', id: 'facebook' },
    { label: 'YouTube Monetization', id: 'youtube' },
  ];

  return (
    <footer className="border-t border-brand-border bg-brand-bg pb-12 pt-16 text-neutral-400" id="app-footer">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex h-7 w-7 items-center justify-center rounded-xl bg-brand-surface border border-brand-border overflow-hidden">
                {!logoError ? (
                  <img
                    src="/logo.png"
                    alt="Boostify Logo"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-brand-accent animate-pulse" />
                )}
              </div>
              <span className="text-sm font-extrabold text-white tracking-widest uppercase">
                Boostify<span className="text-brand-accent"> MA</span>
              </span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              We design accelerated digital footprints for select creators, public icons, and high-impact brands. Ultra premium delivery with zero drop risk.
            </p>
            <div className="flex items-center gap-2 text-[10px] uppercase font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 rounded-full px-2.5 py-1 w-fit">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Active Dispatch Network
            </div>
          </div>

          {/* Quick Pages Navigation */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Agency Navigation</h4>
            <ul className="mt-4 space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => {
                      setCurrentPage(link.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-brand-accent transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms Overview */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Focus Platforms</h4>
            <ul className="mt-4 space-y-2 text-xs">
              {socialPlatforms.map((platform) => (
                <li key={platform.id}>
                  <button
                    onClick={() => {
                      setCurrentPage('services');
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className="hover:text-brand-accent transition-colors cursor-pointer"
                  >
                    {platform.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* High Trust badges */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Regulatory Assurance</h4>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 rounded-xl border border-brand-border bg-brand-surface/30 p-2.5">
                <ShieldCheck size={16} className="text-brand-accent" />
                <div className="text-[10px] leading-tight">
                  <p className="font-semibold text-white">Zero Account Drop Risk</p>
                  <p className="text-neutral-500">100% Lifetime Compliant delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-brand-border bg-brand-surface/30 p-2.5">
                <MessageCircle size={16} className="text-brand-accent" />
                <div className="text-[10px] leading-tight">
                  <p className="font-semibold text-white">WhatsApp Private Support</p>
                  <p className="text-neutral-500">Direct growth experts at disposal</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row */}
        <div className="mt-12 border-t border-brand-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-600 font-mono">
          <p>© {currentYear} Boostify MA Agency. Handcrafted for Elite Social Brands.</p>
          <div className="flex items-center gap-2">
            <span>Server status:</span>
            <span className="flex items-center gap-1 text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              100% Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
