import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { ClinixLogo } from './ClinixLogo';

export type LegalDocKey = 'legal' | 'privacy' | 'terms' | 'warranty';

interface PreFooterAndFooterProps {
  onNavigateOrder: () => void;
  onOpenTestimonialModal: () => void;
  onOpenLegalModal: (doc: LegalDocKey) => void;
  whatsAppOpen: boolean;
  setWhatsAppOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const PreFooterAndFooter: React.FC<PreFooterAndFooterProps> = ({
  onNavigateOrder,
  onOpenTestimonialModal,
  onOpenLegalModal,
  whatsAppOpen,
  setWhatsAppOpen,
}) => {
  const [orderInView, setOrderInView] = useState(false);
  const [waDraft, setWaDraft] = useState('');
  const [waSentMessages, setWaSentMessages] = useState<string[]>([]);

  useEffect(() => {
    const orderEl = document.getElementById('order');
    if (!orderEl || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setOrderInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.15 }
    );
    observer.observe(orderEl);
    return () => observer.disconnect();
  }, []);

  const handleSendWa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waDraft.trim()) return;
    setWaSentMessages((prev) => [...prev, waDraft.trim()]);
    setWaDraft('');
  };

  return (
    <>
      {/* Dark Navy CTA Banner */}
      <section className="bg-[#091326] text-white py-16 sm:py-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-0.02em] leading-[1.16] mb-4 text-balance">
            In 6 months your practice will be organized...{' '}
            <span className="text-[#60A5FA]">or always overwhelmed.</span>
          </h2>
          <p className="text-sm sm:text-[15.5px] text-slate-300 max-w-[600px] mx-auto mb-7">
            The difference is played out today: 9,900 DA only once, instead of hours lost every week for years.
          </p>

          <button
            type="button"
            onClick={onNavigateOrder}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] text-sm font-bold shadow-sm transition-colors cursor-pointer mb-6"
          >
            <span>Order — 9,900 DA on delivery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300">
            {[
              'Cash payment upon receipt',
              'Check the package before paying',
              '58 wilayas delivered',
              '7-day money-back guarantee',
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main White Footer */}
      <footer className="bg-white border-t border-slate-200 pt-12 pb-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
            <div className="lg:col-span-4 space-y-3">
              <ClinixLogo />
              <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed max-w-[290px]">
                100% offline medical practice management software for private doctors in Algeria. Zero subscription, zero cloud dependency.
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Your patient data remains in your office</span>
              </p>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
                PRODUCT
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li>
                  <a href="#how-it-works" className="hover:text-[#1652E8] transition-colors">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#demo" className="hover:text-[#1652E8] transition-colors">
                    Software demo
                  </a>
                </li>
                <li>
                  <a href="#prices" className="hover:text-[#1652E8] transition-colors">
                    Prices — 9,900 DA
                  </a>
                </li>
                <li>
                  <a href="#order" className="hover:text-[#1652E8] transition-colors">
                    Order (payment on delivery)
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#1652E8] transition-colors">
                    Frequently asked questions
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
                PRACTITIONER SUPPORT
              </p>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li>
                  <button
                    type="button"
                    onClick={() => setWhatsAppOpen(true)}
                    className="inline-flex items-center gap-2 hover:text-[#15803D] transition-colors cursor-pointer text-left"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
                    <span>WhatsApp 7 days a week</span>
                  </button>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>Delivery Yalidine / Maystro — 58 wilayas</span>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTestimonialModal}
                    className="inline-flex items-start gap-2 hover:text-[#1652E8] transition-colors cursor-pointer text-left"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Do you use ClinixOS Pro? Send your testimonial</span>
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
                INFORMATION
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalModal('legal')}
                    className="hover:text-[#1652E8] transition-colors cursor-pointer"
                  >
                    Legal Notice
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalModal('privacy')}
                    className="hover:text-[#1652E8] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalModal('terms')}
                    className="hover:text-[#1652E8] transition-colors cursor-pointer"
                  >
                    General conditions of sale
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalModal('warranty')}
                    className="hover:text-[#1652E8] transition-colors cursor-pointer"
                  >
                    Warranty &amp; refund
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 text-center text-[11px] text-slate-400">
            © {new Date().getFullYear()} ClinixOS Pro · 100% Offline Medical Practice Software for Algeria
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Order Bar (hides cleanly when #order is visible) */}
      {!orderInView && (
        <div className="fixed inset-x-0 bottom-0 z-30 bg-white/95 backdrop-blur-xs border-t border-slate-200 px-4 py-2 flex justify-center">
          <button
            type="button"
            onClick={onNavigateOrder}
            className="w-full max-w-[540px] flex items-center justify-center gap-2 py-2 px-5 rounded-xl bg-[#1652E8] hover:bg-[#1243C2] text-white text-xs font-bold tracking-wide uppercase shadow-sm transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>ORDER — 9,900 DA · PAYMENT ON DELIVERY</span>
          </button>
        </div>
      )}

      {/* WhatsApp Support Popover (opened from Footer / Order links) */}
      {whatsAppOpen && (
        <div className="fixed right-4 sm:right-[92px] bottom-16 sm:bottom-6 z-40 flex flex-col items-end gap-3">
          <div
            role="dialog"
            aria-label="WhatsApp practitioner support"
            className="w-[310px] sm:w-[330px] rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden"
          >
            <div className="bg-[#15803D] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold">ClinixOS Support · WhatsApp</p>
                  <p className="text-[11px] text-emerald-100 tabular-nums">0558 495 780 · 7/7</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWhatsAppOpen(false)}
                aria-label="Close WhatsApp support"
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 bg-[#F8FAFC] space-y-2.5 max-h-[240px] overflow-y-auto text-xs">
              <div className="rounded-xl bg-white border border-slate-200 p-2.5 text-slate-700 leading-relaxed">
                Salam Doctor! Need help with Windows/Mac installation, 2-PC sync, or delivery to your wilaya? Ask here or call{' '}
                <strong className="tabular-nums">0558 495 780</strong>.
              </div>
              {waSentMessages.map((m, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="ml-6 rounded-xl bg-[#1652E8] text-white p-2.5">{m}</div>
                  <div className="mr-6 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] p-2.5 text-slate-700">
                    Message noted! Call or message <strong>0558 495 780</strong> on WhatsApp for an immediate technician reply.
                  </div>
                </div>
              ))}
            </div>

            <div className="px-3 py-2 bg-white border-t border-slate-200 flex flex-wrap gap-1.5">
              {[
                'Delivery time to my wilaya?',
                '2-PC doctor/secretary sync?',
              ].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => setWaSentMessages((p) => [...p, quick])}
                  className="px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-[10.5px] font-medium text-slate-700 cursor-pointer"
                >
                  {quick}
                </button>
              ))}
            </div>

            <form onSubmit={handleSendWa} className="p-2.5 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                value={waDraft}
                onChange={(e) => setWaDraft(e.target.value)}
                placeholder="Write a quick question..."
                aria-label="WhatsApp message"
                className="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-[#15803D]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
