import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { InteractiveDemo } from './components/InteractiveDemo';
import { BenefitsAndComparison } from './components/BenefitsAndComparison';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { OrderSection } from './components/OrderSection';
import { PreFooterAndFooter, type LegalDocKey } from './components/PreFooterAndFooter';
import { LegalModal, MigrationQuoteModal, TestimonialModal } from './components/Modals';
import { FloatingQuickActions } from './components/FloatingQuickActions';

export default function App() {
  const [migrationOpen, setMigrationOpen] = useState(false);
  const [testimonialOpen, setTestimonialOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar onNavigateOrder={() => scrollToSection('order')} />

      <main>
        <HeroSection
          onNavigateOrder={() => scrollToSection('order')}
          onNavigateDemo={() => scrollToSection('demo')}
        />
        <ProblemSection onNavigateOrder={() => scrollToSection('order')} />
        <SolutionSection onNavigateDemo={() => scrollToSection('demo')} />
        <InteractiveDemo />
        <BenefitsAndComparison />
        <PricingSection
          onNavigateOrder={() => scrollToSection('order')}
          onOpenMigrationModal={() => setMigrationOpen(true)}
        />
        <FaqSection onNavigateOrder={() => scrollToSection('order')} />
        <OrderSection
          onOpenMigrationModal={() => setMigrationOpen(true)}
          onOpenPrivacyModal={() => setLegalDoc('privacy')}
          onOpenWhatsApp={() => setWhatsAppOpen(true)}
        />
      </main>

      <PreFooterAndFooter
        onNavigateOrder={() => scrollToSection('order')}
        onOpenTestimonialModal={() => setTestimonialOpen(true)}
        onOpenLegalModal={(doc) => setLegalDoc(doc)}
        whatsAppOpen={whatsAppOpen}
        setWhatsAppOpen={setWhatsAppOpen}
      />

      <MigrationQuoteModal open={migrationOpen} onClose={() => setMigrationOpen(false)} />
      <TestimonialModal open={testimonialOpen} onClose={() => setTestimonialOpen(false)} />
      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
      <FloatingQuickActions onAppointmentClick={() => scrollToSection('order')} />
    </div>
  );
}
