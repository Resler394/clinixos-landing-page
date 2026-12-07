import React from 'react';
import { ArrowRight, RefreshCw, ShieldCheck } from 'lucide-react';

interface PricingSectionProps {
  onNavigateOrder: () => void;
  onOpenMigrationModal: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onNavigateOrder,
  onOpenMigrationModal,
}) => {
  return (
    <section id="prices" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[660px] mx-auto mb-12">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-bold tracking-[0.06em] uppercase text-slate-600 mb-4">
            PRICES
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#0F172A] mb-3 text-balance">
            The complete software. <span className="text-[#1652E8]">One payment.</span>
          </h2>
          <p className="text-[15px] text-slate-600">
            No subscription. No hidden fees. Delivery included in the 58 wilayas.
          </p>
        </div>

        <div className="max-w-[780px] mx-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {/* Agency Version */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                AGENCY VERSION
              </p>
              <p className="text-[26px] font-bold text-slate-500 line-through tabular-nums leading-tight mb-1">
                35,000 DA
              </p>
              <p className="text-xs text-slate-500 mb-5">With installation by a technician</p>

              <ul className="space-y-2 text-[13px] text-slate-600">
                <li>Travel of a technician</li>
                <li>On-site installation and configuration</li>
                <li>Same software, same lifetime license</li>
              </ul>
            </div>

            {/* USB Key Self-Installation */}
            <div className="rounded-xl border-2 border-[#1652E8] bg-white p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1652E8] mb-2">
                USB KEY VERSION — SELF-INSTALLATION
              </p>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="text-[36px] font-extrabold text-[#0F172A] tabular-nums leading-none">
                  9,900
                </span>
                <span className="text-sm font-bold text-slate-500">DA</span>
              </div>
              <p className="text-xs font-semibold text-[#15803D] mb-5">Once · Delivery included</p>

              <ul className="space-y-2 text-[13px] text-slate-700 font-medium">
                <li>The same complete software</li>
                <li>Definitive lifetime license · 0 DA/month</li>
                <li>2 positions included (doctor + secretary)</li>
                <li>Installation in 2 clicks · guide included</li>
                <li>7-day money-back guarantee</li>
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={onNavigateOrder}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#1652E8] hover:bg-[#1243C2] text-white text-sm sm:text-[15px] font-bold shadow-sm transition-colors cursor-pointer mb-5"
          >
            <span>Order my USB key — 9,900 DA</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* 7-day guarantee banner */}
          <div className="rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-4 flex items-start gap-3 mb-3.5">
            <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-[13px] leading-relaxed">
              <p className="font-bold text-[#0F172A] mb-0.5">
                7-day &quot;satisfied or refunded&quot; guarantee
              </p>
              <p className="text-slate-700">
                Install ClinixOS Pro and use it in your practice for 7 days. If it doesn&apos;t suit you, a simple call is enough: we will reimburse you in full for the 9,900 DA, no questions asked.
              </p>
            </div>
          </div>

          {/* Migration banner */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3 mb-4">
            <RefreshCw className="w-4 h-4 text-[#1652E8] shrink-0 mt-1" aria-hidden="true" />
            <div className="text-xs sm:text-[13px] leading-relaxed">
              <p className="font-bold text-[#0F172A] mb-0.5">Already have software?</p>
              <p className="text-slate-600 mb-1.5">
                Migration of your old files (EasyDoc, Daoini, Excel...) possible upon quote. The software pack remains at 9,900 DA.
              </p>
              <button
                type="button"
                onClick={onOpenMigrationModal}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1652E8] hover:underline cursor-pointer"
              >
                <span>Request a migration quote</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="text-center text-[11.5px] text-slate-500">
            Cash payment at reception. You inspect the package before paying.
          </p>
        </div>
      </div>
    </section>
  );
};
