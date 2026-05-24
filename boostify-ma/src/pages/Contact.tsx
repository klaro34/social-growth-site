import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2, ShieldAlert, ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, BUSINESS_EMAIL, BUSINESS_ADDRESS } from '../data/services';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    socialHandle: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate luxury API handshake
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Auto-focus clean up
      setTimeout(() => {
        // Trigger a WhatsApp prefilled link with their query optionally or keep modal success active
      }, 100);
    }, 1500);
  };

  const handleWhatsAppRedirect = () => {
    const message = `Hello Boostify MA Support,

I am writing to you from your website Private Desk.

My Name: ${formData.name}
Social Handle: ${formData.socialHandle || 'N/A'}
Subject: ${formData.subject}
Message Detail: ${formData.message}`;

    const encodedMessage = encodeURIComponent(message);
    const cleanedPhone = WHATSAPP_NUMBER.replace(/\+/g, '');
    const waUrl = `https://wa.me/${cleanedPhone}?text=${encodedMessage}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      socialHandle: '',
      subject: 'General Inquiry',
      message: '',
    });
    setIsSubmitted(false);
  };

  const contactCards = [
    {
      title: 'WhatsApp Private Counsel',
      value: WHATSAPP_NUMBER,
      desc: 'Connect in real-time with Moroccan growth desk campaign advisors.',
      actionLabel: 'Initiate Secure Chat',
      link: `https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}?text=Hello%20Boostify%20MA,%20I%20am%20seeking%20private%20campaign%20guidance.`,
      icon: <MessageCircle size={22} className="text-emerald-400" />,
      tag: 'RECOMMENDED',
    },
    {
      title: 'Official Instagram Desk',
      value: '@boostify_maa',
      desc: 'Follow our premium news, updates, and custom campaigns feed on Instagram.',
      actionLabel: 'Explore Live Feed',
      link: 'https://www.instagram.com/boostify_maa/',
      icon: (
        <svg className="h-5.5 w-5.5 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      ),
      tag: 'LATEST',
    },
    {
      title: 'Direct Agency Email',
      value: BUSINESS_EMAIL,
      desc: 'Send us custom media plans, partnership requests, or enterprise proposals.',
      actionLabel: 'Send Direct Mail',
      link: `mailto:${BUSINESS_EMAIL}`,
      icon: <Mail size={22} className="text-brand-accent" />,
    },
    {
      title: 'Global Headquarters',
      value: 'Casablanca, Morocco',
      desc: BUSINESS_ADDRESS,
      icon: <MapPin size={22} className="text-brand-accent" />,
    },
    {
      title: 'Operational Schedule',
      value: 'Continuous Operations',
      desc: 'Strategic campaign dispatch is active 24 hours a day, 7 days a week. Support is globally monitored.',
      icon: <Clock size={22} className="text-brand-accent" />,
    },
  ];

  return (
    <div className="pt-32 pb-16 space-y-16" id="contact-page-container">
      {/* Header section */}
      <section className="mx-auto max-w-4xl px-6 text-center relative" id="contact-header-section">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-32 w-2/3 rounded-full bg-brand-accent/10 blur-3xl opacity-80" />
        
        <span className="text-[10px] font-mono font-bold tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-full px-3 py-1 uppercase font-mono">
          Private Desk
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight sm:text-5xl mt-4 font-display uppercase">
          Private Support Desk
        </h1>
        <p className="text-sm text-neutral-400 mt-4 max-w-lg mx-auto">
          Connect immediately with premium growth advisors. We assist high-status creators and business entities globally from our Casablanca headquarters.
        </p>
      </section>

      {/* Grid of contact details & interactive form */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8" id="contact-split-grid">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* Left Column: Direct Interaction Info Cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              {contactCards.map((card, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-3xl p-6 relative overflow-hidden flex items-start gap-4"
                >
                  {card.tag && (
                    <span className="absolute top-3 right-4 text-[8px] font-bold tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded px-2 py-0.5">
                      {card.tag}
                    </span>
                  )}
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black border border-brand-border">
                    {card.icon}
                  </div>
                  <div className="text-left space-y-1">
                    <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">{card.title}</h4>
                    <p className="text-base font-bold text-white font-display">{card.value}</p>
                    <p className="text-xs text-neutral-500 leading-relaxed font-sans">{card.desc}</p>
                    
                    {card.link && (
                      <a
                        href={card.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-accent hover:text-indigo-400 mt-2 font-mono uppercase tracking-wider"
                      >
                        {card.actionLabel}
                        <ArrowRight size={10} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick trust notification banner */}
            <div className="rounded-2xl border border-yellow-500/10 bg-yellow-500/5 p-4 flex gap-3 text-left">
              <ShieldAlert size={18} className="text-yellow-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase font-bold text-yellow-500 tracking-wider">Algorithmic Warning Protection</p>
                <p className="text-xs text-neutral-400 leading-snug mt-0.5">
                  Boostify MA does not trade with random bot networks. All inquiries regarding custom retention schemes are encrypted. Standard service remains 100% safe.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: High fidelity contact form block */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-8 relative overflow-hidden h-full flex flex-col justify-center">
              <div className="absolute top-0 right-0 -z-10 h-32 w-1/2 rounded-full bg-brand-accent/5 blur-3xl" />

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="contact-form-key"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                    id="contact-form-wrapper"
                  >
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-white uppercase">Transmit Secure Inquiry</h3>
                      <p className="text-xs text-neutral-400 mt-1">
                        Complete your project credentials below. Use WhatsApp redirect for immediate dispatcher engagement.
                      </p>
                    </div>

                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="form-name" className="block text-[10px] font-bold uppercase text-neutral-400 mb-2">FULL NAME*</label>
                          <input
                            id="form-name"
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="e.g. Sarah Benzekri"
                            className="w-full rounded-xl border border-brand-border bg-black px-4 py-3 text-xs text-white placeholder-neutral-600 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="form-email" className="block text-[10px] font-bold uppercase text-neutral-400 mb-2">EMAIL ADDRESS*</label>
                          <input
                            id="form-email"
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="e.g. sarah@example.com"
                            className="w-full rounded-xl border border-brand-border bg-black px-4 py-3 text-xs text-white placeholder-neutral-600 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="form-handle" className="block text-[10px] font-bold uppercase text-neutral-400 mb-2">SOCIAL HANDLE (OPTIONAL)</label>
                          <input
                            id="form-handle"
                            type="text"
                            name="socialHandle"
                            value={formData.socialHandle}
                            onChange={handleInputChange}
                            placeholder="e.g. @sarah.creations"
                            className="w-full rounded-xl border border-brand-border bg-black px-4 py-3 text-xs text-white placeholder-neutral-600 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="form-subject" className="block text-[10px] font-bold uppercase text-neutral-400 mb-2">TOPICAL CATEGORY</label>
                          <select
                            id="form-subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-brand-border bg-black px-4 py-3 text-xs text-white focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none"
                          >
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Premium Bulk Campaign">Premium Bulk Campaign</option>
                            <option value="Agency Partnership">Agency Partnership</option>
                            <option value="Custom Sizing / Multi-Page">Custom Sizing / Multi-Page</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="form-message" className="block text-[10px] font-bold uppercase text-neutral-400 mb-2">DETAILED INQUIRY MESSAGE*</label>
                        <textarea
                          id="form-message"
                          name="message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="How can our Moroccan Growth Desk empower your influence strategy today?"
                          className="w-full rounded-xl border border-brand-border bg-black px-4 py-3 text-xs text-white placeholder-neutral-600 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none resize-none"
                        />
                      </div>

                      <div className="pt-4 flex flex-col sm:flex-row gap-3">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-black border border-brand-border py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-brand-accent hover:border-brand-accent/40 hover:text-white transition-all cursor-pointer disabled:opacity-50"
                          id="submit-email-form-btn"
                        >
                          <Send size={12} className={isSubmitting ? 'animate-pulse' : ''} />
                          {isSubmitting ? 'Transmitting...' : 'Send Email Ticket'}
                        </button>
                        
                        <button
                          type="button"
                          onClick={handleWhatsAppRedirect}
                          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-white hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-500/10 transition-all cursor-pointer"
                          id="submit-whatsapp-form-btn"
                        >
                          <MessageCircle size={14} />
                          Submit to WhatsApp
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form-success-key"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="text-center py-12 space-y-6"
                    id="contact-form-success"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-400 mx-auto border border-emerald-500/20">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-2">
                       <h3 className="text-xl font-bold text-white">Transmission Successful</h3>
                      <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                        Your private inquiry credential packet has been locked into our system. An advisor from Casablanca will reach out directly to your registered destination within 4 hours.
                      </p>
                    </div>
                    <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-xs mx-auto">
                      <button
                        onClick={handleWhatsAppRedirect}
                        className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3 px-4 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:scale-[1.01] transition-all cursor-pointer"
                        id="sent-wa-redirect"
                      >
                        Double Submit to WhatsApp
                      </button>
                      <button
                        onClick={resetForm}
                        className="rounded-xl border border-brand-border bg-black py-3 px-4 text-xs font-semibold text-neutral-300 hover:text-white transition-all cursor-pointer"
                        id="sent-reset-form"
                      >
                        Send Another Ticket
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
