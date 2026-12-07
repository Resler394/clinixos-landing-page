import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, PackageCheck, ShieldCheck } from 'lucide-react';
import { ALGERIA_WILAYAS } from '../data/wilayas';
import {
  getMunicipalitiesForWilaya,
  validateOrderForm,
  type OrderValidationErrors,
} from '../utils/clinixos';

export interface ConfirmedOrder {
  reference: string;
  fullName: string;
  phone: string;
  wilayaCode: string;
  wilayaName: string;
  municipality: string;
  address: string;
  amountDa: number;
  status: string;
  createdAt: string;
}

interface OrderSectionProps {
  onOpenMigrationModal: () => void;
  onOpenPrivacyModal: () => void;
  onOpenWhatsApp: () => void;
}

const STORAGE_KEY = 'clinixos_last_order_ref';

export const OrderSection: React.FC<OrderSectionProps> = ({
  onOpenMigrationModal,
  onOpenPrivacyModal,
  onOpenWhatsApp,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const municipalities = useMemo(() => getMunicipalitiesForWilaya(wilayaCode), [wilayaCode]);

  useEffect(() => {
    const savedRef = window.localStorage.getItem(STORAGE_KEY);
    if (!savedRef) return;
    fetch(`/api/orders/${encodeURIComponent(savedRef)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.order) {
          setConfirmedOrder(data.order as ConfirmedOrder);
        }
      })
      .catch(() => {});
  }, []);

  const handleWilayaChange = (nextCode: string) => {
    setWilayaCode(nextCode);
    setMunicipality('');
    setErrors((prev) => ({ ...prev, wilayaCode: undefined, municipality: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateOrderForm({
      fullName,
      phone,
      wilayaCode,
      municipality,
      address,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const wilayaObj = ALGERIA_WILAYAS.find((w) => w.code === wilayaCode);
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          wilayaCode,
          wilayaName: wilayaObj?.name ?? '',
          municipality,
          address: address.trim(),
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setServerError(payload?.error || 'Could not validate order. Please verify your details.');
        return;
      }
      const order = payload.order as ConfirmedOrder;
      setConfirmedOrder(order);
      window.localStorage.setItem(STORAGE_KEY, order.reference);
    } catch {
      setServerError('Network error while submitting your order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewOrder = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setConfirmedOrder(null);
    setFullName('');
    setPhone('');
    setWilayaCode('');
    setMunicipality('');
    setAddress('');
    setErrors({});
    setServerError(null);
  };

  return (
    <section id="order" className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-[980px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[660px] mx-auto mb-11">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1652E8] text-white text-[10.5px] font-bold tracking-[0.06em] uppercase mb-4">
            ORDER IN 60 SECONDS
          </div>
          <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0F172A] mb-3 text-balance">
            Order your USB key. <span className="text-[#1652E8]">Pay on delivery.</span>
          </h2>
          <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">
            Fill out the form. We will call you to confirm your order. You pay 9,900 DA in cash at reception, after checking the package.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form or Confirmed Receipt */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
            {confirmedOrder ? (
              <div data-testid="order-confirmation" className="space-y-5">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0]">
                  <PackageCheck className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-extrabold text-[#0F172A]">
                      Order registered — Reference{' '}
                      <span className="font-mono-code text-[#15803D]">{confirmedOrder.reference}</span>
                    </p>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                      Thank you, <strong>{confirmedOrder.fullName}</strong>. Our team will call{' '}
                      <strong className="tabular-nums">{confirmedOrder.phone}</strong> shortly to confirm shipment to{' '}
                      <strong>
                        {confirmedOrder.municipality}, {confirmedOrder.wilayaName} ({confirmedOrder.wilayaCode})
                      </strong>
                      .
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Order Reference</span>
                    <span className="font-bold font-mono-code text-[#0F172A]">{confirmedOrder.reference}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Delivery Wilaya</span>
                    <span className="font-semibold text-[#0F172A]">
                      {confirmedOrder.wilayaCode} — {confirmedOrder.wilayaName} ({confirmedOrder.municipality})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500 shrink-0">Office Address</span>
                    <span className="font-semibold text-[#0F172A] text-right">{confirmedOrder.address}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200">
                    <span className="font-bold text-[#0F172A]">Payable at reception</span>
                    <span className="font-extrabold text-[#1652E8] tabular-nums">9,900 DA</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNewOrder}
                  className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#0F172A] transition-colors cursor-pointer"
                >
                  Place another order
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {serverError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700"
                  >
                    {serverError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="order-fullname"
                      className="block text-xs font-bold text-[#0F172A] mb-1.5"
                    >
                      First and last name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="order-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="Ex: Dr. Benali Mohamed"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors ${
                        errors.fullName
                          ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                          : 'border-slate-200 bg-white focus:border-[#1652E8]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-xs font-bold text-[#0F172A] mb-1.5"
                    >
                      Mobile phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="05 / 06 / 07 XX XX XX XX"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 tabular-nums outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                          : 'border-slate-200 bg-white focus:border-[#1652E8]'
                      }`}
                    />
                    {errors.phone ? (
                      <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.phone}</p>
                    ) : (
                      <p className="text-[11px] text-slate-400 mt-1">
                        We only call you to confirm the order.
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="order-wilaya"
                      className="block text-xs font-bold text-[#0F172A] mb-1.5"
                    >
                      Delivery Wilaya <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="order-wilaya"
                      required
                      value={wilayaCode}
                      onChange={(e) => handleWilayaChange(e.target.value)}
                      aria-invalid={Boolean(errors.wilayaCode)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#0F172A] outline-none transition-colors ${
                        errors.wilayaCode
                          ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                          : 'border-slate-200 bg-white focus:border-[#1652E8]'
                      }`}
                    >
                      <option value="">Select your wilaya (1 to 58)</option>
                      {ALGERIA_WILAYAS.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} — {w.name}
                        </option>
                      ))}
                    </select>
                    {errors.wilayaCode && (
                      <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.wilayaCode}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-municipality"
                      className="block text-xs font-bold text-[#0F172A] mb-1.5"
                    >
                      Municipality/city <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="order-municipality"
                      required
                      disabled={!wilayaCode}
                      value={municipality}
                      onChange={(e) => {
                        setMunicipality(e.target.value);
                        if (errors.municipality) setErrors((p) => ({ ...p, municipality: undefined }));
                      }}
                      aria-invalid={Boolean(errors.municipality)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                        !wilayaCode
                          ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
                          : errors.municipality
                          ? 'border-red-400 bg-red-50/40 text-[#0F172A]'
                          : 'border-slate-200 bg-white text-[#0F172A] focus:border-[#1652E8]'
                      }`}
                    >
                      <option value="">
                        {wilayaCode ? 'Select municipality/city' : 'First the wilaya ↑'}
                      </option>
                      {municipalities.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    {errors.municipality && (
                      <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.municipality}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    Exact address of the office or landmark <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) setErrors((p) => ({ ...p, address: undefined }));
                    }}
                    placeholder="Ex: Cité 500 logts, Building B, opposite the clinic..."
                    aria-invalid={Boolean(errors.address)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors ${
                      errors.address
                        ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                        : 'border-slate-200 bg-white focus:border-[#1652E8]'
                    }`}
                  />
                  {errors.address && (
                    <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.address}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#1652E8] hover:bg-[#1243C2] disabled:opacity-70 text-white text-xs sm:text-sm font-bold tracking-wide uppercase shadow-sm transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>VALIDATING ORDER...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>VALIDATE MY ORDER — 9,900 DA ON DELIVERY</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-slate-500 leading-relaxed">
                  By validating, you agree to be contacted by telephone to confirm your order. Your data remains confidential and is never resold.{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacyModal}
                    className="underline hover:text-[#0F172A] cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  .
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenWhatsApp}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] hover:underline cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>A question? WhatsApp: 0558 495 780</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Order Summary + 7-day warranty */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                ORDER SUMMARY
              </p>
              <h3 className="text-base font-extrabold text-[#0F172A] mb-4">
                ClinixOS Pro USB Pack
              </h3>

              <div className="space-y-2.5 text-xs sm:text-[13px] pb-4 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">USB key + lifetime license</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">9,900 DA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Delivery 58 wilayas</span>
                  <span className="font-bold text-[#15803D]">INCLUDED</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Payment method</span>
                  <span className="font-semibold text-[#0F172A]">Cash at reception</span>
                </div>
              </div>

              <div className="py-4 border-b border-slate-200">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-[#0F172A]">
                    TOTAL TO BE PAID
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[28px] font-extrabold text-[#0F172A] tabular-nums leading-none">
                      9,900
                    </span>
                    <span className="text-xs font-bold text-slate-500">DA</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">After checking the package.</p>
                <p className="text-[11px] text-slate-500 mt-2.5 leading-relaxed">
                  Migration of your old files: paid service on estimate, not included in this total.{' '}
                  <button
                    type="button"
                    onClick={onOpenMigrationModal}
                    className="underline text-[#0F172A] hover:text-[#1652E8] font-medium cursor-pointer"
                  >
                    Request a quote
                  </button>
                  .
                </p>
              </div>

              <ul className="pt-4 space-y-2 text-xs text-slate-600">
                {[
                  'Confirmation call before shipment',
                  'You open and check the package before paying',
                  '2-click installation + WhatsApp support',
                  '100% offline · zero subscription',
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#BBF7D0] bg-[#ECFDF5] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold text-[#0F172A] mb-0.5">7 day warranty</p>
                <p className="text-slate-700">
                  Test in your office. If that doesn&apos;t suit you, we&apos;ll refund the 9,900 DA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
