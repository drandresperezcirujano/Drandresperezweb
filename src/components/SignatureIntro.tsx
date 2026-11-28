"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname } from '@/navigation';
import LoadingSilhouette, { type LoadingSilhouetteProcedure } from '@/components/LoadingSilhouette';

const INTRO_DURATION = 1700;

const PROCEDURE_BY_ROUTE: Record<string, LoadingSilhouetteProcedure> = {
  abdominoplastia: 'abdominoplastia',
  abdominoplatia: 'abdominoplastia',
  'bbl-elevacion-senos': 'bbl-elevacion-senos',
  blefaroplastia: 'blefaroplastia',
  'elevacion-cejas': 'elevacion-cejas',
  'elevacion-cola-cejas': 'elevacion-cejas',
  'explantacion-mamaria': 'explantacion-mamaria',
  'lifting-en-hamaca-de-mejilla-y-cuello': 'lifting-hamaca',
  'lifting-facial-hamaca': 'lifting-hamaca',
  'lifting-hamaca': 'lifting-hamaca',
  'lip-lift': 'lip-lift',
  lipofilling: 'lipofilling',
  'lipofilling-celulas-madre': 'lipofilling',
  lipoescultura: 'lipoescultura',
  liposuccion: 'lipoescultura',
  mentoplastia: 'mentoplastia',
  'mamoplastia-aumento': 'mamoplastia-aumento',
  'mamoplastia-reduccion': 'mamoplastia-reduccion',
  otoplastia: 'otoplastia',
  pexia: 'bbl-elevacion-senos',
  rinoplastia: 'rinoplastia',
};

const PROCEDURE_NAMES: Record<LoadingSilhouetteProcedure, { es: string; en: string }> = {
  abdominoplastia: { es: 'Abdominoplastia', en: 'Abdominoplasty' },
  'bbl-elevacion-senos': { es: 'Pexia - Elevación de senos', en: 'Breast lift' },
  blefaroplastia: { es: 'Blefaroplastia', en: 'Blepharoplasty' },
  'elevacion-cejas': { es: 'Elevación de cejas', en: 'Brow lift' },
  'explantacion-mamaria': { es: 'Explantación mamaria', en: 'Breast implant removal' },
  'lifting-hamaca': { es: 'Lifting hamaca', en: 'Hammock facelift' },
  'lip-lift': { es: 'Lip lift', en: 'Lip lift' },
  lipofilling: { es: 'Lipofilling', en: 'Lipofilling' },
  lipoescultura: { es: 'Lipoescultura', en: 'Liposculpture' },
  mentoplastia: { es: 'Mentoplastia', en: 'Mentoplasty' },
  'mamoplastia-aumento': { es: 'Mamoplastia de aumento', en: 'Breast augmentation' },
  'mamoplastia-reduccion': { es: 'Mamoplastia de reducción', en: 'Breast reduction' },
  otoplastia: { es: 'Otoplastia', en: 'Otoplasty' },
  rinoplastia: { es: 'Rinoplastia', en: 'Rhinoplasty' },
};

export default function SignatureIntro() {
  const locale = useLocale();
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const isSpanish = locale === 'es';
  const routeSlug = pathname.split('/').filter(Boolean).pop() ?? '';
  const procedure = PROCEDURE_BY_ROUTE[routeSlug];
  const message = procedure
    ? PROCEDURE_NAMES[procedure][isSpanish ? 'es' : 'en']
    : isSpanish
      ? 'Preparando tu experiencia'
      : 'Preparing your experience';

  useEffect(() => {
    setIsVisible(true);
    const timeout = window.setTimeout(() => setIsVisible(false), INTRO_DURATION);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  if (!isVisible) return null;

  return (
    <div
      className="signature-intro"
      role="status"
      aria-label={message}
    >
      <LoadingSilhouette className="signature-intro__illustration" procedure={procedure} />
      <p className="signature-intro__message">{message}</p>
      <div className="signature-intro__progress" aria-hidden="true">
        <span />
      </div>
      <button
        className="signature-intro__skip"
        onClick={() => setIsVisible(false)}
      >
        {isSpanish ? 'Omitir' : 'Skip'}
      </button>
    </div>
  );
}
