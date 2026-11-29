import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { routing } from '@/routing';
import VideosClientContent from './VideosClientContent';

const locales = routing.locales;

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isSpanish = locale === 'es';
  const isPortuguese = locale === 'pt-BR';
  const isFrench = locale === 'fr';
  const isGerman = locale === 'de';

  return {
    title: isSpanish
      ? 'Videoteca de Cirugía Plástica en Bogotá | Dr. Andrés Pérez'
      : isPortuguese
        ? 'Vídeos de Cirurgia Plástica em Bogotá | Dr. Andrés Pérez'
        : isFrench
          ? 'Vidéos de chirurgie plastique à Bogotá | Dr Andrés Pérez'
        : isGerman
          ? 'Videos zur Plastischen Chirurgie in Bogotá | Dr. Andrés Pérez'
        : 'Plastic Surgery Video Library in Bogota | Dr. Andres Perez',
    description: isSpanish
      ? 'Aprende sobre lifting facial, explantación mamaria y cirugía plástica en videos cortos explicados por el Dr. Andrés Pérez Nieto.'
      : isPortuguese
        ? 'Aprenda sobre lifting facial, explante mamário e cirurgia plástica em vídeos curtos explicados pelo Dr. Andrés Pérez Nieto.'
        : isFrench
          ? 'Découvrez le lifting facial, le retrait d’implants mammaires et la chirurgie plastique dans de courtes vidéos expliquées par le Dr Andrés Pérez Nieto.'
        : isGerman
          ? 'Erfahren Sie in kurzen Videos vom Dr. Andrés Pérez Nieto mehr über Facelifting, Implantatentfernung und Plastische Chirurgie.'
        : 'Learn about facelifts, breast explants, and plastic surgery in short videos explained by Dr. Andres Perez.',
    alternates: {
      canonical: `https://www.drandrespereznieto.com/${locale}/videos/`,
      languages: {
        'es-CO': `https://www.drandrespereznieto.com/es/videos/`,
        'en-US': `https://www.drandrespereznieto.com/en/videos/`,
        'pt-BR': `https://www.drandrespereznieto.com/pt-BR/videos/`,
        'fr-FR': `https://www.drandrespereznieto.com/fr/videos/`,
        'de-DE': `https://www.drandrespereznieto.com/de/videos/`,
        'x-default': `https://www.drandrespereznieto.com/es/videos/`
      }
    }
  };
}

export default async function VideosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Header />
      <main className="flex-grow">
        <VideosClientContent locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
