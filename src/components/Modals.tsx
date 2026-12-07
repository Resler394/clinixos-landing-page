import React, { useState } from 'react';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import type { LegalDocKey } from './PreFooterAndFooter';

interface MigrationQuoteModalProps {
  open: boolean;
  onClose: () => void;
}

export const MigrationQuoteModal: React.FC<MigrationQuoteModalProps> = ({ open, onClose }) => {
  const [doctorName, setDoctorName] = useState('');
  const [phone, setPhone] = useState('');
  const [currentSoftware, setCurrentSoftware] = useState('EasyDoc');
  const [estimatedPatients, setEstimatedPatients] = useState('1,000 – 5,000 patients');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/migration-quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorName, phone, currentSoftware, estimatedPatients, notes }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Please verify your details.');
        return;
      }
      setSubmittedId(data.quote.id);
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a migration quote"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs p-4 flex items-center justify-center overflow-y-auto"
    >
      <div className="w-full max-w-[480px] rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1652E8]">
              DATA MIGRATION QUOTE
            </p>
            <h3 className="text-lg font-extrabold text-[#0F172A]">
              Import your existing patient files
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedId ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-slate-700">
                <p className="font-bold text-[#0F172A] mb-1">
                  Migration request saved ({submittedId})
                </p>
                A technician will contact you on <strong className="tabular-nums">{phone}</strong> to inspect your {currentSoftware} export and give you a fixed estimate.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmittedId(null);
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-[#1652E8] text-white text-xs font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {error && (
              <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 font-medium">
                {error}
              </div>
            )}
            <div>
              <label className="block font-bold text-[#0F172A] mb-1">Doctor name *</label>
              <input
                type="text"
                required
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                placeholder="Ex: Dr. Mansouri Karim"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#1652E8]"
              />
            </div>
            <div>
              <label className="block font-bold text-[#0F172A] mb-1">Mobile phone (05/06/07) *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0558 495 780"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#1652E8] tabular-nums"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-[#0F172A] mb-1">Current software</label>
                <select
                  value={currentSoftware}
                  onChange={(e) => setCurrentSoftware(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white outline-none focus:border-[#1652E8]"
                >
                  <option value="EasyDoc">EasyDoc</option>
                  <option value="Daoini">Daoini</option>
                  <option value="Excel / CSV">Excel / CSV</option>
                  <option value="Other local database">Other local database</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-[#0F172A] mb-1">Patient volume</label>
                <select
                  value={estimatedPatients}
                  onChange={(e) => setEstimatedPatients(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white outline-none focus:border-[#1652E8]"
                >
                  <option value="Under 1,000 patients">Under 1,000 patients</option>
                  <option value="1,000 – 5,000 patients">1,000 – 5,000 patients</option>
                  <option value="5,000+ patients">5,000+ patients</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-bold text-[#0F172A] mb-1">Notes (optional)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Need patient history and prescription templates..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#1652E8]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1652E8] hover:bg-[#1243C2] text-white font-bold cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Send quote request</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface TestimonialModalProps {
  open: boolean;
  onClose: () => void;
}

export const TestimonialModal: React.FC<TestimonialModalProps> = ({ open, onClose }) => {
  const [doctorName, setDoctorName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorName, specialty, wilaya, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Could not save testimonial.');
        return;
      }
      setSaved(true);
    } catch {
      setError('Network error.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Send your testimonial"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs p-4 flex items-center justify-center"
    >
      <div className="w-full max-w-[460px] rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-lg font-extrabold text-[#0F172A]">Share your ClinixOS Pro feedback</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {saved ? (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] text-slate-700">
              Thank you, Doctor! Your testimonial has been recorded.
            </div>
            <button
              type="button"
              onClick={() => {
                setSaved(false);
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-[#1652E8] text-white font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            {error && <p className="text-red-600 font-medium">{error}</p>}
            <input
              type="text"
              required
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              placeholder="Doctor name (Ex: Dr. Amrani)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="Specialty"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
              <input
                type="text"
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                placeholder="Wilaya"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How has ClinixOS Pro helped your daily consultations?"
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1652E8] text-white font-bold cursor-pointer"
            >
              Submit testimonial
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const LEGAL_DOCS: Record<LegalDocKey, { title: string; body: string[] }> = {
  legal: {
    title: 'Legal Notice',
    body: [
      'ClinixOS Pro is published for independent medical practices across all 58 wilayas of Algeria.',
      'Distribution & Cash-on-Delivery Logistics: Yalidine Express and Maystro Delivery.',
      'Practitioner Support: WhatsApp 0558 495 780 (7 days a week).',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      '100% Offline Architecture: ClinixOS Pro stores all patient medical records locally on your office computer. We have zero remote access to your patient database.',
      'Order Form Confidentiality: Your name, phone number, wilaya, municipality, and clinic address are used exclusively to confirm and deliver your USB key.',
      'Your contact information is never sold, rented, or shared with third-party advertisers.',
    ],
  },
  terms: {
    title: 'General Conditions of Sale',
    body: [
      'Price: 9,900 DA all-inclusive (USB key, lifetime license for 2 workstations: Doctor + Secretary, and delivery across 58 wilayas).',
      'Payment Method: Cash on delivery after opening and inspecting the package at reception.',
      'Optional Data Migration: Import from EasyDoc, Daoini, or Excel is quoted separately prior to execution.',
    ],
  },
  warranty: {
    title: '7-Day Satisfied or Refunded Warranty',
    body: [
      'Install ClinixOS Pro on your Windows PC or Mac and use it in real consultations for 7 days from reception.',
      'If you are not satisfied for any reason, call our support line (0558 495 780) within 7 days to receive a full 9,900 DA refund with no forms and no questions asked.',
    ],
  },
};

export const LegalModal: React.FC<{ activeDoc: LegalDocKey | null; onClose: () => void }> = ({
  activeDoc,
  onClose,
}) => {
  if (!activeDoc) return null;
  const doc = LEGAL_DOCS[activeDoc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs p-4 flex items-center justify-center"
    >
      <div className="w-full max-w-[500px] rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h3 className="text-lg font-extrabold text-[#0F172A]">{doc.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal modal"
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3 text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5">
          {doc.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
