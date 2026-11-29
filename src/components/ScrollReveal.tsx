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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          if (!(entry.target instanceof HTMLElement)) return;

          const element = entry.target;
          observer.unobserve(element);

          if (element.matches(':focus-within')) {
            element.dataset.scrollReveal = 'visible';
            return;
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

      if (element.dataset.scrollReveal === 'pending') {
        observer.observe(element);
        return;
      }

      if (window.getComputedStyle(element).opacity !== '1') return;

      const parent = element.parentElement;
      const siblingIndex = parent ? Array.from(parent.children).indexOf(element) : 0;
      const isGridItem = parent?.classList.contains('grid') ?? false;
      const isListItem = element.tagName === 'LI';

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
      const staggerStep = isGridItem ? 110 : isListItem ? 85 : 75;
      const delay = Math.min(parentDelay + (parentReveal ? 80 : 0) + siblingIndex * staggerStep, 420);
      element.style.setProperty('--scroll-reveal-delay', `${delay}ms`);

      element.dataset.scrollReveal = 'pending';
      observer.observe(element);
    };

    const registerTree = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;

      if (node.matches(REVEAL_SELECTOR)) registerTarget(node);
      node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(registerTarget);
    };

    registerTree(document.body);
    document.body.dataset.scrollRevealReady = 'true';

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
    };
  }, []);

  return null;
}
