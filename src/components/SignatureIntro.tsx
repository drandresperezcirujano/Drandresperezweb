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

const PROCEDURE_NAMES: Record<LoadingSilhouetteProcedure, { es: string; en: string; 'pt-BR': string; fr: string; de: string; it: string; 'zh-CN': string; ja: string; ko: string }> = {
  abdominoplastia: { es: 'Abdominoplastia', en: 'Abdominoplasty', 'pt-BR': 'Abdominoplastia', fr: 'Abdominoplastie', de: 'Abdominoplastik', it: 'Addominoplastica', 'zh-CN': '腹部整形', ja: '腹部形成', ko: '복부성형술' },
  'bbl-elevacion-senos': { es: 'Pexia - Elevación de senos', en: 'Breast lift', 'pt-BR': 'Mastopexia (elevação das mamas)', fr: 'Lifting mammaire', de: 'Bruststraffung', it: 'Sollevamento del seno', 'zh-CN': '乳房提升术', ja: '豊胸・乳房リフト', ko: '유방거상술' },
  blefaroplastia: { es: 'Blefaroplastia', en: 'Blepharoplasty', 'pt-BR': 'Blefaroplastia', fr: 'Blépharoplastie', de: 'Blepharoplastik', it: 'Blefaroplastica', 'zh-CN': '眼睑整形术', ja: '眼瞼形成術', ko: '눈꺼풀성형술' },
  'elevacion-cejas': { es: 'Elevación de cejas', en: 'Brow lift', 'pt-BR': 'Lifting de sobrancelhas', fr: 'Lifting des sourcils', de: 'Brauenlift', it: 'Sollevamento delle sopracciglia', 'zh-CN': '眉部提升术', ja: '眉毛リフト', ko: '눈썹거상술' },
  'explantacion-mamaria': { es: 'Explantación mamaria', en: 'Breast implant removal', 'pt-BR': 'Explante de próteses mamárias', fr: 'Retrait des implants mammaires', de: 'Brustimplantatentfernung', it: 'Rimozione degli impianti mammari', 'zh-CN': '乳房假体取出术', ja: '豊胸バッグ抜去術', ko: '유방 보형물 제거' },
  'lifting-hamaca': { es: 'Lifting hamaca', en: 'Hammock facelift', 'pt-BR': 'Lifting facial Hamaca', fr: 'Lifting Hamaca', de: 'Hamaca-Facelifting', it: 'Lifting Hamaca', 'zh-CN': '吊床式面部提升术', ja: 'ハンモックフェイスリフト', ko: '해먹 안면거상술' },
  'lip-lift': { es: 'Lip lift', en: 'Lip lift', 'pt-BR': 'Lip lift', fr: 'Lip lift', de: 'Lippenlift', it: 'Lip lift', 'zh-CN': '上唇提升术', ja: 'リップリフト', ko: '인중축소술' },
  lipofilling: { es: 'Lipofilling', en: 'Lipofilling', 'pt-BR': 'Lipofilling', fr: 'Lipofilling', de: 'Lipofilling', it: 'Lipofilling', 'zh-CN': '脂肪填充', ja: '脂肪注入', ko: '지방이식' },
  lipoescultura: { es: 'Lipoescultura', en: 'Liposculpture', 'pt-BR': 'Lipoescultura', fr: 'Liposculpture', de: 'Liposkulptur', it: 'Lipoaspirazione modellante', 'zh-CN': '脂肪塑形', ja: '脂肪吸引・形成', ko: '지방흡입 및 체형성형' },
  mentoplastia: { es: 'Mentoplastia', en: 'Mentoplasty', 'pt-BR': 'Mentoplastia', fr: 'Génioplastie', de: 'Kinnplastik', it: 'Mentoplastica', 'zh-CN': '下巴整形术', ja: 'あご形成術', ko: '턱성형술' },
  'mamoplastia-aumento': { es: 'Mamoplastia de aumento', en: 'Breast augmentation', 'pt-BR': 'Mamoplastia de aumento', fr: 'Augmentation mammaire', de: 'Brustvergrößerung', it: 'Aumento del seno', 'zh-CN': '隆胸手术', ja: '豊胸術', ko: '유방확대술' },
  'mamoplastia-reduccion': { es: 'Mamoplastia de reducción', en: 'Breast reduction', 'pt-BR': 'Mamoplastia redutora', fr: 'Réduction mammaire', de: 'Brustverkleinerung', it: 'Riduzione del seno', 'zh-CN': '乳房缩小术', ja: '乳房縮小術', ko: '유방축소술' },
  otoplastia: { es: 'Otoplastia', en: 'Otoplasty', 'pt-BR': 'Otoplastia', fr: 'Otoplastie', de: 'Otoplastik', it: 'Otoplastica', 'zh-CN': '耳部整形术', ja: '耳形成術', ko: '귀성형술' },
  rinoplastia: { es: 'Rinoplastia', en: 'Rhinoplasty', 'pt-BR': 'Rinoplastia', fr: 'Rhinoplastie', de: 'Nasenkorrektur', it: 'Rinoplastica', 'zh-CN': '鼻整形术', ja: '鼻形成術', ko: '코성형술' },
};

