import React, { useEffect, useId, useRef, useState } from 'react';
import { Calendar, MapPin, Phone, Plus } from 'lucide-react';
import {
  BUSINESS_CONTACT_CONFIG,
  buildGoogleMapsHref,
  buildPhoneHref,
  buildWhatsAppHref,
  type QuickActionsContactConfig,
} from '../config/contactConfig';

export interface FloatingQuickActionsProps {
  /** Override any business contact fields without modifying global config */
  config?: Partial<QuickActionsContactConfig>;
  /** Optional handler invoked when Appointments is clicked (e.g. smooth scroll or open booking modal) */
  onAppointmentClick?: () => void;
  /** Optional className override for positioning adjustments */
  className?: string;
}

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-[21px] h-[21px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12.04 2.5C6.8 2.5 2.54 6.72 2.54 11.93c0 1.68.44 3.31 1.29 4.75L2.5 21.5l4.98-1.3a9.52 9.52 0 0 0 4.56 1.15h.01c5.23 0 9.49-4.22 9.49-9.42A9.43 9.43 0 0 0 12.04 2.5Z"
      fill="currentColor"
    />
    <path
      d="M17.34 14.95c-.23-.11-1.35-.66-1.56-.74-.21-.08-.36-.11-.51.11-.15.23-.59.74-.72.89-.13.15-.26.17-.49.06-.23-.11-.96-.35-1.83-1.12-.68-.6-1.13-1.34-1.27-1.57-.13-.23-.01-.35.1-.46.1-.1.23-.26.34-.4.11-.13.15-.23.23-.38.08-.15.04-.28-.02-.4-.06-.11-.51-1.22-.7-1.67-.18-.44-.37-.38-.51-.39h-.44c-.15 0-.4.06-.61.28-.21.23-.8.78-.8 1.9 0 1.12.82 2.2 0.93 2.35.11.15 1.61 2.46 3.9 3.44.54.23.97.37 1.3.48.55.17 1.05.15 1.44.09.44-.07 1.35-.55 1.54-1.08.19-.53.19-.99.13-1.08-.06-.1-.21-.15-.44-.27Z"
      fill="#07182F"
    />
  </svg>
);

export const FloatingQuickActions: React.FC<FloatingQuickActionsProps> = ({
  config,
  onAppointmentClick,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const mergedConfig: QuickActionsContactConfig = {
    ...BUSINESS_CONTACT_CONFIG,
    ...config,
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const focusWasInside = containerRef.current?.contains(document.activeElement);
        setIsOpen(false);
        if (focusWasInside) {
          toggleButtonRef.current?.focus();
        }
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleAppointments = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    if (onAppointmentClick) {
      event.preventDefault();
      onAppointmentClick();
      return;
    }
    const target = document.getElementById(mergedConfig.appointmentsTargetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const secondaryActions = [
    {
      key: 'phone',
      label: `Call ${mergedConfig.phoneDisplay}`,
      ariaLabel: `Call us at ${mergedConfig.phoneDisplay}`,
      href: buildPhoneHref(mergedConfig.phoneNumber),
      external: false,
      onClick: () => setIsOpen(false),
      icon: <Phone className="w-[19px] h-[19px] fill-current" strokeWidth={1.75} aria-hidden="true" />,
      openDelayMs: 135,
      closeDelayMs: 0,
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      ariaLabel: `Chat on WhatsApp (${mergedConfig.phoneDisplay})`,
      href: buildWhatsAppHref(mergedConfig.whatsAppNumber, mergedConfig.whatsAppWelcomeMessage),
      external: true,
      onClick: () => setIsOpen(false),
      icon: <WhatsAppGlyph className="w-[22px] h-[22px]" />,
      openDelayMs: 90,
      closeDelayMs: 35,
    },
    {
      key: 'appointments',
      label: 'Appointments',
      ariaLabel: 'Go to appointment and order booking section',
      href: `#${mergedConfig.appointmentsTargetId}`,
      external: false,
      onClick: handleAppointments,
      icon: <Calendar className="w-[19px] h-[19px]" strokeWidth={2} aria-hidden="true" />,
      openDelayMs: 45,
      closeDelayMs: 70,
    },
    {
      key: 'location',
      label: 'Location',
      ariaLabel: 'Open business location in Google Maps',
      href: buildGoogleMapsHref(mergedConfig.googleMapsUrl),
      external: true,
      onClick: () => setIsOpen(false),
      icon: <MapPin className="w-[19px] h-[19px]" strokeWidth={2} aria-hidden="true" />,
      openDelayMs: 0,
      closeDelayMs: 105,
    },
  ];

  return (
    <div
      ref={containerRef}
      data-testid="floating-quick-actions"
      className={
        className ??
        'fixed right-[20px] bottom-[calc(70px+env(safe-area-inset-bottom,0px))] sm:bottom-[calc(24px+env(safe-area-inset-bottom,0px))] z-40 flex flex-col items-center gap-[10px]'
      }
    >
      {/* Secondary Action Buttons stacked vertically above the main + button */}
      <nav
        id={menuId}
        aria-label="Quick contact and booking actions"
        aria-hidden={!isOpen}
        className={`flex flex-col items-center gap-[10px] ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {secondaryActions.map((action) => (
          <div
            key={action.key}
            style={{
              transitionDelay: `${isOpen ? action.openDelayMs : action.closeDelayMs}ms`,
            }}
            className={`relative group flex items-center transition-all duration-200 ease-out ${
              isOpen
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-3 scale-90'
            }`}
          >
            {/* Desktop Tooltip */}
            <span
              role="tooltip"
              className="hidden sm:block pointer-events-none select-none absolute right-[calc(100%+12px)] px-2.5 py-1.5 rounded-lg bg-[#07182F] text-white text-xs font-medium whitespace-nowrap shadow-[0_6px_16px_rgba(7,24,47,0.24)] opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-has-[:focus-visible]:opacity-100 group-has-[:focus-visible]:translate-x-0 transition-all duration-150"
            >
              {action.label}
            </span>

            <a
              href={action.href}
              target={action.external ? '_blank' : undefined}
              rel={action.external ? 'noopener noreferrer' : undefined}
              aria-label={action.ariaLabel}
              tabIndex={isOpen ? 0 : -1}
              onClick={action.onClick}
              className="w-12 h-12 rounded-full bg-[#07182F] hover:bg-[#0D2444] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(7,24,47,0.28)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07558A]"
            >
              {action.icon}
            </a>
          </div>
        ))}
      </nav>

      {/* Main Action Toggle Button (+) */}
      <div className="relative group flex items-center">
        <span
          role="tooltip"
          className="hidden sm:block pointer-events-none select-none absolute right-[calc(100%+12px)] px-2.5 py-1.5 rounded-lg bg-[#07182F] text-white text-xs font-medium whitespace-nowrap shadow-[0_6px_16px_rgba(7,24,47,0.24)] opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-has-[:focus-visible]:opacity-100 group-has-[:focus-visible]:translate-x-0 transition-all duration-150"
        >
          {isOpen ? 'Close quick actions' : 'Quick actions'}
        </span>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={isOpen ? 'Close quick actions menu' : 'Open quick actions menu'}
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-14 h-14 rounded-full bg-[#07558A] hover:bg-[#0964A3] text-white flex items-center justify-center shadow-[0_10px_24px_rgba(7,85,138,0.36)] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07558A]"
        >
          <Plus
            className={`w-6 h-6 transition-transform duration-300 ease-out ${
              isOpen ? 'rotate-45' : 'rotate-0'
            }`}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};
