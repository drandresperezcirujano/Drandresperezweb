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
  const isItalian = locale === 'it';
  const isChinese = locale === 'zh-CN';
  const isJapanese = locale === 'ja';
  const isKorean = locale === 'ko';

  return {
    title: isSpanish
      ? 'Videoteca de Cirugía Plástica en Bogotá | Dr. Andrés Pérez'
      : isPortuguese
        ? 'Vídeos de Cirurgia Plástica em Bogotá | Dr. Andrés Pérez'
        : isFrench
          ? 'Vidéos de chirurgie plastique à Bogotá | Dr Andrés Pérez'
        : isGerman
          ? 'Videos zur Plastischen Chirurgie in Bogotá | Dr. Andrés Pérez'
        : isItalian
          ? 'Video di chirurgia plastica a Bogotá | Dr. Andrés Pérez'
        : isChinese
          ? '哥伦比亚波哥大整形外科视频 | Andrés Pérez 博士'
        : isJapanese
          ? 'ボゴタの形成外科動画 | Andrés Pérez 医師'
        : locale === 'ar'
          ? 'مكتبة فيديوهات الجراحة التجميلية في بوغوتا | Dr. Andrés Pérez'
        : isKorean
          ? '보고타 성형외과 동영상 | Andrés Pérez 박사'
        : 'Plastic Surgery Video Library in Bogota | Dr. Andres Perez',
    description: isSpanish
      ? 'Aprende sobre lifting facial, explantación mamaria y cirugía plástica en videos cortos explicados por el Dr. Andrés Pérez Nieto.'
      : isPortuguese
        ? 'Aprenda sobre lifting facial, explante mamário e cirurgia plástica em vídeos curtos explicados pelo Dr. Andrés Pérez Nieto.'
        : isFrench
          ? 'Découvrez le lifting facial, le retrait d’implants mammaires et la chirurgie plastique dans de courtes vidéos expliquées par le Dr Andrés Pérez Nieto.'
        : isGerman
          ? 'Erfahren Sie in kurzen Videos vom Dr. Andrés Pérez Nieto mehr über Facelifting, Implantatentfernung und Plastische Chirurgie.'
        : isItalian
          ? 'Scopri lifting, rimozione degli impianti mammari e chirurgia plastica in brevi video spiegati dal Dr. Andrés Pérez Nieto.'
        : isChinese
          ? '通过 Andrés Pérez Nieto 博士的短视频了解面部提升、乳房假体取出和整形外科。'
        : isJapanese
          ? 'Andrés Pérez Nieto 医師の短い動画で、フェイスリフト、豊胸バッグ抜去術、形成外科について学べます。'
        : locale === 'ar'
          ? 'تعرّف على شد الوجه وإزالة حشوات الثدي والجراحة التجميلية من خلال مقاطع فيديو قصيرة يشرحها Dr. Andrés Pérez Nieto.'
        : isKorean
          ? 'Andrés Pérez Nieto 박사가 설명하는 짧은 영상으로 안면거상술, 유방 보형물 제거와 성형외과에 대해 알아보세요.'
        : 'Learn about facelifts, breast explants, and plastic surgery in short videos explained by Dr. Andres Perez.',
    alternates: {
      canonical: `https://www.drandrespereznieto.com/${locale}/videos/`,
      languages: {
        'es-CO': `https://www.drandrespereznieto.com/es/videos/`,
        'en-US': `https://www.drandrespereznieto.com/en/videos/`,
        'pt-BR': `https://www.drandrespereznieto.com/pt-BR/videos/`,
        'fr-FR': `https://www.drandrespereznieto.com/fr/videos/`,
        'de-DE': `https://www.drandrespereznieto.com/de/videos/`,
        'it-IT': `https://www.drandrespereznieto.com/it/videos/`,
        'zh-CN': `https://www.drandrespereznieto.com/zh-CN/videos/`,
        'ja-JP': `https://www.drandrespereznieto.com/ja/videos/`,
        'ar': `https://www.drandrespereznieto.com/ar/videos/`,
        'ko-KR': `https://www.drandrespereznieto.com/ko/videos/`,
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
