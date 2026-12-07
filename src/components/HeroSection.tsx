import React from 'react';
import {
  ArrowRight,
  Infinity as InfinityIcon,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  Truck,
  WifiOff,
} from 'lucide-react';
import { ClinixLogo } from './ClinixLogo';

interface HeroSectionProps {
  onNavigateOrder: () => void;
  onNavigateDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateOrder, onNavigateDemo }) => {

  return (
    <section id="top" className="bg-white border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-600 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1652E8]" aria-hidden="true" />
              <span>For private doctors in Algeria</span>
            </div>

            <h1 className="text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#0F172A] mb-5 text-balance">
              Doctor in Algeria?{' '}
              <span className="text-[#1652E8]">Your office, in order in 10 minutes.</span>
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-slate-600 max-w-[540px] mb-7">
              Patient records, A5 prescriptions, waiting room and checkout: everything in one software.{' '}
              <strong className="font-semibold text-[#0F172A]">100% offline</strong>, lifetime license,
              without subscription. Delivered in all 58 wilayas.
            </p>

            {/* Complete Pack Offer Card */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 mb-5 max-w-[560px]">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-slate-500 mb-1">
                    THE COMPLETE PACK
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[34px] sm:text-[38px] font-extrabold tracking-tight text-[#0F172A] tabular-nums leading-none">
                      9,900
                    </span>
                    <span className="text-sm font-bold text-slate-500">DA</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5">Once · Delivery included</p>
                </div>

                <div className="text-right pt-4">
                  <p className="text-xs font-semibold text-[#15803D]">Payment on delivery</p>
                  <p className="text-xs text-slate-500 mt-0.5">7 day warranty</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onNavigateOrder}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-[#1652E8] hover:bg-[#1243C2] text-white text-sm sm:text-[15px] font-bold shadow-sm transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Order my USB key — 9,900 DA</span>
              </button>

              <p className="text-[11.5px] text-slate-500 text-center mt-3">
                You only pay at reception. Open the package, check, then pay.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-2.5 max-w-[560px]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1652E8]" aria-hidden="true" />
                Payment on delivery
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700">
                <WifiOff className="w-3.5 h-3.5 text-[#1652E8]" aria-hidden="true" />
                100% offline
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700">
                <InfinityIcon className="w-3.5 h-3.5 text-[#1652E8]" aria-hidden="true" />
                Lifetime license · 0 DA/month
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700">
                <Monitor className="w-3.5 h-3.5 text-[#1652E8]" aria-hidden="true" />
                Windows &amp; Mac
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700">
                <Truck className="w-3.5 h-3.5 text-[#1652E8]" aria-hidden="true" />
                58 wilayas
              </span>
            </div>
          </div>

          {/* Right Column: Desktop Software Preview Window */}
          <div className="lg:col-span-5 lg:pt-2">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-18px_rgba(15,23,42,0.18)] overflow-hidden">
              {/* Desktop Window Titlebar */}
              <div className="px-4 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ClinixLogo size="sm" variant="compact" />
                  <span className="text-xs font-bold text-[#0F172A]">ClinixOS Pro</span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#BBF7D0] text-[11px] font-semibold text-[#15803D]">
                  <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                  100% offline
                </span>

                <div className="flex items-center gap-2 text-slate-400 text-xs" aria-hidden="true">
                  <span>—</span>
                  <span>□</span>
                  <span>×</span>
                </div>
              </div>

              {/* ClinixOS Promo Video Player */}
              <div className="relative bg-slate-950 aspect-video overflow-hidden">
                <video
                  src="/assets/aistudio/promo-hero_ed4bdb83.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="ClinixOS Pro software walkthrough video"
                  className="w-full h-full object-contain block bg-slate-950"
                />
              </div>
            </div>

            {/* Privacy Assurance Bar */}
            <div className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>Your patient data remains in your office</span>
            </div>

            <div className="mt-3 text-center">
              <button
                type="button"
                onClick={onNavigateDemo}
                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#1652E8] hover:text-[#1243C2] transition-colors cursor-pointer"
              >
                <span>See software captures</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Metric Trust Strip */}
      <div className="border-t border-slate-200 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: '9,900 DA', title: 'The complete pack', sub: 'Delivery included' },
              { value: '58', title: 'Wilayas delivered', sub: 'Yalidine/Maystro' },
              { value: '0 DA', title: 'Subscription', sub: 'Definitive lifetime license' },
              { value: '7 days', title: 'Satisfied or refunded', sub: 'No questions, no forms' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white px-4 py-4 text-center"
              >
                <p className="text-xl sm:text-[22px] font-extrabold text-[#0F172A] tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs sm:text-[13px] font-bold text-[#0F172A] mt-1">{item.title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
