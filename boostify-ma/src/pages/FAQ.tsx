import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ShieldCheck, Mail, ArrowRight, MessageCircle } from 'lucide-react';
import { FAQItem } from '../types';
import { FAQ_DATA, WHATSAPP_NUMBER, BUSINESS_EMAIL } from '../data/services';

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>('faq-1');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Queries' },
    { id: 'general', label: 'General Info' },
    { id: 'safety', label: 'Safety & Compliance' },
    { id: 'delivery', label: 'Delivery Schedule' },
    { id: 'billing', label: 'Refund/Billing' },
  ];

  const filteredFaqs = selectedCategory === 'all'
    ? FAQ_DATA
    : FAQ_DATA.filter((faq) => faq.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="pt-32 pb-16 space-y-16" id="faq-page-container">
      {/* Header section */}
      <section className="mx-auto max-w-4xl px-6 text-center relative" id="faq-header-section">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-32 w-2/3 rounded-full bg-brand-accent/10 blur-3xl opacity-80" />
        
        <span className="text-[10px] font-mono font-bold tracking-widest text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-full px-3 py-1 uppercase font-mono">
          Knowledge Base
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight sm:text-5xl mt-4 font-display uppercase">
          Safety Guidelines & FAQ
        </h1>
        <p className="text-sm text-neutral-400 mt-4 max-w-lg mx-auto">
          Clear, honest, and direct answers about our exclusive social growth standards, retention warranties, and private dispatch methodology.
        </p>

        {/* Categories togglers */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-1.5" id="faq-category-filters">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setActiveId(null);
                }}
                className={`rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-accent to-indigo-600 border border-brand-accent/20 text-white shadow-md shadow-brand-accent/10'
                    : 'border border-brand-border bg-black/40 text-neutral-400 hover:text-white hover:bg-neutral-900/60'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Accordion questions container */}
      <section className="mx-auto max-w-3xl px-6" id="faq-accordion-section">
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq) => {
              const isOpen = activeId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-brand-accent/30 bg-black/80 shadow-lg'
                      : 'border-brand-border bg-brand-surface/30 hover:border-brand-accent/20'
                  }`}
                  id={`faq-accordion-item-${faq.id}`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between p-6 text-left cursor-pointer transition-colors"
                  >
                    <span className="text-sm font-semibold text-white flex items-center gap-3 font-sans">
                      <HelpCircle size={15} className={`shrink-0 transition-colors ${isOpen ? 'text-brand-accent' : 'text-neutral-500'}`} />
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-neutral-400 transition-transform duration-300 shrink-0 ml-4 ${
                        isOpen ? 'transform rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-brand-border text-xs leading-relaxed text-neutral-400 font-sans space-y-3">
                          <p>{faq.answer}</p>
                          {faq.category === 'safety' && (
                            <div className="mt-4 flex items-center gap-2 rounded-xl bg-brand-accent/5 border border-brand-accent/10 p-3 text-[10px] uppercase font-mono text-brand-accent">
                              <ShieldCheck size={14} className="text-brand-accent" />
                              Encrypted Delivery & GDPR Compliance Protocol Active
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* Still have questions promo footer */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="rounded-3xl border border-brand-border bg-brand-surface/40 p-8 md:p-12 text-center relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-1/2 translate-x-1/2 -z-10 h-32 w-2/3 rounded-full bg-brand-accent/5 blur-3xl" />
          
          <h3 className="text-xl font-bold text-white font-display uppercase">Still have unanswered questions?</h3>
          <p className="text-xs text-neutral-400 mt-2 max-w-xl mx-auto">
            Our Private Response Desk is fully operational. Open a direct live link with Moroccan expansion agents on WhatsApp to get custom-tailored campaign proposals.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}?text=Hello%20Boostify%20MA,%20I%20have%20some%20questions%20regarding%20the%20custom%20campaign%20options.`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-emerald-500 hover:scale-[1.01]"
              id="faq-whatsapp-link"
            >
              <MessageCircle size={15} />
              Engage over WhatsApp
              <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="text-[11px] font-mono text-neutral-500 uppercase">OR Email at: {BUSINESS_EMAIL}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
