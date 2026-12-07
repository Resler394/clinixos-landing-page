import React from 'react';
import {
  CheckCircle2,
  FilePlus2,
  LineChart,
  Maximize2,
  Printer,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';

const BENEFITS = [
  {
    icon: FilePlus2,
    title: 'Complete patient file',
    body: 'History of visits, history, assessments, clinical notes: the entire medical history of each patient found in one click. No more binders.',
    tag: 'ZERO FILES LOST',
  },
  {
    icon: Printer,
    title: 'A5 prescription in 5 seconds',
    body: 'Base of common medications in Algeria, rapid dosages, A5/A4 printing. Pharmacists read without disturbing you.',
    tag: '5 SEC PER PATIENT',
  },
  {
    icon: Users,
    title: 'Waiting room & appointments',
    body: 'Your secretary records arrivals. You see who is next on your screen. No more screaming in the hallway.',
    tag: 'QUIET WAITING ROOM',
  },
  {
    icon: Maximize2,
    title: 'Sync doctor — secretary',
    body: "Your two PCs communicate via the office's local network, even without Internet. Everyone works on the same file, in real time.",
    tag: '2 POSITIONS INCLUDED',
  },
  {
    icon: LineChart,
    title: 'Cash register & statistics of the day',
    body: 'Collections, fees, unpaid debts, revenue per month. Your numbers are sharp and available without a calculator.',
    tag: 'NO MORE BLIND PILOTING',
  },
  {
    icon: ShieldCheck,
    title: '100% offline + backup',
    body: 'No connection required. Your data stays at home, with backup and restoration in 1 click on USB key or external drive.',
    tag: 'NO CONNECTION REQUIRED',
  },
];

export const BenefitsAndComparison: React.FC = () => {
  return (
    <>
      {/* Section 6: Six problems fixed */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-[660px] mx-auto mb-12">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-bold tracking-[0.06em] uppercase text-slate-600 mb-4">
              EVERYTHING YOUR FIRM EARNS
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#0F172A] mb-3 text-balance">
              Just one tool. <span className="text-[#1652E8]">Six problems fixed.</span>
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              No additional modules to purchase. Everything is included in the lifetime license.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1652E8] flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-[15.5px] font-bold text-[#0F172A] mb-2">{b.title}</h3>
                    <p className="text-[13.5px] text-slate-600 leading-relaxed mb-5">{b.body}</p>
                  </div>

                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold tracking-wide uppercase">
                      {b.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Before / After */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-[660px] mx-auto mb-12">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-bold tracking-[0.06em] uppercase text-slate-600 mb-4">
              BEFORE AFTER
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#0F172A] mb-3 text-balance">
              Look at the difference, <span className="text-[#1652E8]">then choose</span>
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Two ways of practicing private medicine today in Algeria. Which one looks like your office?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Without */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-200">
                <span className="w-8 h-8 rounded-lg bg-slate-200/80 text-slate-500 flex items-center justify-center">
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-[#0F172A]">Without ClinixOS Pro</h3>
              </div>
              <ul className="space-y-3.5 text-[13.5px] text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="text-slate-400 font-bold leading-5" aria-hidden="true">×</span>
                  <span>Look for a file in the filing cabinets, while the waiting room waits.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-slate-400 font-bold leading-5" aria-hidden="true">×</span>
                  <span>Write each prescription by hand, then rewrite it when the pharmacist calls.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-slate-400 font-bold leading-5" aria-hidden="true">×</span>
                  <span>Cloud software blocked as soon as 4G or ADSL weakens.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-slate-400 font-bold leading-5" aria-hidden="true">×</span>
                  <span>Monthly subscription + technician fees each year.</span>
                </li>
              </ul>
            </div>

            {/* With ClinixOS Pro */}
            <div className="rounded-2xl border-2 border-[#1652E8] bg-white p-6 sm:p-7 shadow-xs">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-200">
                <span className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#15803D] flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-[#0F172A]">With ClinixOS Pro</h3>
              </div>
              <ul className="space-y-3.5 text-[13.5px] text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-[#0F172A]">Patient found in 1 click:</strong> complete history before you, peaceful consultation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-[#0F172A]">A5 prescription in 5 seconds,</strong> clear, readable by all pharmacists.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-[#0F172A]">100% offline:</strong> internet outage = normal consultation day.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-[#0F172A]">9,900 DA only once:</strong> lifetime license, zero subscriptions, zero surprises.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
