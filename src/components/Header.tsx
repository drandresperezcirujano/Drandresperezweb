"use client";
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { Link, useRouter } from '../navigation';

const LanguageSwitcher = dynamic(() => import('./LanguageSwitcher'), { ssr: false });

const SIGNATURE_ANIMATION_INTERVAL_MS = 10_000;
// Matches one full playback of firma-animada.gif.
const SIGNATURE_ANIMATION_DURATION_MS = 2_280;

const Header = () => {
  const locale = useLocale();
  const t = useTranslations('header_nav');
  const t_home = useTranslations('home');
  const t_ui = useTranslations('ui');
  const mobileMenuToggleLabel = locale === 'pt-BR' ? 'Abrir menu' : locale === 'fr' ? 'Ouvrir le menu' : locale === 'de' ? 'Menü öffnen' : locale === 'it' ? 'Apri menu' : locale === 'zh-CN' ? '打开菜单' : locale === 'ja' ? 'メニューを開く' : locale === 'ar' ? 'فتح القائمة' : locale === 'ko' ? '메뉴 열기' : locale === 'en' ? 'Open menu' : 'Abrir menú';
  const mobileMenuCloseLabel = locale === 'pt-BR' ? 'Fechar menu' : locale === 'fr' ? 'Fermer le menu' : locale === 'de' ? 'Menü schließen' : locale === 'it' ? 'Chiudi menu' : locale === 'zh-CN' ? '关闭菜单' : locale === 'ja' ? 'メニューを閉じる' : locale === 'ar' ? 'إغلاق القائمة' : locale === 'ko' ? '메뉴 닫기' : locale === 'en' ? 'Close menu' : 'Cerrar menú';
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [signatureAnimation, setSignatureAnimation] = useState({ isPlaying: false, cycle: 0 });
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    let hideAnimationTimeout: ReturnType<typeof setTimeout> | null = null;

    const playSignatureAnimation = () => {
      setSignatureAnimation((current) => ({
        isPlaying: true,
        cycle: current.cycle + 1,
      }));

      if (hideAnimationTimeout) {
        clearTimeout(hideAnimationTimeout);
      }

      hideAnimationTimeout = setTimeout(() => {
        setSignatureAnimation((current) => ({ ...current, isPlaying: false }));
      }, SIGNATURE_ANIMATION_DURATION_MS);
    };

    playSignatureAnimation();
    const animationInterval = setInterval(
      playSignatureAnimation,
      SIGNATURE_ANIMATION_INTERVAL_MS,
    );

    return () => {
      clearInterval(animationInterval);
      if (hideAnimationTimeout) {
        clearTimeout(hideAnimationTimeout);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar menú móvil al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    };

    if (isMobileMenuOpen) {
      window.addEventListener('scroll', handleScroll);
      document.body.style.overflow = 'hidden'; // Prevenir scroll
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Cerrar menú móvil al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const menuItems = [
    {
      label: t('home'),
      href: '/',
      hasDropdown: false
    },
    {
      label: t('dr_perez'),
      href: '/conoce-doctor',
      hasDropdown: true,
      subItems: [
        { label: t('meet_the_doctor'), href: '/conoce-doctor' },
        { label: t('facilities_and_staff'), href: '/instalaciones' },
      ]
    },
    {
      label: t('procedures'),
      href: '/',
      hasDropdown: true,
      subItems: [
        {
          label: t('facials'),
          isCategory: true,
          items: [
            { label: t('eyebrow_lift'), href: '/procedimientos/elevacion-cola-cejas' },
            { label: t('blepharoplasty'), href: '/procedimientos/blefaroplastia' },
            { label: t('cheek_and_neck_hammock_lift'), href: '/procedimientos/lifting-en-hamaca-de-mejilla-y-cuello' },
            { label: t('facial_hammock_lift'), href: '/procedimientos/lifting-facial-hamaca' },
            { label: t('lipofilling_stem_cells'), href: '/procedimientos/lipofilling-celulas-madre' },
            { label: t('lip_lift'), href: '/procedimientos/lip-lift' },
            { label: t('rhinoplasty'), href: '/procedimientos/rinoplastia' },
            { label: t('mentoplasty'), href: '/procedimientos/mentoplastia' },
            { label: t('otoplasty'), href: '/procedimientos/otoplastia' },
            { label: t('bichectomy'), href: '/procedimientos/bichectomia' }
          ]
        },
        {
          label: t('body_procedures'),
          isCategory: true,
          items: [
            {
              label: t('breasts'),
              isSubcategory: true,
              items: [
                { label: t('breast_augmentation'), href: '/procedimientos/mamoplastia-aumento' },
                { label: t('breast_reduction'), href: '/procedimientos/mamoplastia-reduccion' },
                { label: t('breast_explantation'), href: '/procedimientos/explantacion-mamaria' },
                { label: t('mastopexy'), href: '/procedimientos/pexia' }
              ]
            },
            {
              label: t('body_subcategory'),
              isSubcategory: true,
              items: [
                { label: t('abdominoplasty_hd'), href: '/procedimientos/abdominoplastia' },
                { label: t('liposuction'), href: '/procedimientos/liposuccion' }
              ]
            }
          ]
        },
        {
          label: t('non_surgical'),
          isCategory: true,
          items: [
            { label: t('botox'), href: '/procedimientos/botox' },
            { label: t('hyaluronic_acid'), href: '/procedimientos/acido-hialuronico' }
          ]
        }
      ]
    },
    {
      label: t('gallery'),
      href: '/galeria',
      hasDropdown: true,
      subItems: [
        { label: t('before_after_photos'), href: '/galeria' },
        { label: t('testimonials'), href: '/testimonios' }
      ]
    },
    {
      label: t('foreign_patients'),
      href: '/paciente-extranjero',
      hasDropdown: true,
      subItems: [
        { label: t('foreigners'), href: '/paciente-extranjero' },
        {
          label: t('virtual_consultation'),
          href: `https://api.whatsapp.com/send/?phone=573164953755&text=${encodeURIComponent(t_home('whatsapp_virtual_consultation_message'))}&type=phone_number&app_absent=0`
        }
      ]
    },
    {
      label: t('blog'),
      href: '/blog',
      hasDropdown: false
    },
    {
      label: t('resources'),
      href: '/recursos/guias',
      hasDropdown: true,
      subItems: [
        { label: t('your_step_by_step'), href: '/paso-a-paso' },
        { label: t('guides'), href: '/recursos/guias' },
        { label: t('videoteca'), href: '/videos' }
      ]
    }
  ];

  // Funciones Desktop
  const handleMouseEnter = (itemLabel: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setOpenDropdown(itemLabel);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 300);
  };

  const handleDropdownEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  // Funciones Móvil
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setOpenMobileDropdown(null);
  };

  const toggleMobileDropdown = (itemLabel: string) => {
    setOpenMobileDropdown(openMobileDropdown === itemLabel ? null : itemLabel);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileDropdown(null);
    mobileMenuToggleRef.current?.focus();
  };

  const handleMobileItemClick = (item: any) => {
    if (item.hasDropdown) {
      toggleMobileDropdown(item.label);
    } else {
      closeMobileMenu();
      router.push(item.href);
    }
  };

  // Limpiar timeout al desmontar
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const logoBadgeClass = isScrolled
    ? 'top-0 h-12 w-12'
    : 'top-[-3rem] h-32 w-32 xl:top-[-4.5rem] xl:h-52 xl:w-52 [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:top-[-3.25rem] [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:h-40 [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:w-40';
  const logoSignatureClass = isScrolled
    ? 'top-0 h-12 w-12'
    : 'top-[-1.5rem] h-32 w-32 xl:top-[-2.25rem] xl:h-52 xl:w-52 [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:top-[-1.75rem] [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:h-40 [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:w-40';

  return (
    <>
      <header className="text-white sticky top-0 z-40" style={{ backgroundColor: '#1d3c5d' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-0">
          <div className="relative flex items-center justify-between">

            {/* Logo */}
            <div className="flex items-center">
              <div className="relative h-12 w-32 shrink-0 text-white xl:ml-36 xl:w-52 [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:ml-0 [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:w-40">
                <div
                  aria-hidden="true"
                  className={`absolute left-0 z-0 rounded-full border border-white/35 bg-[#10273b]/70 shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-[2px] transition-all duration-300 ${logoBadgeClass}`}
                />
                <Image
                  src={
                    signatureAnimation.isPlaying
                      ? `/images/firma-animada.gif?cycle=${signatureAnimation.cycle}`
                      : '/images/firma-animada-poster.png'
                  }
                  alt={t_ui('logo_alt')}
                  width={320}
                  height={320}
                  className={`absolute left-0 z-10 object-contain transition-all duration-300 ${logoSignatureClass}`}
                  unoptimized
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    const nextSibling = (e.target as HTMLImageElement).nextElementSibling as HTMLElement | null;
                    if (nextSibling) nextSibling.style.display = 'block';
                  }}
                  priority
                />

                <div className="hidden">
                  <h1 className="text-xl font-light tracking-wide text-white">
                    Dr. Andrés Pérez Nieto
                  </h1>
                </div>
              </div>
            </div>

            {/* Menú Desktop */}
            <nav className="hidden xl:flex [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:flex items-center space-x-0 xl:space-x-2">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="relative group"
                  onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={item.href}
                    className="flex h-9 items-center whitespace-nowrap rounded-md bg-white/5 px-1 text-white transition-all duration-300 font-medium text-xs tracking-wide hover:bg-white/10 hover:text-[#00f5ff] hover:shadow-[0_0_12px_rgba(0,245,255,0.65)] hover:[text-shadow:0_0_8px_#00f5ff]"
                  >
                    {item.label}
                  </Link>

                  {/* Dropdown Desktop */}
                  {item.hasDropdown && openDropdown === item.label && isMounted && (
                    <div
                      className="absolute top-full left-0 mt-2 bg-white shadow-2xl rounded-xl border border-gray-100 py-4 z-50 animate-fadeIn"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      {item.label === t('procedures') ? (
                        <div className="w-[900px] grid grid-cols-3 gap-6 px-6">
                          {item.subItems?.map((category, catIndex) => (
                            <div key={catIndex} className="space-y-3">
                              <div className="flex items-center space-x-2 pb-3 border-b border-gray-100">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#1d3c5d' }}></div>
                                <h3 className="font-bold text-sm uppercase tracking-wide" style={{ color: '#1d3c5d' }}>
                                  {category.label}
                                </h3>
                              </div>

                              <div className="space-y-1">
                                {'items' in category && Array.isArray(category.items) && category.items.map((subItem, subIndex) => (
                                  <div key={subIndex}>
                                    {'isSubcategory' in subItem && subItem.isSubcategory ? (
                                      <div className="mb-4">
                                        <div className="flex items-center space-x-2 mb-2 px-3 py-2 rounded-lg" style={{ backgroundColor: '#1d3c5d20' }}>
                                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#1d3c5d' }}></div>
                                          <span className="text-sm font-bold uppercase" style={{ color: '#1d3c5d' }}>{subItem.label}</span>
                                        </div>

                                        <div className="space-y-1 ml-3">
                                          {subItem.items?.map((subSubItem, subSubIndex) => (
                                            <Link
                                              key={subSubIndex}
                                              href={subSubItem.href}
                                              className="group flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 transition-all duration-200 transform hover:translate-x-1"
                                              onClick={() => setOpenDropdown(null)}
                                            >
                                              <div className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-current transition-colors" style={{ color: '#1d3c5d' }}></div>
                                              <span className="text-xs font-medium">{subSubItem.label}</span>
                                            </Link>
                                          ))}
                                        </div>
                                      </div>
                                    ) : (
                                      'href' in subItem ? (
                                        <Link
                                          href={subItem.href}
                                          className="group flex items-center space-x-3 px-3 py-3 rounded-lg text-gray-700 transition-all duration-200 transform hover:translate-x-1"
                                          onClick={() => setOpenDropdown(null)}
                                        >
                                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-current transition-colors" style={{ color: '#1d3c5d' }}></div>
                                          <span className="text-sm font-medium">{subItem.label}</span>
                                        </Link>
                                      ) : null
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="w-72 px-4">
                          <div className="space-y-1">
                            {item.subItems?.map((subItem, subIndex) => (
                              'href' in subItem ? (
                                <Link
                                  key={subIndex}
                                  href={'href' in subItem ? subItem.href : '#'}
                                  className="group flex items-center space-x-3 px-4 py-4 rounded-lg text-gray-700 transition-all duration-200 transform hover:translate-x-2 hover:shadow-md"
                                  onClick={() => setOpenDropdown(null)}
                                >
                                  <div className="flex-shrink-0">
                                    <div
                                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                                      style={{
                                        background: `linear-gradient(to bottom right, #1d3c5d30, #1d3c5d50)`
                                      }}
                                    >
                                      <svg className="w-4 h-4 group-hover:text-white transition-colors" style={{ color: '#1d3c5d' }} fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                      </svg>
                                    </div>
                                  </div>
                                  <div className="flex-1">
                                    <span className="text-sm font-semibold block">{subItem.label}</span>
                                    <span className="text-xs text-gray-500 group-hover:text-current">{t('explore_details')}</span>
                                  </div>
                                </Link>
                              ) : null
                            ))}
                          </div>

                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <div className="px-4 py-2 text-center">
                              <span className="text-xs text-gray-500">{t('need_help')} </span>
                              <Link
                                href="/contacto"
                                className="text-xs font-medium hover:underline"
                                style={{ color: '#1d3c5d' }}
                                onClick={() => setOpenDropdown(null)}
                              >
                                {t('contact_us')}
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden xl:flex [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:flex items-center ml-4">
              <LanguageSwitcher variant="desktop" />
            </div>

            <div className="flex items-center gap-1 xl:hidden [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:hidden">
              <LanguageSwitcher variant="header" />
              {/* Botón Hamburguesa */}
              <button
                ref={mobileMenuToggleRef}
                className="xl:hidden [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:hidden text-white focus:outline-none p-2 relative z-50 transition-all duration-300"
                onClick={toggleMobileMenu}
                type="button"
                aria-label={mobileMenuToggleLabel}
                aria-controls="mobile-menu"
                aria-expanded={isMobileMenuOpen}
              >
                <div className="w-6 h-6 relative">
                  <span className={`absolute left-0 top-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 top-3' : 'top-1'}`}></span>
                  <span className={`absolute left-0 top-3 w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                  <span className={`absolute left-0 top-0 w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 top-3' : 'top-5'}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay para móvil */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-[#10273b]/55 backdrop-blur-[2px] transition-opacity duration-500 ease-out motion-reduce:transition-none xl:hidden [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:hidden ${
          isMobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={closeMobileMenu}
      />

      {/* Menú Móvil */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        inert={!isMobileMenuOpen}
        className={`fixed inset-x-4 top-16 bottom-4 z-50 flex flex-col rounded-[2rem] border border-white/20 bg-[#1d3c5d]/80 shadow-[0_24px_70px_rgba(4,17,31,0.5)] backdrop-blur-xl origin-top-right transform-gpu transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none xl:hidden [@media(orientation:landscape)_and_(min-width:1024px)_and_(max-width:1279px)]:hidden ${
          isMobileMenuOpen
            ? 'translate-y-0 scale-100 opacity-100'
            : '-translate-y-3 scale-[0.97] opacity-0 pointer-events-none'
        }`}
        style={{
          top: 'max(4rem, calc(env(safe-area-inset-top) + 1rem))',
          bottom: 'max(1rem, calc(env(safe-area-inset-bottom) + 0.5rem))',
        }}
      >
        <div className="flex h-full min-h-0 flex-col">
          {/* Header del menú móvil */}
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4 sm:px-6">
            <h2 id="mobile-menu-title" className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
              {t_ui('menu_title')}
            </h2>
            <button
              onClick={closeMobileMenu}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
              aria-label={mobileMenuCloseLabel}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Contenido del menú móvil */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 flex flex-col">
            <nav className="space-y-1 py-4">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className={`px-2 py-1 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                    isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                  }`}
                  style={{ transitionDelay: isMobileMenuOpen ? `${index * 45}ms` : '0ms' }}
                >
                  <button
                    className="group relative flex w-full items-center justify-center rounded-full px-10 py-3 text-center text-lg font-light tracking-wide text-white/90 transition-all duration-300 hover:bg-white/10 hover:text-[#00e5ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                    onClick={() => handleMobileItemClick(item)}
                    aria-expanded={item.hasDropdown ? openMobileDropdown === item.label : undefined}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <svg
                        className={`absolute right-4 h-5 w-5 text-white/60 transition-transform duration-300 group-hover:text-[#00e5ff] ${
                          openMobileDropdown === item.label ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </button>

                  {/* Submenú móvil */}
                  {item.hasDropdown && openMobileDropdown === item.label && (
                    <div className="mx-2 mt-2 rounded-2xl border border-white/15 bg-[#10273b]/35 py-2 backdrop-blur-md">
                      {item.label === t('procedures') ? (
                        <div>
                          {item.subItems?.map((category, catIndex) => (
                            <div key={catIndex} className="mb-2 last:mb-0">
                              <div className="border-b border-white/10 bg-white/5 px-6 py-2">
                                <h3 className="text-xs font-semibold uppercase tracking-wide text-white/75">
                                  {category.label}
                                </h3>
                              </div>

                              <div className="pl-4">
                                {'items' in category && Array.isArray(category.items) && category.items.map((subItem, subIndex) => (
                                  <div key={subIndex}>
                                    {'isSubcategory' in subItem && subItem.isSubcategory ? (
                                      <div>
                                        <div className="bg-white/5 px-6 py-2">
                                          <span className="text-xs font-semibold text-white/70">{subItem.label}</span>
                                        </div>
                                        <div className="pl-4">
                                          {subItem.items?.map((subSubItem, subSubIndex) => (
                                            <Link
                                              key={subSubIndex}
                                              href={subSubItem.href}
                                              className="block px-6 py-3 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                                              onClick={closeMobileMenu}
                                            >
                                              {subSubItem.label}
                                            </Link>
                                          ))}
                                        </div>
                                      </div>
                                    ) : (
                                      'href' in subItem ? (
                                        <Link
                                          href={subItem.href}
                                          className="block px-6 py-3 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                                          onClick={closeMobileMenu}
                                        >
                                          {subItem.label}
                                        </Link>
                                      ) : null
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="py-2">
                          {item.subItems?.map((subItem, subIndex) => (
                            'href' in subItem ? (
                              <Link
                                key={subIndex}
                                href={subItem.href}
                                className="block border-l-2 border-transparent px-8 py-3 text-sm text-white/75 transition-colors hover:border-[#00e5ff] hover:bg-white/10 hover:text-white"
                                onClick={closeMobileMenu}
                              >
                                {subItem.label}
                              </Link>
                            ) : null
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Footer del menú móvil */}
            <div className="mt-auto border-t border-white/15 px-5 py-5">
              <Link
                href="/contacto"
                className="block w-full rounded-full border border-white/25 bg-white/10 px-4 py-3 text-center font-medium text-white transition-all duration-300 hover:bg-white/15 hover:text-[#00e5ff] hover:shadow-[0_0_20px_rgba(0,229,255,0.18)]"
                onClick={closeMobileMenu}
              >
                {t('contact_us')}
              </Link>

              <div className="mt-6 flex justify-center">
                <LanguageSwitcher variant="mobile" />
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs text-white/65">
                  {t('doctor_name')}
                </p>
                <p className="text-xs text-white/45">
                  {t('specialty_description')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .group:hover .hover\\:bg-gradient-to-r {
          background: linear-gradient(to right, #1d3c5d20, #1d3c5d30) !important;
          color: #1d3c5d !important;
        }

        .group:hover .group-hover\\:bg-current {
          background-color: #1d3c5d !important;
        }

        .group:hover .group-hover\\:text-current {
          color: #1d3c5d !important;
        }

        .group:hover .group-hover\\:text-white {
          color: white !important;
        }
      `}</style>
    </>
  );
};

export default Header;
