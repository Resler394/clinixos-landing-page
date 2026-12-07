import React from 'react';
import { ArrowRight, Plug, Printer, Search } from 'lucide-react';

interface SolutionSectionProps {
  onNavigateDemo: () => void;
}

const STEPS = [
  {
    num: '01',
    icon: Plug,
    title: 'Plug in the USB stick',
    body: 'The key arrives at your home via Yalidine or Maystro. Plug it into any Windows PC or Mac, launch the installer in 2 clicks. Everything is already configured.',
    tag: 'LESS THAN 10 MINUTES',
  },
  {
    num: '02',
    icon: Search,
    title: 'Find each patient in 1 click',
    body: 'Type the name or phone number. Full history, prescriptions and notes are displayed instantly. Your secretary sees the queue in real time.',
    tag: 'INSTANT SEARCH',
  },
  {
    num: '03',
    icon: Printer,
    title: 'Print Order A5',
    body: 'The drug base is integrated. You choose, you print: a clear A5 prescription, readable by all pharmacists, in 5 seconds.',
    tag: '5 SECONDS FLAT',
  },
];

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onNavigateDemo }) => {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[660px] mx-auto mb-12">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-bold tracking-[0.06em] uppercase text-slate-600 mb-4">
            THE SOLUTION
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#0F172A] mb-3 text-balance">
            Three gestures. Ten minutes. <span className="text-[#1652E8]">No technician.</span>
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            No complicated training, no appointments to wait, no Internet required. You plug in, you click, you consult.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-9">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[26px] font-extrabold text-slate-300 tabular-nums leading-none">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#1652E8] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#0F172A] mb-2">{step.title}</h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed mb-5">{step.body}</p>
                </div>

                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#EFF6FF] text-[#1652E8] text-[10.5px] font-bold tracking-wide uppercase">
                    {step.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onNavigateDemo}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <span>See the software in action</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
