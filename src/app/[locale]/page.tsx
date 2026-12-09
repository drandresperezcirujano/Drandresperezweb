"use client";
import dynamic from 'next/dynamic';

// Componentes estáticos (sin useState)
import Header from '@/components/Header';
import WelcomeSection from '@/components/WelcomeSection';
import PhilosophySection from '@/components/PhilosophySection';
import TreatmentsSection from '@/components/TreatmentsSection';
import DrFaceSection from '@/components/DrFaceSection';
import Footer from '@/components/Footer';
import FloatingContactButton from '@/components/FloatingContactButton';

const SectionPlaceholder = ({ className }: { className: string }) => (
  <div className={className} aria-hidden="true" />
);

// Componentes dinámicos (con useState) - se cargan solo en el cliente
const HeroSlider = dynamic(() => import('@/components/HeroSlider'), {
  ssr: false,
  loading: () => (
    <SectionPlaceholder
      className="h-screen bg-gradient-to-r from-gray-800 via-gray-600 to-gray-400"
    />
  )
});

const SurgicalProceduresSection = dynamic(() => import('@/components/SurgicalProceduresSection'), {
  ssr: false,
  loading: () => (
    <SectionPlaceholder
      className="min-h-screen bg-gradient-to-br from-amber-100 to-amber-200"
    />
  )
});

const ResultsGallerySection = dynamic(() => import('@/components/ResultsGallerySection'), {
  ssr: false,
  loading: () => (
    <SectionPlaceholder className="h-96 bg-white" />
  )
});

const TestimonialsSection = dynamic(() => import('@/components/TestimonialsSection'), {
  ssr: false,
  loading: () => (
    <SectionPlaceholder className="h-96 bg-gray-50" />
  )
});

const AccreditationsSection = dynamic(() => import('@/components/AccreditationsSection'), {
  ssr: false,
  loading: () => (
    <SectionPlaceholder className="h-64 bg-white" />
  )
});

const FourCardsSection = dynamic(() => import('@/components/FourCardsSection'), {
  ssr: false,
  loading: () => (
    <SectionPlaceholder className="h-96 bg-gray-100" />
  )
});

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Header />
      <HeroSlider />
      <SurgicalProceduresSection />
      <AccreditationsSection />
      <WelcomeSection />
      <FourCardsSection />
      <PhilosophySection />
      <TreatmentsSection />
      <ResultsGallerySection />
      <TestimonialsSection />
      <DrFaceSection />
      <Footer />

      {/* Botón flotante de contacto */}
      <FloatingContactButton />
    </main>
  );
}