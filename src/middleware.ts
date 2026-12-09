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
const italianSpeakingCountries = new Set([
  'IT', 'SM', 'VA', 'CH'
]);
const chineseCountries = new Set([
  'CN', 'SG'
]);
const japaneseCountries = new Set([
  'JP'
]);
const koreanCountries = new Set([
  'KR'
]);
const arabicCountries = new Set([
  'SA', 'AE', 'QA', 'KW', 'BH', 'OM', 'JO', 'LB', 'IQ', 'EG', 'LY', 'TN', 'YE', 'SY', 'PS', 'SD'
]);
const localeCookieName = 'NEXT_LOCALE';

function getCountry(request: NextRequest) {
  return (
    request.headers.get('x-vercel-ip-country') ??
    request.headers.get('cf-ipcountry') ??
    request.headers.get('cloudfront-viewer-country')
  )?.toUpperCase();
}

export default function middleware(request: NextRequest) {
  const isRootPath = request.nextUrl.pathname === '/';
  const hasSavedLocale = request.cookies.has(localeCookieName);
  const country = getCountry(request);

  if (isRootPath && !hasSavedLocale && country) {
    const locale = country === 'BR'
      ? 'pt-BR'
      : spanishSpeakingCountries.has(country)
        ? 'es'
        : frenchSpeakingCountries.has(country)
          ? 'fr'
          : germanSpeakingCountries.has(country)
            ? 'de'
            : italianSpeakingCountries.has(country)
              ? 'it'
              : chineseCountries.has(country)
                ? 'zh-CN'
                : japaneseCountries.has(country)
                  ? 'ja'
                  : koreanCountries.has(country)
                    ? 'ko'
                    : arabicCountries.has(country) ? 'ar' : 'en';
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
  matcher: ['/', '/(es|en|pt-BR|fr|de|it|zh-CN|ja|ar|ko)/:path*']
};