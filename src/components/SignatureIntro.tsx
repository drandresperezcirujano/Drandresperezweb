"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname } from '@/navigation';

const INTRO_DURATION = 3400;

export default function SignatureIntro() {
  const locale = useLocale();
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const isSpanish = locale === 'es';

  useEffect(() => {
    setIsVisible(true);
    const timeout = window.setTimeout(() => setIsVisible(false), INTRO_DURATION);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  if (!isVisible) return null;

  return (
    <div className="signature-intro" role="status" aria-label={isSpanish ? 'Bienvenido' : 'Welcome'}>
      <picture className="signature-intro__cover-frame">
        <source media="(max-width: 767px)" srcSet="/images/slider1movil.webp" />
        <img className="signature-intro__cover" src="/images/foto1.webp" alt="" fetchPriority="high" />
      </picture>
      <div className="signature-intro__scrim" aria-hidden="true" />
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
