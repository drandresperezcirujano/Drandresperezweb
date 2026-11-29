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

const PROCEDURE_NAMES: Record<LoadingSilhouetteProcedure, { es: string; en: string; 'pt-BR': string; fr: string; de: string }> = {
  abdominoplastia: { es: 'Abdominoplastia', en: 'Abdominoplasty', 'pt-BR': 'Abdominoplastia', fr: 'Abdominoplastie', de: 'Abdominoplastik' },
  'bbl-elevacion-senos': { es: 'Pexia - Elevación de senos', en: 'Breast lift', 'pt-BR': 'Mastopexia (elevação das mamas)', fr: 'Lifting mammaire', de: 'Bruststraffung' },
  blefaroplastia: { es: 'Blefaroplastia', en: 'Blepharoplasty', 'pt-BR': 'Blefaroplastia', fr: 'Blépharoplastie', de: 'Blepharoplastik' },
  'elevacion-cejas': { es: 'Elevación de cejas', en: 'Brow lift', 'pt-BR': 'Lifting de sobrancelhas', fr: 'Lifting des sourcils', de: 'Brauenlift' },
  'explantacion-mamaria': { es: 'Explantación mamaria', en: 'Breast implant removal', 'pt-BR': 'Explante de próteses mamárias', fr: 'Retrait des implants mammaires', de: 'Brustimplantatentfernung' },
  'lifting-hamaca': { es: 'Lifting hamaca', en: 'Hammock facelift', 'pt-BR': 'Lifting facial Hamaca', fr: 'Lifting Hamaca', de: 'Hamaca-Facelifting' },
  'lip-lift': { es: 'Lip lift', en: 'Lip lift', 'pt-BR': 'Lip lift', fr: 'Lip lift', de: 'Lippenlift' },
  lipofilling: { es: 'Lipofilling', en: 'Lipofilling', 'pt-BR': 'Lipofilling', fr: 'Lipofilling', de: 'Lipofilling' },
  lipoescultura: { es: 'Lipoescultura', en: 'Liposculpture', 'pt-BR': 'Lipoescultura', fr: 'Liposculpture', de: 'Liposkulptur' },
  mentoplastia: { es: 'Mentoplastia', en: 'Mentoplasty', 'pt-BR': 'Mentoplastia', fr: 'Génioplastie', de: 'Kinnplastik' },
  'mamoplastia-aumento': { es: 'Mamoplastia de aumento', en: 'Breast augmentation', 'pt-BR': 'Mamoplastia de aumento', fr: 'Augmentation mammaire', de: 'Brustvergrößerung' },
  'mamoplastia-reduccion': { es: 'Mamoplastia de reducción', en: 'Breast reduction', 'pt-BR': 'Mamoplastia redutora', fr: 'Réduction mammaire', de: 'Brustverkleinerung' },
  otoplastia: { es: 'Otoplastia', en: 'Otoplasty', 'pt-BR': 'Otoplastia', fr: 'Otoplastie', de: 'Otoplastik' },
  rinoplastia: { es: 'Rinoplastia', en: 'Rhinoplasty', 'pt-BR': 'Rinoplastia', fr: 'Rhinoplastie', de: 'Nasenkorrektur' },
};

function getIntroLocale(locale: string): 'es' | 'en' | 'pt-BR' | 'fr' | 'de' {
  if (locale === 'es' || locale === 'en' || locale === 'pt-BR' || locale === 'fr' || locale === 'de') return locale;
  throw new Error(`Unsupported locale in signature intro: ${locale}`);
}

export default function SignatureIntro() {
  const locale = useLocale();
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const language = getIntroLocale(locale);
  const routeSlug = pathname.split('/').filter(Boolean).pop() ?? '';
  const procedure = PROCEDURE_BY_ROUTE[routeSlug];
  const message = procedure
    ? PROCEDURE_NAMES[procedure][language]
    : language === 'es'
      ? 'Preparando tu experiencia'
      : language === 'pt-BR'
        ? 'Preparando sua experiência'
        : language === 'fr'
          ? 'Préparation de votre expérience'
          : language === 'de'
            ? 'Ihre Erfahrung wird vorbereitet'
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
        {language === 'es' ? 'Omitir' : language === 'pt-BR' ? 'Pular' : language === 'fr' ? 'Passer' : language === 'de' ? 'Überspringen' : 'Skip'}
      </button>
    </div>
  );
}
