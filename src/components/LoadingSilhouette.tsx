import { useId } from 'react';

const PROCEDURE_LOADER_IMAGES = {
  abdominoplastia: '/images/procedure-loaders/abdominoplastia.jpeg',
  'bbl-elevacion-senos': '/images/procedure-loaders/bbl-elevacion-senos.jpeg',
  blefaroplastia: '/images/procedure-loaders/blefaroplastia.jpeg',
  'elevacion-cejas': '/images/procedure-loaders/elevacion-cejas.jpeg',
  'explantacion-mamaria': '/images/procedure-loaders/explantacion-mamaria.jpeg',
  'lifting-hamaca': '/images/procedure-loaders/lifting-hamaca.jpeg',
  'lip-lift': '/images/procedure-loaders/lip-lift.jpeg',
  lipofilling: '/images/procedure-loaders/lipofilling.jpeg',
  lipoescultura: '/images/procedure-loaders/lipoescultura.jpeg',
  mentoplastia: '/images/procedure-loaders/mentoplastia.jpeg',
  'mamoplastia-aumento': '/images/procedure-loaders/mamoplastia-aumento.jpeg',
  'mamoplastia-reduccion': '/images/procedure-loaders/mamoplastia-reduccion.jpeg',
  otoplastia: '/images/procedure-loaders/otoplastia.jpeg',
  rinoplastia: '/images/procedure-loaders/rinoplastia.jpeg',
} as const;

export type LoadingSilhouetteProcedure = keyof typeof PROCEDURE_LOADER_IMAGES;

type LoadingSilhouetteProps = {
  className?: string;
  procedure?: LoadingSilhouetteProcedure;
};

export default function LoadingSilhouette({ className, procedure }: LoadingSilhouetteProps) {
  const filterId = `face-outline-${useId().replace(/:/g, '')}`;
  const imageHref = procedure
    ? PROCEDURE_LOADER_IMAGES[procedure]
    : '/images/procedure-face-reference.jpeg';

  return (
    <svg
      className={className}
      viewBox="0 0 330 330"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix
            values="0 0 0 0 1
              0 0 0 0 1
              0 0 0 0 1
              1 1 1 0 -.8"
          />
        </filter>
      </defs>
      <image
        className="loading-silhouette__reference"
        href={imageHref}
        x="0"
        y="0"
        width="330"
        height="330"
        filter={`url(#${filterId})`}
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}
