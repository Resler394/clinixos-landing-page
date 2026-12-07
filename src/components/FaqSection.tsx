import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

interface FaqSectionProps {
  onNavigateOrder: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onNavigateOrder }) => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-[740px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-bold tracking-[0.06em] uppercase text-slate-600 mb-4">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#0F172A] mb-3 text-balance">
            Questions <span className="text-[#1652E8]">before ordering</span>
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Everything you need to know to equip your office with complete peace of mind.
          </p>
        </div>

        <div className="space-y-3 mb-9">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors ${
                  isOpen ? 'border-[#1652E8]/40 bg-[#F8FAFC]' : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-[#0F172A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1652E8]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 pb-4 text-[13.5px] text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3"
                  >
                    {item.answer}
                  </div>
                )}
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
            <span>Order my USB key — 9,900 DA</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
