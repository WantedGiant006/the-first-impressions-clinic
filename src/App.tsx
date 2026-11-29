import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutClinic } from './components/AboutClinic';
import { DoctorProfile } from './components/DoctorProfile';
import { Treatments } from './components/Treatments';
import { TreatmentDetailModal } from './components/TreatmentDetailModal';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { AppointmentBooking } from './components/AppointmentBooking';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BrochureModal } from './components/BrochureModal';
import { QuickContactFloating } from './components/QuickContactFloating';
import type { Treatment } from './types';

export function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [bookingTreatment, setBookingTreatment] = useState<string>('');
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  const scrollToBooking = (treatmentName?: string) => {
    if (treatmentName) {
      setBookingTreatment(treatmentName);
    }
    const element = document.getElementById('booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#102D52] font-sans selection:bg-[#C5A15B]/20 selection:text-[#082B60] relative">
      
      {/* Premium Initial Preloader */}
      <Preloader onComplete={() => {}} />

      {/* Main Luxury Navigation Bar */}
      <Navbar
        onOpenBooking={() => scrollToBooking()}
        onOpenBrochure={() => setIsBrochureOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenBooking={() => scrollToBooking()} />

        {/* About the Clinic */}
        <AboutClinic
          onOpenBooking={() => scrollToBooking()}
          onOpenBrochure={() => setIsBrochureOpen(true)}
        />

        {/* About the Doctor: Dr. Anjali Raheja */}
        <DoctorProfile
          onOpenBooking={() => scrollToBooking()}
          onOpenBrochure={() => setIsBrochureOpen(true)}
        />

        {/* Treatments & Services (3 Categories, 24 Treatments) */}
        <Treatments
          onSelectTreatment={(treatment) => setSelectedTreatment(treatment)}
          onBookTreatment={(treatmentName) => scrollToBooking(treatmentName)}
        />

        {/* Why Choose The First Impressions (7 Key Pillars) */}
        <WhyChooseUs onOpenBooking={() => scrollToBooking()} />

        {/* Clinic & Facilities Gallery with Lightbox */}
        <Gallery />

        {/* Patient Testimonials (Ethical Placeholders) */}
        <Testimonials />

        {/* Appointment Booking Enquiry Section & WhatsApp Workflow */}
        <AppointmentBooking initialTreatment={bookingTreatment} />

        {/* Contact & Location with Interactive Google Map */}
        <ContactSection />
      </main>

      {/* Midnight Navy & Champagne Gold Footer */}
      <Footer
        onOpenBooking={() => scrollToBooking()}
        onOpenBrochure={() => setIsBrochureOpen(true)}
      />

      {/* Treatment Deep-Dive Modal */}
      <TreatmentDetailModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onSelectForBooking={(treatmentName) => scrollToBooking(treatmentName)}
      />

      {/* Original Clinic Brochure & Profile Viewer Modal */}
      <BrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />

      {/* Quick Floating WhatsApp & Call Actions */}
      <QuickContactFloating onOpenBooking={() => scrollToBooking()} />

    </div>
  );
}

export default App;
