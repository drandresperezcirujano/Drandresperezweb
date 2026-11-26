"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';

const STORAGE_KEY = 'dr-andres-signature-intro-seen';
const INTRO_DURATION = 2600;

export default function SignatureIntro() {
  const locale = useLocale();
  const [isVisible, setIsVisible] = useState(false);
  const isSpanish = locale === 'es';

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === 'true') return;
      window.localStorage.setItem(STORAGE_KEY, 'true');
    } catch (error) {
      console.error('Could not persist the signature intro preference.', error);
    }

    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = window.setTimeout(() => setIsVisible(false), INTRO_DURATION);
    return () => window.clearTimeout(timeout);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="signature-intro" role="status" aria-label={isSpanish ? 'Bienvenido' : 'Welcome'}>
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
      <button className="signature-intro__skip" onClick={() => setIsVisible(false)}>
        {isSpanish ? 'Omitir' : 'Skip'}
      </button>
    </div>
  );
}
