import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { ServicePackage } from '../types';
import { WHATSAPP_NUMBER } from '../data/services';

interface CheckoutModalProps {
  packageItem: ServicePackage | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ packageItem, isOpen, onClose }: CheckoutModalProps) {
  const [handle, setHandle] = useState('');
  const [error, setError] = useState('');

  if (!packageItem) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!handle.trim()) {
      setError('Username or profile link is required to deliver services');
      return;
    }
    
    setError('');

    // Arabic Translations for WhatsApp Checkout template
    const platformAr: Record<string, string> = {
      tiktok: 'تيك توك',
      instagram: 'إنستغرام',
      facebook: 'فيسبوك',
      youtube: 'يوتيوب',
    };

    const typeAr: Record<string, string> = {
      followers: 'متابعين',
      likes: 'إعجابات',
      views: 'مشاهدات',
      subscribers: 'مشتركين',
      page_likes: 'إعجابات صفحة',
      hours: 'ساعات مشاهدة',
      minutes: 'دقائق مشاهدة',
    };

    const getMetricSuffixAr = (type: string) => {
      switch (type) {
        case 'followers': return 'متابع';
        case 'likes': return 'إعجاب';
        case 'views': return 'مشاهدة';
        case 'subscribers': return 'مشترك';
        case 'page_likes': return 'إعجاب للصفحة';
        case 'hours': return 'ساعة مشاهدة';
        case 'minutes': return 'دقيقة مشاهدة';
        default: return '';
      }
    };

    const arabPlatform = platformAr[packageItem.platform] || packageItem.platform;
    const arabType = typeAr[packageItem.type] || packageItem.type;
    const arabicService = `${arabType} ${arabPlatform}`;
    const arabicPackage = `${packageItem.amount.toLocaleString('en-US')} ${getMetricSuffixAr(packageItem.type)}`;

    const message = `Hello Boostify.ma 

أرغب في تقديم طلب جديد عبر منصتكم.

 الخدمة: ${arabicService}
 الباقة: ${arabicPackage}
 السعر: ${packageItem.price} درهم
 اسم المستخدم: ${handle.trim()}

المرجو تزويدي بخطوات التفعيل وإتمام الطلب في أقرب وقت ممكن.

شكراً لكم `;

    // Direct WhatsApp Link formulation
    const encodedMessage = encodeURIComponent(message);
    const cleanedPhone = WHATSAPP_NUMBER.replace(/\+/g, '');
    const waUrl = `https://wa.me/${cleanedPhone}?text=${encodedMessage}`;

    // Anchor action inside a secure tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'tiktok': return '🎵';
      case 'instagram': return '📸';
      case 'facebook': return '👥';
      case 'youtube': return '📺';
      default: return '✨';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Ambient Backdrop Panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md"
            id="checkout-backdrop"
          />

          {/* Luxury Modal Sheet */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-brand-border bg-brand-surface/90 backdrop-blur-xl shadow-2xl shadow-brand-accent/10"
            id="checkout-modal-card"
          >
            {/* Soft decorative glow */}
            <div className="absolute top-0 left-1/2 -z-10 h-32 w-4/5 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-accent/15 via-indigo-500/10 to-transparent blur-3xl" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-brand-border p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-wide uppercase">Configure Your Order</h3>
                  <p className="text-xs text-neutral-400">Step 1 of 2: Growth Destination</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border bg-black text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
                id="close-modal-btn"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6">
              {/* Selected Package Spotlight */}
              <div className="rounded-2xl border border-brand-border bg-black/60 p-5 mb-6">
                <span className="text-[10px] font-bold tracking-wider uppercase text-brand-accent inline-block px-2.5 py-0.5 rounded bg-brand-accent/10 border border-brand-accent/10 mb-2">
                  Selected Agency Services
                </span>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getPlatformIcon(packageItem.platform)}</span>
                    <div>
                      <h4 className="font-semibold text-white text-base font-display">{packageItem.name}</h4>
                      <p className="text-xs text-neutral-400 mt-0.5 flex items-center gap-1.5">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Guaranteed Delivery in {packageItem.deliveryTime}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-white">{packageItem.price} DH</p>
                    <p className="text-[10px] text-neutral-500 font-mono">Prix Total / ثمن إجمالي</p>
                  </div>
                </div>
              </div>

              {/* Order form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="social-handle" className="block text-xs font-semibold text-neutral-300 tracking-wide mb-2 uppercase">
                    Username dyalk owla Link (اسم الحساب أو الرابط) <span className="text-brand-accent">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="social-handle"
                      type="text"
                      placeholder="e.g. @username dyalk or link dyal video"
                      value={handle}
                      onChange={(e) => {
                        setHandle(e.target.value);
                        if (e.target.value) setError('');
                      }}
                      className="w-full rounded-xl border border-brand-border bg-black px-4 py-3 text-sm text-white placeholder-neutral-500 transition-all focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none"
                    />
                    {handle && (
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-accent">
                        <CheckCircle2 size={16} />
                      </span>
                    )}
                  </div>
                  {error ? (
                    <p className="text-xs text-rose-500 mt-2 flex items-center gap-1.5">
                      <AlertCircle size={12} /> {error}
                    </p>
                  ) : (
                    <p className="text-[11px] text-neutral-500 mt-2">
                      Khass l'account dyal dima ikon public (عام ماشي b private). Bla mt9téb lpassword, makantlbohch ga3! (No Passwords Required).
                    </p>
                  )}
                </div>

                {/* Growth specs summary */}
                <div className="rounded-xl border border-brand-border bg-brand-surface/20 p-4 space-y-2 mt-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-400">Target Social Network:</span>
                    <span className="text-white font-medium capitalize">{packageItem.platform}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-400">Lifetime Refill Protection:</span>
                    <span className="text-emerald-400 font-medium">Included (100% Backed)</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-400">SLA Dispatch Rate:</span>
                    <span className="text-white font-medium">Immediate Boost Protocol</span>
                  </div>
                </div>

                {/* Dynamic Checkout Button */}
                <button
                  type="submit"
                  className="w-full relative group mt-6 flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-brand-accent to-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:from-brand-accent hover:to-indigo-500 hover:scale-[1.01] hover:shadow-lg hover:shadow-brand-accent/25 active:scale-[0.99]"
                  id="checkout-whatsapp-btn"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  Continue to WhatsApp Checkout
                  <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              {/* Secure lock note */}
              <div className="flex items-center justify-center gap-1.5 mt-4 text-[11px] text-neutral-500 font-mono">
                <span className="inline-block h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
                SECURE END-TO-END ASSISTANT DISPATCH
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
