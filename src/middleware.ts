import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './routing';

const handleI18nRouting = createMiddleware(routing);
const spanishSpeakingCountries = new Set([
  'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ',
  'GT', 'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE'
]);
const frenchSpeakingCountries = new Set([
  'BE', 'BJ', 'BF', 'BI', 'CD', 'CG', 'CH', 'CI', 'CM', 'DZ', 'FR',
  'GA', 'GN', 'HT', 'LU', 'MA', 'MC', 'ML', 'NE', 'RW', 'SC', 'SN', 'TD', 'TG'
]);
const germanSpeakingCountries = new Set([
  'DE', 'AT', 'LI'
]);
const localeCookieName = 'NEXT_LOCALE';

function getCountry(request: NextRequest) {
  return (
    request.headers.get('x-vercel-ip-country') ??
    request.headers.get('cf-ipcountry') ??
    request.headers.get('cloudfront-viewer-country')
  )?.toUpperCase();
}

function browserPrefersSupportedLocale(acceptLanguage: string | null) {
  return acceptLanguage?.split(',').some((language) => {
    const tag = language.trim().split(';')[0].toLowerCase();
    return tag === 'es' || tag.startsWith('es-') ||
      tag === 'en' || tag.startsWith('en-') ||
    tag === 'fr' || tag.startsWith('fr-') ||
    tag === 'de' || tag.startsWith('de-') ||
      tag === 'pt' || tag === 'pt-br' || tag.startsWith('pt-br-');
  }) ?? false;
}

export default function middleware(request: NextRequest) {
  const isRootPath = request.nextUrl.pathname === '/';
  const hasSavedLocale = request.cookies.has(localeCookieName);
  const hasSupportedLanguage = browserPrefersSupportedLocale(
    request.headers.get('accept-language')
  );
  const country = getCountry(request);

  if (isRootPath && !hasSavedLocale && !hasSupportedLanguage && country) {
    const locale = country === 'BR'
      ? 'pt-BR'
      : spanishSpeakingCountries.has(country)
        ? 'es'
        : frenchSpeakingCountries.has(country)
          ? 'fr'
          : germanSpeakingCountries.has(country) ? 'de' : 'en';
    const destination = request.nextUrl.clone();
    destination.pathname = `/${locale}/`;

    const response = NextResponse.redirect(destination);
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  }

  return handleI18nRouting(request);
}

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(es|en|pt-BR|fr|de)/:path*']
};