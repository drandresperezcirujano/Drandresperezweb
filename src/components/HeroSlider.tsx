"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import InteractiveProcedureFace from '@/components/InteractiveProcedureFace';

export default function HeroSlider() {
  const t_home = useTranslations('home');
  const locale = useLocale();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showConsultaMenu, setShowConsultaMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const slides = [
    {
      id: 1,
      image: '/images/foto1.webp',
      imageMobile: '/images/slider1movil.webp',
      title: t_home('dr_perez_nieto'),
      subtitle: t_home('international_plastic_surgeon'),
      description: t_home('experience_makes_difference'),
      type: 'normal'
    },
    {
      id: 2,
      image: '/images/slider2.webp',
      imageMobile: '/images/slider2movil.webp',
      title: t_home('dr_face_title'),
      subtitle: t_home('dr_face_subtitle'),
      description: '',
      type: 'drface'
    },
    {
      id: 3,
      image: '/images/foto1.webp',
      imageMobile: '/images/slider1movil.webp',
      title: t_home('slide3_title'),
      subtitle: t_home('slide3_subtitle'),
      description: t_home('slide3_description'),
      ctaText: t_home('slide3_cta'),
      videoEmbedUrl: 'https://www.youtube.com/embed/PWxK395aj4k?autoplay=1&mute=1&playsinline=1',
      type: 'video'
    },
    {
      id: 4,
      image: '/images/slider2.webp',
      imageMobile: '/images/slider2movil.webp',
      title: t_home('slide4_title'),
      subtitle: t_home('slide4_subtitle'),
      description: t_home('slide4_description'),
      ctaText: t_home('slide4_cta'),
      videoEmbedUrl: 'https://www.instagram.com/reel/DaTuQ0RBs34/embed/',
      type: 'video'
    },
    {
      id: 5,
      image: '/images/foto1.webp',
      imageMobile: '/images/slider1movil.webp',
      title: t_home('slide5_title'),
      subtitle: t_home('slide5_subtitle'),
      description: t_home('slide5_description'),
      ctaText: t_home('slide5_cta'),
      videoEmbedUrl: 'https://www.instagram.com/reel/DZGY7iHJXHm/embed/',
      type: 'video'
    }
  ];

  useEffect(() => {
    const currentType = slides[currentSlide]?.type;
    const delay = currentType === 'video' ? 18000 : 5000;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, delay);

    return () => clearInterval(timer);
  }, [currentSlide]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowConsultaMenu(false);
      }
    };

    if (showConsultaMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showConsultaMenu]);

  const currentSlideData = slides[currentSlide];

  const renderDoctorActionButtons = () => (
    <div className="mx-auto grid w-full max-w-md grid-cols-2 justify-items-center gap-2 sm:gap-3 md:gap-4 xl:mx-0 xl:grid-cols-4">
      <button
        className="group flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-lg p-2 transition-all duration-300 hover:opacity-90 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        style={{ backgroundColor: '#babdb3' }}
        onClick={() => window.location.href = `/${locale}/conoce-doctor`}
      >
        <img
          src="/images/iconos/doctor.png"
          alt={t_home('doctor_icon_alt')}
          className="mb-1 h-5 w-5 object-contain sm:h-7 sm:w-7 lg:h-10 lg:w-10"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
            if (nextElement) nextElement.style.display = 'block';
          }}
        />
        <svg
          className="mb-1 hidden h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          style={{ color: '#1d3c5d' }}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
        <span className="break-words text-center font-sansation text-[9px] font-bold leading-tight text-gray-700 sm:text-[10px] lg:text-xs">
          {t_home('meet_dr_face_btn')}
        </span>
      </button>

      <div className="relative h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" ref={menuRef}>
        <button
          className="group flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-lg p-2 transition-all duration-300 hover:opacity-90"
          style={{ backgroundColor: '#babdb3' }}
          onClick={() => setShowConsultaMenu(!showConsultaMenu)}
        >
          <img
            src="/images/iconos/video-llamada.png"
            alt={t_home('virtual_consultation_icon_alt')}
            className="mb-1 h-5 w-5 object-contain sm:h-7 sm:w-7 lg:h-10 lg:w-10"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              e.currentTarget.style.display = 'none';
              const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
              if (nextElement) nextElement.style.display = 'block';
            }}
          />
          <svg
            className="mb-1 hidden h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
            style={{ color: '#1d3c5d' }}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
          </svg>
          <span className="break-words text-center font-sansation text-[9px] font-bold leading-tight text-gray-700 sm:text-[10px] lg:text-xs">
            {t_home('virtual_consultation_btn')}
          </span>
        </button>

        {showConsultaMenu && (
          <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-2xl border border-gray-200 p-2 min-w-[200px] z-50">
            <button
              onClick={() => {
                window.open(`https://wa.me/573164953755?text=${encodeURIComponent(t_home('whatsapp_virtual_consultation_message'))}`, '_blank')
                setShowConsultaMenu(false)
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-50 transition-colors text-left"
            >
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              <div>
                <div className="font-sansation font-bold text-gray-800 text-sm">{t_home('whatsapp_chat_title')}</div>
                <div className="font-sansation text-xs text-gray-500">{t_home('whatsapp_chat_description')}</div>
              </div>
            </button>

            <button
              onClick={() => {
                window.location.href = `/${locale}/paciente-extranjero`
                setShowConsultaMenu(false)
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 transition-colors text-left mt-1"
            >
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <div>
                <div className="font-sansation font-bold text-gray-800 text-sm">{t_home('website_page_title')}</div>
                <div className="font-sansation text-xs text-gray-500">{t_home('more_information_description')}</div>
              </div>
            </button>

            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-gray-200 rotate-45"></div>
          </div>
        )}
      </div>

      <button
        className="group flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-lg p-2 transition-all duration-300 hover:opacity-90 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        style={{ backgroundColor: '#babdb3' }}
        onClick={() => window.open(`https://wa.me/573164953755?text=${encodeURIComponent(t_home('whatsapp_schedule_appointment_message'))}`, '_blank')}
      >
        <img
          src="/images/iconos/calendario.png"
          alt={t_home('schedule_appointment_icon_alt')}
          className="mb-1 h-5 w-5 object-contain sm:h-7 sm:w-7 lg:h-10 lg:w-10"
          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
            e.currentTarget.style.display = 'none';
            const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
            if (nextElement) nextElement.style.display = 'block';
          }}
        />
        <svg
          className="mb-1 hidden h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          style={{ color: '#1d3c5d' }}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
        </svg>
        <span className="break-words text-center font-sansation text-[9px] font-bold leading-tight text-gray-700 sm:text-[10px] lg:text-xs">
          {t_home('schedule_appointment_btn_drface')}
        </span>
      </button>

      <button
        className="group flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-lg p-2 transition-all duration-300 hover:opacity-90 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        style={{ backgroundColor: '#babdb3' }}
        onClick={() => window.location.href = `/${locale}/galeria`}
      >
        <img
          src="/images/iconos/imagen.png"
          alt={t_home('gallery_icon_alt')}
          className="mb-1 h-5 w-5 object-contain sm:h-7 sm:w-7 lg:h-10 lg:w-10"
          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
            e.currentTarget.style.display = 'none';
            const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
            if (nextElement) nextElement.style.display = 'block';
          }}
        />
        <svg
          className="mb-1 hidden h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          style={{ color: '#1d3c5d' }}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
        </svg>
        <span className="break-words text-center font-sansation text-[9px] font-bold leading-tight text-gray-700 sm:text-[10px] lg:text-xs">
          {t_home('gallery_btn')}
        </span>
      </button>
    </div>
  );

  return (
    <div className="relative w-full">
      <section className="relative w-full min-h-[calc(100svh_-_3rem_-_42svh)] overflow-hidden lg:min-h-[calc(100vh-3rem)]">
        <div className="absolute inset-0">
          <img
            src={currentSlideData.imageMobile}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-[center_15%] lg:hidden"
          />
          <img
            src={currentSlideData.image}
            alt=""
            aria-hidden="true"
            className="hidden h-full w-full object-cover object-right lg:block"
          />
          <div className={`absolute inset-0 ${currentSlideData.type === 'video'
            ? 'bg-black/55 backdrop-blur-[2px]'
            : 'bg-gradient-to-b from-black/15 via-black/35 to-black/90 lg:bg-gradient-to-r lg:from-black/65 lg:via-black/30 lg:to-black/5'
            }`} />
        </div>

        <div className={`relative z-20 w-full`}>
          <div className={`relative z-10 flex min-h-[calc(100svh_-_3rem_-_42svh)] lg:min-h-[calc(100vh-3rem)] ${currentSlideData.type === 'normal' ? 'items-end lg:items-center' : 'items-center'} py-3 sm:py-4 lg:py-16`}>
        <div className="container mx-auto px-6">
          <div className={`${currentSlideData.type === 'video'
            ? 'max-w-xs sm:max-w-md md:max-w-5xl mx-auto'
            : currentSlideData.type === 'normal'
              ? 'max-w-xs mx-auto md:max-w-xl md:mx-0'
              : 'max-w-xs mx-auto md:max-w-2xl md:mx-0'
            } text-center md:text-left`}>

            {currentSlideData.type === 'normal' && (
              <>
                <h1 className="font-prototype text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-normal text-white leading-tight mb-2 sm:mb-3 md:mb-4">
                  {currentSlideData.title}
                </h1>

                <h2 className="font-sansation font-bold text-sm sm:text-base md:text-lg lg:text-3xl text-white mb-2 sm:mb-3 md:mb-4">
                  {currentSlideData.subtitle}
                </h2>

                <div className="w-40 sm:w-49 md:w-84 lg:w-97 h-0.5 bg-white mx-auto md:mx-0 mb-2 sm:mb-3 md:mb-4"></div>

                <p className="font-sansation font-normal text-xs sm:text-sm md:text-base lg:text-lg text-white mb-3 sm:mb-4 lg:mb-8">
                  {currentSlideData.description}
                </p>

                {renderDoctorActionButtons()}
              </>
            )}

            {currentSlideData.type === 'drface' && (
              <>
                <h1 className="font-prototype text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal text-white leading-tight mb-3 md:mb-4">
                  {t_home('dr_face_title')}
                </h1>

                <div className="w-48 sm:w-56 md:w-64 lg:w-50 h-0.5 bg-white mx-auto md:mx-0 mb-3 md:mb-4"></div>

                <h2 className="font-sansation font-bold text-base md:text-lg lg:text-xl text-white mb-4 sm:mb-8 md:mb-12">
                  {t_home('dr_face_subtitle')}
                </h2>

                <button
                  className="border-2 border-white text-white font-sansation font-bold px-10 py-3 md:px-10 md:py-4 text-sm md:text-base hover:bg-white hover:text-black transition-all duration-300 mx-auto md:mx-0 block rounded-lg cursor-pointer"
                  onClick={() => window.location.href = `/${locale}/dr-face`}
                >
                  {t_home('meet_dr_face_btn')}
                </button>
              </>
            )}

            {currentSlideData.type === 'video' && (
              <div className="grid grid-cols-[minmax(0,1fr)_96px] items-center gap-3 pt-2 sm:grid-cols-[minmax(0,1fr)_112px] sm:gap-4 md:grid-cols-12 md:gap-12 md:pt-0">
                {/* Left side: Copywriting & CTA */}
                <div className="min-w-0 text-left md:col-span-7 md:text-left flex flex-col justify-center">
                  <span className="font-sansation font-bold text-[9px] sm:text-[10px] md:text-xs uppercase tracking-widest text-[#babdb3] mb-2 md:mb-3 block">
                    {currentSlideData.subtitle}
                  </span>
                  <h1 className="font-prototype text-base sm:text-lg md:text-4xl lg:text-5xl font-normal text-white leading-tight mb-2 md:mb-4">
                    {currentSlideData.title}
                  </h1>
                  <div className="w-12 md:w-32 h-0.5 bg-[#babdb3] mb-2 md:mb-4"></div>
                  <p className="font-sansation font-normal text-[10px] sm:text-xs md:text-base lg:text-lg text-white/95 mb-2 md:mb-6 leading-snug md:leading-relaxed max-w-lg">
                    {currentSlideData.description}
                  </p>
                  <div className="flex flex-col gap-2 md:flex-row md:gap-3 md:justify-start">
                    <button
                      onClick={() => window.open(`https://wa.me/573164953755?text=${encodeURIComponent(t_home('whatsapp_schedule_appointment_message'))}`, '_blank')}
                      className="font-sansation font-bold bg-[#babdb3] hover:bg-white hover:text-black hover:scale-105 text-gray-800 px-2 py-2 md:px-8 md:py-3.5 rounded-lg transition-all duration-300 shadow-lg text-[9px] sm:text-[10px] md:text-base flex items-center justify-center gap-1 md:gap-2 cursor-pointer"
                    >
                      <svg className="h-4 w-4 shrink-0 md:h-5 md:w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
                      </svg>
                      {currentSlideData.ctaText}
                    </button>
                    
                    <button
                      onClick={() => window.location.href = `/${locale}/galeria`}
                      className="font-sansation font-bold border-2 border-white text-white hover:bg-white hover:text-black hover:scale-105 px-2 py-1.5 md:px-8 md:py-3 rounded-lg transition-all duration-300 text-[9px] sm:text-[10px] md:text-base cursor-pointer"
                    >
                      {t_home('gallery_btn')}
                    </button>
                  </div>
                </div>

                {/* Right side: Video embed */}
                <div className="flex items-center justify-center md:col-span-5">
                  <div className="relative aspect-[9/16] w-full rounded-[24px] border border-white/20 bg-black/40 p-1.5 shadow-2xl backdrop-blur-md overflow-hidden md:w-[260px] md:rounded-[36px] md:p-2">
                    {/* Inner Device Screen */}
                    <div className="w-full h-full rounded-[28px] overflow-hidden bg-black relative">
                      <iframe
                        src={currentSlideData.videoEmbedUrl}
                        className="w-full h-full border-none"
                        allow="autoplay; encrypted-media"
                        scrolling="no"
                        frameBorder="0"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentSlideData.type !== 'normal' && (
              <div className="mt-3 sm:mt-4 lg:hidden">
                {renderDoctorActionButtons()}
              </div>
            )}

          </div>
        </div>
        </div>

        <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-white' : 'bg-white/50'}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
      </section>

      <section className="relative isolate w-full overflow-hidden bg-gradient-to-r from-[#1d3c5d] via-[#2a5a8a] to-[#babdb3] px-4 py-10 sm:px-6 lg:px-12 lg:py-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border border-[#d3c0ae]/25 bg-[#d3c0ae]/10 blur-2xl" />
          <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/20 bg-[#babdb3]/15 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d3c5d]/10 via-transparent to-[#d3c0ae]/15" />
        </div>
        <div className="relative mx-auto aspect-[401/507] w-full max-w-[420px] overflow-hidden rounded-[2rem] border border-white/40 bg-[#d3c0ae] shadow-[0_24px_70px_rgba(4,17,31,0.42)] sm:max-w-[500px] lg:aspect-[16/10] lg:max-w-[800px] xl:max-w-[1000px] 2xl:max-w-[1200px]">
          <InteractiveProcedureFace />
        </div>
      </section>
    </div>
  );
}