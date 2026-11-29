'use client';

import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  'main > :not(header):not(footer)',
  'section',
  'article',
  '.grid > *',
  'li',
  'h1, h2, h3, h4, h5, h6',
  'p',
  '[data-scroll-reveal]',
].join(', ');

const HEADING_SELECTOR = 'h1, h2, h3, h4, h5, h6';
const HERO_MEDIA_SELECTOR = 'img, [style*="background"]';
const HERO_BACKGROUND_SELECTOR = '[style*="background"]';
const GRID_EFFECTS = ['piece-left', 'piece-right', 'piece-up', 'piece-down'] as const;
const BLOCK_EFFECTS = ['rise', 'slide-left', 'slide-right', 'scale'] as const;

const IGNORED_SELECTOR = [
  'header',
  'footer',
  'nav',
  '[role="dialog"]',
  '[aria-modal="true"]',
  '[data-scroll-reveal-ignore]',
].join(', ');

export default function ScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') return;

    let blockEffectIndex = 0;
    let heroMediaContainer: HTMLElement | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          document.body.dataset.scrollRevealReady !== 'true' &&
          entries.some(
            (entry) =>
              entry.isIntersecting &&
              entry.boundingClientRect.width > 0 &&
              entry.boundingClientRect.height > 0,
          )
        ) {
          // Fail open until the observer confirms it can reveal visible content.
          document.body.dataset.scrollRevealReady = 'true';
        }

        entries.forEach((entry) => {
          if (!(entry.target instanceof HTMLElement)) return;

          const element = entry.target;
          if (!entry.isIntersecting) {
            if (element.dataset.scrollReveal === 'observing') {
              element.dataset.scrollReveal = 'pending';
            }
            return;
          }

          observer.unobserve(element);

          if (element.matches(':focus-within')) {
            element.dataset.scrollReveal = 'visible';
            return;
          }

          if (element.dataset.scrollReveal === 'observing') {
            element.dataset.scrollReveal = 'pending';
          }

          const perspectiveParent = element.parentElement;
          if (
            perspectiveParent &&
            window.getComputedStyle(perspectiveParent).perspective === 'none'
          ) {
            perspectiveParent.dataset.scrollRevealPerspective = 'true';
          }

          element.classList.add('scroll-reveal-entering');
          // Commit the starting transforms before switching to the visible state.
          void element.offsetWidth;

          const handleTransitionEnd = (event: TransitionEvent) => {
            if (event.target !== element || event.propertyName !== 'opacity') return;
            element.classList.remove('scroll-reveal-entering');
            element.removeEventListener('transitionend', handleTransitionEnd);

            if (
              perspectiveParent?.dataset.scrollRevealPerspective === 'true' &&
              !Array.from(perspectiveParent.children).some(
                (sibling) =>
                  sibling instanceof HTMLElement &&
                  sibling.classList.contains('scroll-reveal-entering'),
              )
            ) {
              delete perspectiveParent.dataset.scrollRevealPerspective;
            }
          };

          element.addEventListener('transitionend', handleTransitionEnd);
          element.dataset.scrollReveal = 'visible';
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -96px 0px' },
    );

    const registerTarget = (element: HTMLElement) => {
      if (element.closest(IGNORED_SELECTOR)) return;
      if (element.dataset.scrollReveal === 'visible') return;

      if (
        element.dataset.scrollReveal === 'pending' ||
        element.dataset.scrollReveal === 'observing'
      ) {
        observer.observe(element);
        return;
      }

      if (window.getComputedStyle(element).opacity !== '1') return;

      const parent = element.parentElement;
      const siblingIndex = parent ? Array.from(parent.children).indexOf(element) : 0;
      const isGridItem = parent?.classList.contains('grid') ?? false;
      const isListItem = element.tagName === 'LI';
      const isGalleryRoute = document.body.dataset.scrollRevealSpeed === 'fast';

      if (!element.dataset.scrollRevealEffect) {
        if (element.matches(HEADING_SELECTOR)) {
          element.dataset.scrollRevealEffect = 'text';
        } else if (element.tagName === 'P') {
          element.dataset.scrollRevealEffect = 'copy';
        } else if (isGridItem) {
          element.dataset.scrollRevealEffect =
            GRID_EFFECTS[siblingIndex % GRID_EFFECTS.length];
        } else if (isListItem) {
          element.dataset.scrollRevealEffect = siblingIndex % 2 === 0 ? 'slide-left' : 'slide-right';
        } else {
          element.dataset.scrollRevealEffect =
            BLOCK_EFFECTS[blockEffectIndex % BLOCK_EFFECTS.length];
          blockEffectIndex += 1;
        }
      }

      const parentReveal = parent?.closest('[data-scroll-reveal]');
      const parentDelay =
        parentReveal instanceof HTMLElement
          ? Number.parseInt(parentReveal.style.getPropertyValue('--scroll-reveal-delay') || '0', 10)
          : 0;
      const staggerStep = isGalleryRoute
        ? isGridItem
          ? 45
          : isListItem
            ? 30
            : 25
        : isGridItem
          ? 80
          : isListItem
            ? 65
            : 55;
      const delay = Math.min(
        parentDelay + (parentReveal ? (isGalleryRoute ? 25 : 60) : 0) + siblingIndex * staggerStep,
        isGalleryRoute ? 160 : 300,
      );
      element.style.setProperty('--scroll-reveal-delay', `${delay}ms`);

      element.dataset.scrollReveal = 'observing';
      observer.observe(element);
    };

    const findHeroContainer = (media: HTMLElement) => {
      const maxHeroTop = Math.min(window.innerHeight, 900);
      const mediaBounds = media.getBoundingClientRect();
      const mediaTop = mediaBounds.top + window.scrollY;
      if (
        (mediaBounds.width > 0 || mediaBounds.height > 0) &&
        mediaTop > maxHeroTop
      ) {
        return null;
      }

      const section = media.closest('section');
      let container = section ?? media.parentElement;

      while (container && container !== document.body && container.tagName !== 'MAIN') {
        const bounds = container.getBoundingClientRect();
        const documentTop = bounds.top + window.scrollY;
        if (
          bounds.width >= window.innerWidth * 0.6 &&
          bounds.height >= window.innerHeight * 0.32 &&
          documentTop <= maxHeroTop
        ) {
          return container;
        }

        if (section) return null;
        container = container.parentElement;
      }

      return null;
    };

    const isPhotoImage = (image: HTMLImageElement) => {
      const bounds = image.getBoundingClientRect();
      const className = image.className;
      return (
        className.includes('object-cover') ||
        (bounds.width >= Math.min(300, window.innerWidth * 0.35) &&
          bounds.height >= Math.min(200, window.innerHeight * 0.25))
      );
    };

    const isPhotoBackground = (element: HTMLElement) => {
      const backgroundImage = window.getComputedStyle(element).backgroundImage;
      return backgroundImage.includes('url(') && !backgroundImage.includes('data:');
    };

    const registerHeroMedia = (root: HTMLElement) => {
      if (heroMediaContainer?.isConnected) return;

      const mediaElements = [
        ...(root.matches(HERO_MEDIA_SELECTOR) ? [root] : []),
        ...root.querySelectorAll<HTMLElement>(HERO_MEDIA_SELECTOR),
      ];

      let heroMedia: HTMLElement | null = null;
      let container: HTMLElement | null = null;

      for (const media of mediaElements) {
        if (media.closest(IGNORED_SELECTOR)) continue;
        if (media instanceof HTMLImageElement && !isPhotoImage(media)) continue;
        if (!(media instanceof HTMLImageElement) && !isPhotoBackground(media)) continue;

        const heroContainer = findHeroContainer(media);
        if (!heroContainer) continue;

        heroMedia = media;
        container = heroContainer;
        break;
      }

      if (!heroMedia || !container) return;

      const heroTargets: HTMLElement[] =
        heroMedia instanceof HTMLImageElement
          ? Array.from(container.querySelectorAll<HTMLImageElement>('img')).filter(
              (image) => !image.closest(IGNORED_SELECTOR) && isPhotoImage(image),
            )
          : [
              ...(container.matches(HERO_BACKGROUND_SELECTOR) ? [container] : []),
              ...container.querySelectorAll<HTMLElement>(HERO_BACKGROUND_SELECTOR),
            ].filter(
              (element) =>
                !element.closest(IGNORED_SELECTOR) && isPhotoBackground(element),
            );

      if (!heroTargets.includes(heroMedia)) heroTargets.unshift(heroMedia);

      heroTargets.forEach((element) => {
        if (element.dataset.scrollReveal === 'visible') return;
        element.dataset.scrollRevealEffect = 'hero-puzzle';
        registerTarget(element);
      });

      heroMediaContainer = container;
    };

    const syncRouteSpeed = () => {
      if (window.location.pathname.includes('/galeria')) {
        document.body.dataset.scrollRevealSpeed = 'fast';
      } else {
        delete document.body.dataset.scrollRevealSpeed;
      }
    };

    const registerTree = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;

      syncRouteSpeed();
      registerHeroMedia(node);
      if (node.matches(REVEAL_SELECTOR)) registerTarget(node);
      node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(registerTarget);
    };

    registerTree(document.body);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach(registerTree);
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document
        .querySelectorAll<HTMLElement>('[data-scroll-reveal-perspective="true"]')
        .forEach((element) => delete element.dataset.scrollRevealPerspective);
      delete document.body.dataset.scrollRevealReady;
      delete document.body.dataset.scrollRevealSpeed;
    };
  }, []);

  return null;
}
