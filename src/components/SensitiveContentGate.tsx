"use client";

import { useEffect, useState, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/navigation';

const CONSENT_STORAGE_KEY = 'drandres-sensitive-gallery-confirmed';

export default function SensitiveContentGate({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const isSpanish = locale === 'es';
  const isPortuguese = locale === 'pt-BR';
  const isFrench = locale === 'fr';
  const isGerman = locale === 'de';
  const isItalian = locale === 'it';
  const isChinese = locale === 'zh-CN';
  const isJapanese = locale === 'ja';
  const isArabic = locale === 'ar';
  const isKorean = locale === 'ko';
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    setIsConfirmed(window.sessionStorage.getItem(CONSENT_STORAGE_KEY) === 'true');
  }, []);

  const confirmAge = () => {
    window.sessionStorage.setItem(CONSENT_STORAGE_KEY, 'true');
    setIsConfirmed(true);
  };

  if (isConfirmed) return children;

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 py-12 text-white">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="sensitive-content-title"
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-slate-900 p-6 shadow-2xl sm:p-10"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
          {isSpanish ? 'Aviso de contenido sensible' : isPortuguese ? 'Aviso de conteúdo sensível' : isFrench ? 'Contenu sensible' : isGerman ? 'Hinweis zu sensiblen Inhalten' : isItalian ? 'Avviso sui contenuti sensibili' : isChinese ? '敏感内容提示' : isJapanese ? 'センシティブコンテンツの注意事項' : isArabic ? 'تنبيه بشأن محتوى حساس' : isKorean ? '민감한 콘텐츠 안내' : 'Sensitive content notice'}
        </p>
        <h1 id="sensitive-content-title" className="text-2xl font-semibold sm:text-3xl">
          {isSpanish ? 'Confirma que eres mayor de edad' : isPortuguese ? 'Confirme que você é maior de idade' : isFrench ? 'Confirmez que vous êtes majeur' : isGerman ? 'Bestätigen Sie, dass Sie volljährig sind' : isItalian ? 'Conferma di essere maggiorenne' : isChinese ? '请确认您已满18岁' : isJapanese ? '18歳以上であることをご確認ください' : isArabic ? 'يُرجى تأكيد أنك بالغ' : isKorean ? '만 18세 이상인지 확인해 주세요' : 'Confirm that you are an adult'}
        </h1>
        <p className="mt-4 leading-relaxed text-white/75">
          {isSpanish
            ? 'Esta galería contiene fotografías médicas de procedimientos corporales que pueden mostrar desnudez parcial. Solo para personas mayores de 18 años.'
            : isPortuguese
              ? 'Esta galeria contém fotografias médicas de procedimentos corporais que podem mostrar nudez parcial. Conteúdo destinado apenas a maiores de 18 anos.'
              : isFrench
                ? 'Cette galerie contient des photographies médicales d’interventions corporelles pouvant montrer une nudité partielle. Accès réservé aux personnes de 18 ans ou plus.'
                : isGerman
                  ? 'Diese Galerie enthält medizinische Fotos von Körperbehandlungen, die teilweise Nacktheit zeigen können. Nur für Personen ab 18 Jahren.'
                  : isItalian
                    ? 'Questa galleria contiene fotografie mediche di interventi corporei che possono mostrare nudità parziale. Riservata alle persone di almeno 18 anni.'
                    : isChinese
                      ? '此图库包含可能展示部分裸露的身体手术医学照片。仅限18岁及以上人士查看。'
                      : isJapanese
                        ? 'このギャラリーには、部分的な裸体を含む可能性がある身体施術の医学写真が掲載されています。18歳以上の方のみご覧ください。'
                        : isArabic
                          ? 'يحتوي هذا المعرض على صور طبية لإجراءات جراحية في الجسم قد تُظهر عُريًا جزئيًا. للأشخاص الذين تبلغ أعمارهم 18 عامًا فأكثر فقط.'
                          : isKorean
                            ? '이 갤러리에는 부분적인 노출이 포함될 수 있는 신체 시술의 의료 사진이 있습니다. 만 18세 이상만 볼 수 있습니다.'
                            : 'This gallery contains medical photos of body procedures that may show partial nudity. For people aged 18 or older only.'}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={confirmAge}
            className="rounded-lg bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {isSpanish ? 'Tengo 18 años o más · Continuar' : isPortuguese ? 'Tenho 18 anos ou mais · Continuar' : isFrench ? 'J’ai 18 ans ou plus · Continuer' : isGerman ? 'Ich bin 18 oder älter · Weiter' : isItalian ? 'Ho 18 anni o più · Continua' : isChinese ? '我已满18岁 · 继续' : isJapanese ? '18歳以上です · 続行' : isArabic ? 'عمري 18 عامًا أو أكثر · متابعة' : isKorean ? '만 18세 이상입니다 · 계속' : 'I am 18 or older · Continue'}
          </button>
          <Link
            href="/galeria"
            className="rounded-lg border border-white/25 px-5 py-3 text-center font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isSpanish ? 'Volver a la galería' : isPortuguese ? 'Voltar à galeria' : isFrench ? 'Retour à la galerie' : isGerman ? 'Zurück zur Galerie' : isItalian ? 'Torna alla galleria' : isChinese ? '返回图库' : isJapanese ? 'ギャラリーへ戻る' : isArabic ? 'العودة إلى المعرض' : isKorean ? '갤러리로 돌아가기' : 'Return to the gallery'}
          </Link>
        </div>
      </section>
    </main>
  );
}
