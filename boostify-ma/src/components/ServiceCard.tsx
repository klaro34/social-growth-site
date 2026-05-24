import React from 'react';
import { motion } from 'motion/react';
import { Clock, Check, Sparkles, TrendingUp, HelpCircle } from 'lucide-react';
import { ServicePackage } from '../types';

interface ServiceCardProps {
  packageItem: ServicePackage;
  onOrder: (item: ServicePackage) => void;
  key?: React.Key | null | undefined;
}

export default function ServiceCard({ packageItem, onOrder }: ServiceCardProps) {
  const getPlatformStyle = (platform: string) => {
    switch (platform) {
      case 'tiktok':
        return {
          icon: '🎵',
          brandColor: 'from-pink-500 to-rose-600',
          badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
          hoverShadow: 'shadow-rose-500/10',
          glowGradient: 'from-rose-500/10 to-transparent',
        };
      case 'instagram':
        return {
          icon: '📸',
          brandColor: 'from-purple-500 via-pink-500 to-orange-500',
          badgeBg: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
          hoverShadow: 'shadow-pink-500/10',
          glowGradient: 'from-pink-500/10 to-transparent',
        };
      case 'facebook':
        return {
          icon: '👥',
          brandColor: 'from-blue-600 to-indigo-700',
          badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          hoverShadow: 'shadow-blue-500/10',
          glowGradient: 'from-blue-500/10 to-transparent',
        };
      case 'youtube':
        return {
          icon: '📺',
          brandColor: 'from-red-600 to-rose-700',
          badgeBg: 'bg-red-500/10 text-red-400 border-red-500/20',
          hoverShadow: 'shadow-red-500/10',
          glowGradient: 'from-red-500/10 to-transparent',
        };
      default:
        return {
          icon: '✨',
          brandColor: 'from-purple-500 to-indigo-600',
          badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
          hoverShadow: 'shadow-purple-500/10',
          glowGradient: 'from-purple-500/10 to-transparent',
        };
    }
  };

  const style = getPlatformStyle(packageItem.platform);

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`relative h-full flex flex-col rounded-3xl p-6 shadow-xl ${style.hoverShadow} glass-panel overflow-hidden`}
      id={`pkg-card-${packageItem.id}`}
    >
      {/* Decorative inner corner glow */}
      <div className={`absolute top-0 right-0 -z-10 h-32 w-32 rounded-full bg-gradient-to-bl ${style.glowGradient} blur-2xl opacity-60`} />

      {/* Popular/Elite Ribbon Badge */}
      {packageItem.popular && (
        <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-accent to-indigo-600 px-3 py-1 text-[9px] font-bold text-white tracking-widest uppercase shadow-md shadow-brand-accent/20">
          <Sparkles size={10} className="animate-spin" />
          POPULAR CHOICE
        </div>
      )}

      {/* Platform & Badge Headers */}
      <div className="flex items-center gap-2.5 mb-5">
        <span className="text-2xl">{style.icon}</span>
        <span className={`text-[10px] font-bold tracking-widest uppercase border rounded px-2.5 py-0.5 ${style.badgeBg} font-mono`}>
          {packageItem.platform}
        </span>
      </div>

      {/* Package Core specs */}
      <div className="mb-4">
        <h3 className="text-xl font-black text-white tracking-tight leading-snug group-hover:text-brand-accent transition-colors uppercase">
          {packageItem.name}
        </h3>
        <p className="text-xs text-neutral-400 mt-2 min-h-[32px] line-clamp-2">
          {packageItem.description}
        </p>
      </div>

      {/* Price Spotlight */}
      <div className="flex items-baseline gap-1 mb-5">
        <span className="text-3xl font-black text-white font-display">{packageItem.price}</span>
        <span className="text-xs text-brand-accent font-mono font-bold">DH</span>
      </div>

      {/* Fast Delivery stat */}
      <div className="flex items-center gap-2 rounded-xl bg-black/40 border border-brand-border px-3 py-2 text-xs mb-6">
        <Clock size={14} className="text-brand-accent" />
        <span className="text-neutral-300 font-medium">Estimated Delivery:</span>
        <span className="text-white font-semibold ml-auto">{packageItem.deliveryTime}</span>
      </div>

      {/* Feature Bullet Checklist */}
      <ul className="space-y-2.5 text-xs text-neutral-400 mb-8 flex-grow">
        {packageItem.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent mt-0.5">
              <Check size={10} />
            </span>
            <span className="leading-tight text-neutral-300">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Order Activation Action Button */}
      <button
        onClick={() => onOrder(packageItem)}
        className="group relative w-full overflow-hidden rounded-xl bg-neutral-950 border border-neutral-800 text-xs font-semibold py-3.5 px-4 text-white text-center tracking-wide hover:border-transparent cursor-pointer"
        id={`pkg-order-btn-${packageItem.id}`}
      >
        {/* Animated dynamic gradient border overlay */}
        <span className={`absolute inset-0 bg-gradient-to-r ${style.brandColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        
        <span className="relative flex items-center justify-center gap-1.5 z-10 font-bold uppercase tracking-wider text-neutral-200 group-hover:text-white transition-colors">
          <TrendingUp size={13} className="transform group-hover:scale-110 transition-transform" />
          Initialize Boost
        </span>
      </button>
    </motion.div>
  );
}
