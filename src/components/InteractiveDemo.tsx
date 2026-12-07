import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ClinixLogo } from './ClinixLogo';

export type DemoTabKey = 'dashboard' | 'patients' | 'order-a5' | 'queue' | 'cashier' | 'statistics';

interface CaptureItem {
  key: DemoTabKey;
  index: number;
  thumbLabel: string;
  windowTitle: string;
  caption: string;
  captureSrc: string;
}

const SOFTWARE_CAPTURES: CaptureItem[] = [
  {
    key: 'dashboard',
    index: 1,
    thumbLabel: 'Dashboard',
    windowTitle: 'Dashboard — overview',
    caption: "Today's meeting, turnover in dinars and final consultations: your whole day at a glance.",
    captureSrc: '/assets/aistudio/image_21d69f60.png',
  },
  {
    key: 'patients',
    index: 2,
    thumbLabel: 'Patients',
    windowTitle: 'Patients — complete medical record',
    caption: 'Search by name or phone in 1 second: complete history, allergies, blood group and past visits.',
    captureSrc: '/assets/aistudio/image_df3fc491.png',
  },
  {
    key: 'order-a5',
    index: 3,
    thumbLabel: 'Order A5',
    windowTitle: 'Ordonnances — A5 prescription',
    caption:
      'Integrated Algerian drug database: pick medication, set dosage and print a clean A5 prescription in 5 seconds.',
    captureSrc: '/assets/aistudio/image_95183429.png',
  },
  {
    key: 'queue',
    index: 4,
    thumbLabel: 'Queue',
    windowTitle: "File d'attente — waiting room",
    caption:
      'Your secretary registers arrivals at reception; you see who is next on your screen without leaving your desk.',
    captureSrc: '/assets/aistudio/image_8e741c13.png',
  },
  {
    key: 'cashier',
    index: 5,
    thumbLabel: 'Cashier',
    windowTitle: 'Caisse — daily cash register',
    caption:
      'Track paid consultations and unpaid balances in real time without a separate spreadsheet or calculator.',
    captureSrc: '/assets/aistudio/image_e0d01031.png',
  },
  {
    key: 'statistics',
    index: 6,
    thumbLabel: 'Statistics',
    windowTitle: 'Statistiques — practice analytics',
    caption:
      'Monthly revenue, consultation volume and payment breakdown calculated automatically from your daily activity.',
    captureSrc: '/assets/aistudio/image_44a75d8d.png',
  },
];

export const InteractiveDemo: React.FC = () => {
  const [activeKey, setActiveKey] = useState<DemoTabKey>('dashboard');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeCapture =
    SOFTWARE_CAPTURES.find((item) => item.key === activeKey) ?? SOFTWARE_CAPTURES[0];

  const stepCapture = (delta: number) => {
    const curIndex = SOFTWARE_CAPTURES.findIndex((item) => item.key === activeKey);
    const nextIndex = (curIndex + delta + SOFTWARE_CAPTURES.length) % SOFTWARE_CAPTURES.length;
    setActiveKey(SOFTWARE_CAPTURES[nextIndex].key);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') stepCapture(1);
      if (e.key === 'ArrowLeft') stepCapture(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const renderPreviewFrame = (inLightbox: boolean) => (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_18px_45px_-20px_rgba(15,23,42,0.14)] overflow-hidden">
      {/* Window Titlebar */}
      <div className="px-4 py-2.5 border-b border-slate-200 bg-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <ClinixLogo size="sm" variant="compact" />
          <span className="text-xs font-semibold text-slate-700 truncate">
            {activeCapture.windowTitle}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold tabular-nums">
            {activeCapture.index}/{SOFTWARE_CAPTURES.length}
          </span>

          {inLightbox ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close enlarged screenshot"
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              title="Enlarge screenshot"
              aria-label="Enlarge screenshot"
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Screenshot Preview */}
      <div className="relative bg-[#F8FAFC] group">
        <button
          type="button"
          onClick={() => !inLightbox && setLightboxOpen(true)}
          aria-label={
            inLightbox
              ? activeCapture.windowTitle
              : `Open ${activeCapture.thumbLabel} screenshot in lightbox`
          }
          className={`w-full block focus:outline-none ${
            inLightbox ? 'cursor-default' : 'cursor-zoom-in'
          }`}
        >
          <img
            src={activeCapture.captureSrc}
            alt={`ClinixOS Pro — ${activeCapture.windowTitle}`}
            className="w-full aspect-video object-contain bg-[#F8FAFC] block select-none transition-opacity duration-200"
          />
        </button>

        <button
          type="button"
          onClick={() => stepCapture(-1)}
          aria-label="Previous screenshot"
          className="w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => stepCapture(1)}
          aria-label="Next screenshot"
          className="w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-slate-200 shadow-sm text-slate-700 flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Caption Bar */}
      <div className="px-4 py-3 border-t border-slate-200 bg-white text-center text-xs sm:text-[13px] text-slate-600">
        {activeCapture.caption}
      </div>
    </div>
  );

  return (
    <section id="demo" className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[680px] mx-auto mb-7">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-slate-200 bg-white text-[10.5px] font-bold tracking-[0.06em] uppercase text-slate-600 mb-3">
            REAL DEMO
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#0F172A] mb-2.5 text-balance">
            See the real software — <span className="text-[#1652E8]">not a model</span>
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Dashboard, patients, A5 prescriptions, waiting room, checkout, statistics. Click on a
            thumbnail to enlarge it.
          </p>
        </div>

        <div className="max-w-[920px] mx-auto">
          {renderPreviewFrame(false)}

          {/* Horizontal Screenshot Thumbnails */}
          <div
            aria-label="Software screenshot thumbnails"
            className="mt-4 flex gap-3 overflow-x-auto pb-2 lg:pb-0 lg:grid lg:grid-cols-6 lg:overflow-visible snap-x snap-mandatory"
          >
            {SOFTWARE_CAPTURES.map((item) => {
              const isSelected = activeKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveKey(item.key)}
                  aria-pressed={isSelected}
                  className={`group shrink-0 w-[148px] sm:w-[168px] lg:w-auto snap-start rounded-xl bg-white p-2 text-center transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#1652E8] shadow-sm'
                      : 'border border-slate-200 hover:border-slate-300 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="aspect-video rounded-lg bg-[#F8FAFC] border border-slate-100 mb-1.5 overflow-hidden">
                    <img
                      src={item.captureSrc}
                      alt={`${item.thumbLabel} screenshot`}
                      className="w-full h-full object-contain bg-[#F8FAFC] block transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <span
                    className={`block text-xs font-semibold transition-colors ${
                      isSelected ? 'text-[#1652E8]' : 'text-slate-700 group-hover:text-[#0F172A]'
                    }`}
                  >
                    {item.thumbLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ClinixOS Pro Screenshot Lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center overflow-y-auto"
        >
          <div className="w-full max-w-[1060px] my-auto">{renderPreviewFrame(true)}</div>
        </div>
      )}
    </section>
  );
};