const ARABIC_PROCEDURE_NAMES: Record<LoadingSilhouetteProcedure, string> = {
  abdominoplastia: 'شد البطن',
  'bbl-elevacion-senos': 'شد الثدي',
  blefaroplastia: 'تجميل الجفون',
  'elevacion-cejas': 'رفع الحاجبين',
  'explantacion-mamaria': 'إزالة حشوات الثدي',
  'lifting-hamaca': 'شد الوجه بتقنية الأرجوحة',
  'lip-lift': 'رفع الشفة العليا',
  lipofilling: 'الحقن الدهني',
  lipoescultura: 'نحت الجسم بشفط الدهون',
  mentoplastia: 'تجميل الذقن',
  'mamoplastia-aumento': 'تكبير الثدي',
  'mamoplastia-reduccion': 'تصغير الثدي',
  otoplastia: 'تجميل الأذن',
  rinoplastia: 'تجميل الأنف',
};

function getIntroLocale(locale: string): 'es' | 'en' | 'pt-BR' | 'fr' | 'de' | 'it' | 'zh-CN' | 'ja' | 'ar' | 'ko' {
  if (locale === 'es' || locale === 'en' || locale === 'pt-BR' || locale === 'fr' || locale === 'de' || locale === 'it' || locale === 'zh-CN' || locale === 'ja' || locale === 'ar' || locale === 'ko') return locale;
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
    ? language === 'ar' ? ARABIC_PROCEDURE_NAMES[procedure] : PROCEDURE_NAMES[procedure][language]
    : language === 'ar'
      ? 'نحضّر تجربتك'
      : language === 'ko'
        ? '페이지를 준비하고 있습니다'
      : language === 'es'
      ? 'Preparando tu experiencia'
      : language === 'pt-BR'
        ? 'Preparando sua experiência'
        : language === 'fr'
          ? 'Préparation de votre expérience'
          : language === 'de'
            ? 'Ihre Erfahrung wird vorbereitet'
            : language === 'it'
              ? 'Preparazione della tua esperienza'
              : language === 'zh-CN'
                ? '正在准备您的体验'
                : language === 'ja'
                  ? '体験を準備しています'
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
        {language === 'es' ? 'Omitir' : language === 'pt-BR' ? 'Pular' : language === 'fr' ? 'Passer' : language === 'de' ? 'Überspringen' : language === 'it' ? 'Salta' : language === 'zh-CN' ? '跳过' : language === 'ja' ? 'スキップ' : language === 'ar' ? 'تخطي' : language === 'ko' ? '건너뛰기' : 'Skip'}
      </button>
    </div>
  );
}
