"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { PROCEDURE_FACE_POSITIONS } from '@/components/procedureFacePositions';

type ProcedureId = keyof typeof PROCEDURE_FACE_POSITIONS;

type ProcedureDetailHref =
  | '/procedimientos/blefaroplastia'
  | '/procedimientos/elevacion-cola-cejas'
  | '/procedimientos/otoplastia'
  | '/procedimientos/rinoplastia'
  | '/procedimientos/bichectomia'
  | '/procedimientos/lip-lift'
  | '/procedimientos/lifting-en-hamaca-de-mejilla-y-cuello'
  | '/procedimientos/lipofilling-celulas-madre'
  | '/procedimientos/mentoplastia';

type ProcedureGallery = {
  href:
    | '/galeria/procedimientos-faciales/blefaroplastia'
    | '/galeria/procedimientos-faciales/elevacion-cejas'
    | '/galeria/procedimientos-faciales/otoplastia'
    | '/galeria/procedimientos-faciales/rinoplastia'
    | '/galeria/procedimientos-faciales/lip-lift'
    | '/galeria/procedimientos-faciales/lifting-hamaca'
    | '/galeria/procedimientos-faciales/lipofilling'
    | '/galeria/procedimientos-faciales/mentoplastia';
  before: string;
  after: string;
};

const PROCEDURE_LINKS: Record<ProcedureId, {
  detail: ProcedureDetailHref;
  gallery: ProcedureGallery | null;
}> = {
  blepharoplasty: {
    detail: '/procedimientos/blefaroplastia',
    gallery: {
      href: '/galeria/procedimientos-faciales/blefaroplastia',
      before: 'https://media.drandrespereznieto.com/images/blefaroplastia/galeria/Sonia-Santos-Frente-Antes.webp',
      after: 'https://media.drandrespereznieto.com/images/blefaroplastia/galeria/Sonia-Santos-Frente-Despues.webp',
    },
  },
  'eyebrow-lift': {
    detail: '/procedimientos/elevacion-cola-cejas',
    gallery: {
      href: '/galeria/procedimientos-faciales/elevacion-cejas',
      before: '/images/cejas/galeria/Betty2a.webp',
      after: '/images/cejas/galeria/Betty2b.webp',
    },
  },
  otoplasty: {
    detail: '/procedimientos/otoplastia',
    gallery: {
      href: '/galeria/procedimientos-faciales/otoplastia',
      before: '/images/otoplastia/galeria/ANTES.webp',
      after: '/images/otoplastia/galeria/DESPUES.webp',
    },
  },
  rhinoplasty: {
    detail: '/procedimientos/rinoplastia',
    gallery: {
      href: '/galeria/procedimientos-faciales/rinoplastia',
      before: '/images/rinoplastia/galeria/Paciente1FrenteAntes.webp',
      after: '/images/rinoplastia/galeria/Paciente1FrenteDespues.webp',
    },
  },
  bichectomy: {
    detail: '/procedimientos/bichectomia',
    gallery: null,
  },
  'lip-lift': {
    detail: '/procedimientos/lip-lift',
    gallery: {
      href: '/galeria/procedimientos-faciales/lip-lift',
      before: '/images/lip lift/galeria/ClaudiaFrenteAntes.webp',
      after: '/images/lip lift/galeria/ClaudiaFrenteDespues.webp',
    },
  },
  facelift: {
    detail: '/procedimientos/lifting-en-hamaca-de-mejilla-y-cuello',
    gallery: {
      href: '/galeria/procedimientos-faciales/lifting-hamaca',
      before: 'https://media.drandrespereznieto.com/images/lifting-hamaca/galeria/SandraIbanezFrenteAntes.webp',
      after: 'https://media.drandrespereznieto.com/images/lifting-hamaca/galeria/SandraIbanezFrenteDespues.webp',
    },
  },
  lipofilling: {
    detail: '/procedimientos/lipofilling-celulas-madre',
    gallery: {
      href: '/galeria/procedimientos-faciales/lipofilling',
      before: '/images/lipofilling/galeria/JanethFrenteAntes.webp',
      after: '/images/lipofilling/galeria/JanethFrenteDespues.webp',
    },
  },
  mentoplasty: {
    detail: '/procedimientos/mentoplastia',
    gallery: {
      href: '/galeria/procedimientos-faciales/mentoplastia',
      before: '/images/mentoplastia/galeria/Paciente1Antes.webp',
      after: '/images/mentoplastia/galeria/Paciente1Despues.webp',
    },
  },
};

