"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname } from '@/navigation';

type GalleryIntroImages = {
  before: string;
  after: string;
};

const galleryIntroImages: Record<string, GalleryIntroImages> = {
  '/galeria/procedimientos-faciales/blefaroplastia': {
    before: 'https://media.drandrespereznieto.com/images/blefaroplastia/galeria/Sonia-Santos-Frente-Antes.webp',
    after: 'https://media.drandrespereznieto.com/images/blefaroplastia/galeria/Sonia-Santos-Frente-Despues.webp',
  },
  '/galeria/procedimientos-faciales/rinoplastia': {
    before: '/images/rinoplastia/galeria/Paciente1FrenteAntes.webp',
    after: '/images/rinoplastia/galeria/Paciente1FrenteDespues.webp',
  },
  '/galeria/procedimientos-faciales/lifting-hamaca': {
    before: 'https://media.drandrespereznieto.com/images/lifting-hamaca/galeria/SandraIbanezFrenteAntes.webp',
    after: 'https://media.drandrespereznieto.com/images/lifting-hamaca/galeria/SandraIbanezFrenteDespues.webp',
  },
  '/galeria/procedimientos-faciales/lipofilling': {
    before: '/images/lipofilling/galeria/JanethFrenteAntes.webp',
    after: '/images/lipofilling/galeria/JanethFrenteDespues.webp',
  },
  '/galeria/procedimientos-faciales/lip-lift': {
    before: '/images/lip lift/galeria/ClaudiaFrenteAntes.webp',
    after: '/images/lip lift/galeria/ClaudiaFrenteDespues.webp',
  },
  '/galeria/procedimientos-faciales/elevacion-cejas': {
    before: '/images/cejas/galeria/AponteFrenteAntes.webp',
    after: '/images/cejas/galeria/AponteFrenteDespues.webp',
  },
  '/galeria/procedimientos-faciales/mentoplastia': {
    before: '/images/mentoplastia/galeria/Paciente1Antes.webp',
    after: '/images/mentoplastia/galeria/Paciente1Despues.webp',
  },
  '/galeria/procedimientos-faciales/otoplastia': {
    before: '/images/otoplastia/galeria/ANTES.webp',
    after: '/images/otoplastia/galeria/DESPUES.webp',
  },
  '/galeria/procedimientos-corporales/abdominoplatia': {
    before: '/images/todos/Abdominoplastia/Paciente3Antes.webp',
    after: '/images/todos/Abdominoplastia/Paciente3Despues.webp',
  },
  '/galeria/procedimientos-corporales/lipoescultura': {
    before: '/images/todos/Lipoescultura/Paciente1FrenteAntes.webp',
    after: '/images/todos/Lipoescultura/Paciente1FrenteDespues.webp',
  },
  '/galeria/procedimientos-corporales/mamoplastia-aumento': {
    before: '/images/todos/Mamoplastiaaumento/Paciente1Antes.webp',
    after: '/images/todos/Mamoplastiaaumento/Paciente1Despues.webp',
  },
  '/galeria/procedimientos-corporales/explantacion-mamaria': {
    before: 'https://media.drandrespereznieto.com/images/todos/mamaria/Paciente1fenteAntes.webp',
    after: 'https://media.drandrespereznieto.com/images/todos/mamaria/Paciente1frenteDespues.webp',
  },
  '/galeria/procedimientos-corporales/bbl-elevacion-senos': {
    before: '/images/todos/Pexia/Paciente3Antes.webp',
    after: '/images/todos/Pexia/Paciente3Despues.webp',
  },
};

const INTRO_DURATION = 1700;

export default function SignatureIntro() {
  const locale = useLocale();
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [unavailableGalleryPath, setUnavailableGalleryPath] = useState<string | null>(null);
  const isSpanish = locale === 'es';
  const normalizedPathname = pathname.replace(/\/+$/, '') || '/';
  const galleryImages = Object.entries(galleryIntroImages).find(([route]) =>
    normalizedPathname.endsWith(route)
  )?.[1];
  const showGalleryIntro = Boolean(galleryImages) && unavailableGalleryPath !== pathname;

  useEffect(() => {
    setUnavailableGalleryPath(null);
    setIsVisible(true);
    const timeout = window.setTimeout(() => setIsVisible(false), INTRO_DURATION);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  if (!isVisible) return null;

  return (
    <div
      className={`signature-intro${showGalleryIntro ? ' signature-intro--gallery' : ''}`}
      role="status"
      aria-label={isSpanish ? 'Bienvenido' : 'Welcome'}
    >
      {showGalleryIntro && galleryImages ? (
        <div className="signature-intro__gallery" aria-label={isSpanish ? 'Resultados antes y después' : 'Before and after results'}>
          <figure className="signature-intro__panel">
            <img
              src={galleryImages.before}
              alt={isSpanish ? 'Antes del procedimiento' : 'Before the procedure'}
              fetchPriority="high"
              onError={() => setUnavailableGalleryPath(pathname)}
            />
            <figcaption>{isSpanish ? 'Antes' : 'Before'}</figcaption>
          </figure>
          <figure className="signature-intro__panel">
            <img
              src={galleryImages.after}
              alt={isSpanish ? 'Después del procedimiento' : 'After the procedure'}
              fetchPriority="high"
              onError={() => setUnavailableGalleryPath(pathname)}
            />
            <figcaption>{isSpanish ? 'Después' : 'After'}</figcaption>
          </figure>
        </div>
      ) : (
        <>
          <picture className="signature-intro__cover-frame">
            <source media="(max-width: 767px)" srcSet="/images/slider1movil.webp" />
            <img className="signature-intro__cover" src="/images/foto1.webp" alt="" fetchPriority="high" />
          </picture>
          <div className="signature-intro__scrim" aria-hidden="true" />
        </>
      )}
      <img
        className="signature-intro__image"
        src="/images/firma-andres.png"
        alt="Dr. Andrés Pérez Nieto"
        fetchPriority="high"
      />
      <p className="signature-intro__message">
        {isSpanish ? 'Preparando tu experiencia' : 'Preparing your experience'}
      </p>
      <div className="signature-intro__progress" aria-hidden="true">
        <span />
      </div>
      <button
        className="signature-intro__skip"
        style={{ left: '50%', right: 'auto', transform: 'translateX(-50%)' }}
        onClick={() => setIsVisible(false)}
      >
        {isSpanish ? 'Omitir' : 'Skip'}
      </button>
    </div>
  );
}
