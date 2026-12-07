import React from 'react';
import { ArrowRight, FileWarning, PenLine, WifiOff } from 'lucide-react';

interface ProblemSectionProps {
  onNavigateOrder: () => void;
}

const PROBLEMS = [
  {
    icon: FileWarning,
    title: 'The file cannot be found in front of the patient',
    body: "You search the cabinets while the waiting room fills up. The patient looks at you, embarrassed. The doctor's authority takes a hit.",
    cost: (
      <>
        Cost: 10 minutes lost × 30 patients = <strong className="font-bold text-[#0F172A]">5 hours a day.</strong>
      </>
    ),
  },
  {
    icon: PenLine,
    title: 'The endless handwritten prescription',
    body: 'Write by hand, cross out, start again. Then the pharmacist calls in the middle of a consultation because he cannot read your handwriting.',
    cost: 'Cost: 5 to 10 minutes per patient, each week.',
  },
  {
    icon: WifiOff,
    title: '"Cloud" software cut off by 4G',
    body: "ADSL down, weak 4G network: your software stops. Your patients are already in the waiting room. You're wasting the day.",
    cost: 'Cost: a paid subscription for an unavailable tool.',
  },
];

export const ProblemSection: React.FC<ProblemSectionProps> = ({ onNavigateOrder }) => {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-bold tracking-[0.06em] uppercase text-slate-600 mb-4">
            DOES THIS MEAN ANYTHING TO YOU, DOCTOR?
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#0F172A] mb-3 text-balance">
            The true cost of &quot;we&apos;ve always done it like that&quot;
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            It&apos;s not just papers that fly away. It&apos;s your time, energy and income — every day, a little more.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {PROBLEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] text-slate-600 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#0F172A] leading-snug mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed mb-5">{item.body}</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[12px] text-slate-600">
                  {item.cost}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onNavigateOrder}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1652E8] hover:bg-[#1243C2] text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            <span>I want to settle this — 9,900 DA</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