const ProcedureGalleryPreview = ({
  gallery,
  procedureTitle,
  beforeLabel,
  afterLabel,
}: {
  gallery: ProcedureGallery;
  procedureTitle: string;
  beforeLabel: string;
  afterLabel: string;
}) => (
  <Link
    href={gallery.href}
    aria-label={`${procedureTitle}: ${beforeLabel} / ${afterLabel}`}
    className="mx-auto mb-4 grid w-full max-w-[260px] grid-cols-2 gap-2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d3c5d]"
  >
    {[
      { src: gallery.before, label: beforeLabel },
      { src: gallery.after, label: afterLabel },
    ].map(({ src, label }) => (
      <figure key={label} className="relative m-0 aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
        <img
          src={src}
          alt={`${procedureTitle} — ${label}`}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-black/70 px-1 py-1 text-center text-[10px] font-semibold leading-tight text-white">
          {label}
        </figcaption>
      </figure>
    ))}
  </Link>
);

interface Procedure {
  id: ProcedureId;
  title: string;
  description: string;
  position: {
    top: string;
    left: string;
  };
  positionMobile: {
    top: string;
    left: string;
  };
}

export default function InteractiveProcedureFace() {
  const t = useTranslations('surgical_procedures');
  const galleryT = useTranslations('results_gallery');
  const [hoveredProcedure, setHoveredProcedure] = useState<ProcedureId | null>(null);
  const [selectedProcedure, setSelectedProcedure] = useState<ProcedureId | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => () => {
    if (hoverTimeoutRef.current !== null) clearTimeout(hoverTimeoutRef.current);
  }, []);

  const clearHoverTimeout = () => {
    if (hoverTimeoutRef.current !== null) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const showProcedure = (procedureId: ProcedureId) => {
    clearHoverTimeout();
    setHoveredProcedure(procedureId);
  };

  const scheduleProcedure = (procedureId: ProcedureId) => {
    clearHoverTimeout();
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredProcedure(procedureId);
      hoverTimeoutRef.current = null;
    }, 250);
  };

  const hideProcedure = () => {
    clearHoverTimeout();
    setHoveredProcedure(null);
  };

  const procedures: Procedure[] = [
    {
      id: 'blepharoplasty',
      title: t('blepharoplasty_title'),
      description: t('blepharoplasty_description'),
      position: PROCEDURE_FACE_POSITIONS.blepharoplasty.desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS.blepharoplasty.mobile,
    },
    {
      id: 'eyebrow-lift',
      title: t('eyebrow_lift_title'),
      description: t('eyebrow_lift_description'),
      position: PROCEDURE_FACE_POSITIONS['eyebrow-lift'].desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS['eyebrow-lift'].mobile,
    },
    {
      id: 'otoplasty',
      title: t('otoplasty_title'),
      description: t('otoplasty_description'),
      position: PROCEDURE_FACE_POSITIONS.otoplasty.desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS.otoplasty.mobile,
    },
    {
      id: 'rhinoplasty',
      title: t('rhinoplasty_title'),
      description: t('rhinoplasty_description'),
      position: PROCEDURE_FACE_POSITIONS.rhinoplasty.desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS.rhinoplasty.mobile,
    },
    {
      id: 'bichectomy',
      title: t('bichectomy_title'),
      description: t('bichectomy_description'),
      position: PROCEDURE_FACE_POSITIONS.bichectomy.desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS.bichectomy.mobile,
    },
    {
      id: 'lip-lift',
      title: t('lip_lift_title'),
      description: t('lip_lift_description'),
      position: PROCEDURE_FACE_POSITIONS['lip-lift'].desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS['lip-lift'].mobile,
    },
    {
      id: 'facelift',
      title: t('facelift_title'),
      description: t('facelift_description'),
      position: PROCEDURE_FACE_POSITIONS.facelift.desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS.facelift.mobile,
    },
    {
      id: 'lipofilling',
      title: t('lipofilling_title'),
      description: t('lipofilling_description'),
      position: PROCEDURE_FACE_POSITIONS.lipofilling.desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS.lipofilling.mobile,
    },
    {
      id: 'mentoplasty',
      title: t('mentoplasty_title'),
      description: t('mentoplasty_description'),
      position: PROCEDURE_FACE_POSITIONS.mentoplasty.desktop,
      positionMobile: PROCEDURE_FACE_POSITIONS.mentoplasty.mobile,
    },
  ];

  const activeProcedure = procedures.find((procedure) => procedure.id === selectedProcedure);
  const activeGallery = activeProcedure ? PROCEDURE_LINKS[activeProcedure.id].gallery : null;

  const renderPoint = (procedure: Procedure) => {
    const position = isMobile ? procedure.positionMobile : procedure.position;
    const procedureLinks = PROCEDURE_LINKS[procedure.id];
    const gallery = procedureLinks.gallery;

    if (isMobile) {
      return (
        <button
          key={procedure.id}
          type="button"
          aria-label={procedure.title}
          aria-expanded={selectedProcedure === procedure.id}
          className="absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          style={{
            top: position.top,
            left: position.left,
            zIndex: selectedProcedure === procedure.id ? 60 : 10,
          }}
          onClick={() => setSelectedProcedure(selectedProcedure === procedure.id ? null : procedure.id)}
        >
          <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white/90 bg-white/25 shadow-md">
            <span className="h-1 w-1 rounded-full bg-white" />
          </span>
        </button>
      );
    }

    const isNearLeftEdge = Number.parseInt(position.left, 10) < 26;
    const tooltipPosition = isNearLeftEdge
      ? 'left-0'
      : 'left-1/2 -translate-x-1/2';
    const tooltipTransformOrigin = isNearLeftEdge ? '0% 50%' : '50% 50%';

    return (
      <div
        key={procedure.id}
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
        style={{
          top: position.top,
          left: position.left,
          zIndex: hoveredProcedure === procedure.id ? 60 : 10,
        }}
        onMouseEnter={() => scheduleProcedure(procedure.id)}
        onMouseLeave={hideProcedure}
        onFocusCapture={() => showProcedure(procedure.id)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            hideProcedure();
          }
        }}
      >
        <button
          type="button"
          aria-label={procedure.title}
          aria-expanded={hoveredProcedure === procedure.id}
          aria-controls={hoveredProcedure === procedure.id ? `procedure-info-${procedure.id}` : undefined}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          onClick={() => showProcedure(procedure.id)}
        >
          <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white/80 bg-white/20 shadow-md transition-transform hover:scale-125 hover:bg-white">
            <span className="absolute inset-0 rounded-full bg-white opacity-10 motion-safe:animate-ping" />
            <span className="pointer-events-none absolute -inset-1 rounded-full border-2 border-white/80 opacity-20 motion-safe:animate-ping" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
          </span>
        </button>

        {hoveredProcedure === procedure.id && (
          <div
            id={`procedure-info-${procedure.id}`}
            role="region"
            aria-label={procedure.title}
            className={`absolute top-1/2 z-[70] w-72 -translate-y-1/2 ${tooltipPosition}`}
          >
            <div
              className="procedure-tooltip-genie relative max-h-[55vh] overflow-y-auto rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl"
              style={{ transformOrigin: tooltipTransformOrigin }}
            >
              <div className="text-center">
                <h3 className="mb-3 font-sansation text-lg font-bold text-gray-900">
                  {procedure.title}
                </h3>
                <p className="mb-4 max-h-24 overflow-y-auto font-sansation text-xs leading-relaxed text-gray-600">
                  {procedure.description}
                </p>
                {gallery && (
                  <ProcedureGalleryPreview
                    gallery={gallery}
                    procedureTitle={procedure.title}
                    beforeLabel={galleryT('before_label')}
                    afterLabel={galleryT('after_label')}
                  />
                )}
                <Link
                  href={procedureLinks.detail}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gray-700 to-gray-800 px-6 py-2 font-sansation text-sm font-bold text-white shadow-lg transition-all duration-300 hover:from-gray-800 hover:to-gray-900 hover:shadow-xl"
                >
                  {t('more_information_btn')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative h-full w-full">
      <img
        src="/images/mujer-facial.webp"
        alt={t('image_alt')}
        className="h-full w-full object-cover object-center lg:hidden"
      />
      <img
        src="/images/chica-puntos.webp"
        alt={t('image_alt')}
        className="hidden h-full w-full object-cover object-[50%_35%] lg:block"
      />

      <div className="absolute inset-0 z-10" role="group" aria-label={`${t('title_part1')} ${t('title_part2')}`}>
        {procedures.map(renderPoint)}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pb-5 pt-14 text-white sm:px-6 lg:inset-x-auto lg:right-6 lg:bottom-6 lg:top-auto lg:max-w-[240px] lg:rounded-2xl lg:border lg:border-white/15 lg:bg-gradient-to-br lg:from-[#1d3c5d]/95 lg:via-[#2a5a8a]/85 lg:to-[#1d3c5d]/75 lg:px-5 lg:pb-4 lg:pt-4 lg:text-left lg:shadow-xl lg:backdrop-blur-sm">
        <h2 className="font-prototype text-lg leading-tight sm:text-xl lg:text-xl">
          {t('title_part1')} {t('title_part2')}
        </h2>
        <p className="mt-1 max-w-[95%] font-sansation text-[10px] leading-tight text-white/85 sm:text-xs lg:hidden">
          {t('mobile_hint')}
        </p>
        <p className="mt-1 hidden max-w-[95%] font-sansation text-xs leading-tight text-white/85 lg:block">
          {t('desktop_hint')}
        </p>
      </div>

      {isMobile && selectedProcedure && activeProcedure && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedProcedure(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`mobile-procedure-${activeProcedure.id}`}
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl"
          >
            <div className="sticky top-0 rounded-t-3xl border-b border-gray-100 bg-white p-4 sm:rounded-t-2xl">
              <div className="flex items-center justify-between gap-4">
                <h3
                  id={`mobile-procedure-${activeProcedure.id}`}
                  className="font-sansation text-lg font-bold text-gray-900 sm:text-xl"
                >
                  {activeProcedure.title}
                </h3>
                <button
                  type="button"
                  aria-label={t('close_btn')}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-600 transition-colors hover:bg-gray-200"
                  onClick={() => setSelectedProcedure(null)}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              <p className="mb-6 text-center font-sansation text-base leading-relaxed text-gray-600">
                {activeProcedure.description}
              </p>
              {activeGallery && (
                <ProcedureGalleryPreview
                  gallery={activeGallery}
                  procedureTitle={activeProcedure.title}
                  beforeLabel={galleryT('before_label')}
                  afterLabel={galleryT('after_label')}
                />
              )}
              <Link
                href={PROCEDURE_LINKS[activeProcedure.id].detail}
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-gray-700 to-gray-800 px-6 py-4 font-sansation font-bold text-white shadow-lg transition-all duration-300 hover:from-gray-800 hover:to-gray-900"
              >
                {t('more_information_btn')}
              </Link>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes procedure-tooltip-genie {
          0% {
            opacity: 0;
            transform: scale(0.04, 0.04);
            filter: blur(3px);
          }
          38% {
            opacity: 0.85;
            transform: scale(0.2, 0.12);
            filter: blur(1.5px);
          }
          68% {
            opacity: 1;
            transform: scale(1.04, 0.9);
            filter: blur(0);
          }
          84% {
            transform: scale(0.98, 1.03);
          }
          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
          }
        }

        :global(.procedure-tooltip-genie) {
          animation: procedure-tooltip-genie 620ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          :global(.procedure-tooltip-genie) {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
