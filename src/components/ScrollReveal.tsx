'use client';

import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  'main > :not(header):not(footer)',
  'section',
  'article',
  '.grid > *',
  'li',
  '[data-scroll-reveal]',
].join(', ');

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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          element.dataset.scrollReveal = 'visible';

          if (element.matches(':focus-within')) return;

          element.classList.add('scroll-reveal-entering');
          const handleTransitionEnd = (event: TransitionEvent) => {
            if (event.target !== element || event.propertyName !== 'opacity') return;
            element.classList.remove('scroll-reveal-entering');
            element.removeEventListener('transitionend', handleTransitionEnd);
          };

          element.addEventListener('transitionend', handleTransitionEnd);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' },
    );

    const registerTarget = (element: HTMLElement) => {
      if (element.closest(IGNORED_SELECTOR)) return;
      if (element.dataset.scrollReveal === 'visible') return;

      if (element.dataset.scrollReveal === 'pending') {
        observer.observe(element);
        return;
      }

      if (window.getComputedStyle(element).opacity !== '1') return;

      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        element.dataset.scrollReveal = 'visible';
        return;
      }

      const parent = element.parentElement;
      if (parent?.classList.contains('grid')) {
        const itemIndex = Array.from(parent.children).indexOf(element);
        element.style.setProperty('--scroll-reveal-delay', `${Math.min(itemIndex, 4) * 70}ms`);
      }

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
      delete document.body.dataset.scrollRevealReady;
    };
  }, []);

  return null;
}
