"use client";

import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';

type Locale = 'es' | 'en' | 'pt-BR' | 'fr' | 'de' | 'it' | 'zh-CN' | 'ja' | 'ar' | 'ko';

type Language = {
    locale: Locale;
    name: string;
    href: string;
};

const languageLabels: Record<Locale, string> = {
    es: 'Idioma',
    en: 'Language',
    'pt-BR': 'Idioma',
    fr: 'Langue',
    de: 'Sprache',
    it: 'Lingua',
    'zh-CN': '语言',
    ja: '言語',
    ar: 'اللغة',
    ko: '언어',
};

const SpainFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="900" height="600" fill="#c60b1e" />
        <rect width="900" height="300" y="150" fill="#ffc400" />
    </svg>
);

const USAFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 7410 3900" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="7410" height="3900" fill="#b22234" />
        <path d="M0 300h7410m0 600H0m0 600h7410m0 600H0m0 600h7410m0 600H0" stroke="#fff" strokeWidth="300" />
        <rect width="2964" height="2100" fill="#3c3b6e" />
        <g fill="#fff">
            {Array.from({ length: 9 }, (_, row) =>
                Array.from({ length: row % 2 === 0 ? 6 : 5 }, (_, column) => {
                    const x = (row % 2 === 0 ? 247 : 494) + column * 494;
                    const y = 210 + row * 210;

                    return (
                        <path
                            key={`${row}-${column}`}
                            d="M0-100 22-31 95-31 36 12 59 81 0 38-59 81-36 12-95-31-22-31z"
                            transform={`translate(${x} ${y})`}
                        />
                    );
                })
            )}
        </g>
    </svg>
);

const BrazilFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="900" height="600" fill="#009b3a" />
        <path d="M450 65 840 300 450 535 60 300Z" fill="#ffdf00" />
        <circle cx="450" cy="300" r="132" fill="#002776" />
        <path d="M326 280c79-29 169-27 248 4v26c-79-31-169-33-248-4z" fill="#fff" />
    </svg>
);

const FranceFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="300" height="600" fill="#002395" />
        <rect x="300" width="300" height="600" fill="#fff" />
        <rect x="600" width="300" height="600" fill="#ed2939" />
    </svg>
);

const GermanyFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="900" height="200" fill="#000" />
        <rect y="200" width="900" height="200" fill="#dd0000" />
        <rect y="400" width="900" height="200" fill="#ffce00" />
    </svg>
);

const ItalyFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="300" height="600" fill="#009246" />
        <rect x="300" width="300" height="600" fill="#fff" />
        <rect x="600" width="300" height="600" fill="#ce2b37" />
    </svg>
);

const ChinaFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="900" height="600" fill="#de2910" />
        <g fill="#ffde00">
            <path d="m150 150 18 55h58l-47 34 18 55-47-34-47 34 18-55-47-34h58z" />
            <circle cx="265" cy="95" r="10" />
            <circle cx="300" cy="145" r="10" />
            <circle cx="300" cy="205" r="10" />
            <circle cx="260" cy="250" r="10" />
        </g>
    </svg>
);

const JapanFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="900" height="600" fill="#fff" />
        <circle cx="450" cy="300" r="180" fill="#bc002d" />
    </svg>
);

const ArabicFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="900" height="600" fill="#006c35" />
        <text x="450" y="415" fill="#fff" fontSize="380" fontWeight="700" textAnchor="middle" fontFamily="Arial, sans-serif">ع</text>
    </svg>
);

const KoreanFlag = ({ className = "w-6 h-6" }: { className?: string }) => (
    <span className={`${className} flex items-center justify-center bg-white text-lg leading-none`} aria-hidden="true">
        🇰🇷
    </span>
);

function isLocale(locale: string): locale is Locale {
    return locale === 'es' || locale === 'en' || locale === 'pt-BR' || locale === 'fr' || locale === 'de' || locale === 'it' || locale === 'zh-CN' || locale === 'ja' || locale === 'ar' || locale === 'ko';
}

function LanguageFlag({ locale }: { locale: Locale }) {
    if (locale === 'es') return <SpainFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'en') return <USAFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'fr') return <FranceFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'de') return <GermanyFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'it') return <ItalyFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'zh-CN') return <ChinaFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'ja') return <JapanFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'ar') return <ArabicFlag className="h-5 w-7 rounded-sm object-cover" />;
    if (locale === 'ko') return <KoreanFlag className="h-5 w-7 rounded-sm object-cover" />;
    return <BrazilFlag className="h-5 w-7 rounded-sm object-cover" />;
}

export default function LanguageSwitcher({ variant = 'desktop' }: { variant?: 'desktop' | 'mobile' | 'header' }) {
    const activeLocale = useLocale();
    const pathname = usePathname();

    if (!isLocale(activeLocale)) {
        throw new Error(`Unsupported locale in language selector: ${activeLocale}`);
    }

    const locale = activeLocale;
    const label = languageLabels[locale];

    function getLocalizedPath(targetLocale: Locale) {
        const segments = pathname?.split('/').filter(Boolean) ?? [];

        if (segments[0] === locale) {
            segments.shift();
        }

        const pathWithoutLocale = segments.join('/');
        return pathWithoutLocale ? `/${targetLocale}/${pathWithoutLocale}` : `/${targetLocale}`;
    }

    const languages: Language[] = [
        { locale: 'es', name: 'Español', href: getLocalizedPath('es') },
        { locale: 'en', name: 'English', href: getLocalizedPath('en') },
        { locale: 'pt-BR', name: 'Português (Brasil)', href: getLocalizedPath('pt-BR') },
        { locale: 'fr', name: 'Français', href: getLocalizedPath('fr') },
        { locale: 'de', name: 'Deutsch', href: getLocalizedPath('de') },
        { locale: 'it', name: 'Italiano', href: getLocalizedPath('it') },
        { locale: 'zh-CN', name: '中文（简体）', href: getLocalizedPath('zh-CN') },
        { locale: 'ja', name: '日本語', href: getLocalizedPath('ja') },
        { locale: 'ar', name: 'العربية', href: getLocalizedPath('ar') },
        { locale: 'ko', name: '한국어', href: getLocalizedPath('ko') },
    ];

    const isMobileSurface = variant === 'mobile';
    const usesDarkSurface = variant === 'desktop' || variant === 'header' || isMobileSurface;
    const textColor = usesDarkSurface ? 'text-white' : 'text-[#1d3c5d]';
    const hoverBackground = usesDarkSurface ? 'hover:bg-white/10' : 'hover:bg-[#1d3c5d]/10';
    const dropdownSurface = isMobileSurface
        ? 'border-white/20 bg-[#10273b]/95 text-white shadow-xl backdrop-blur-xl'
        : 'border-gray-200 bg-white text-gray-800 shadow-xl';
    const dropdownHeading = isMobileSurface ? 'text-white/60' : 'text-gray-500';
    const dropdownItemHover = isMobileSurface ? 'hover:bg-white/10' : 'hover:bg-gray-100';
    const selectedLanguage = isMobileSurface ? 'font-semibold text-white' : 'font-semibold text-[#1d3c5d]';
    const unselectedLanguage = isMobileSurface ? 'text-white/80' : 'text-gray-700';

    return (
        <details className="group relative">
            <summary
                className={`flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-2 text-sm font-medium transition-colors ${hoverBackground} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${textColor}`}
                aria-label={label}
            >
                <LanguageFlag locale={locale} />
                <span>{label}</span>
                <svg
                    className="h-4 w-4 transition-transform group-open:rotate-180"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.09 1.03l-4.25 4.3a.75.75 0 01-1.08 0l-4.25-4.3a.75.75 0 01.02-1.05z" clipRule="evenodd" />
                </svg>
            </summary>
            <div className={`absolute end-0 z-[100] mt-2 w-56 rounded-lg border p-2 ${dropdownSurface}`}>
                <p className={`px-3 py-2 text-xs font-semibold uppercase tracking-wide ${dropdownHeading}`}>
                    {label}
                </p>
                {languages.map((language) => (
                    <a
                        key={language.locale}
                        href={language.href}
                        aria-current={locale === language.locale ? 'page' : undefined}
                        className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${dropdownItemHover} ${
                            locale === language.locale ? selectedLanguage : unselectedLanguage
                        }`}
                    >
                        <LanguageFlag locale={language.locale} />
                        <span>{language.name}</span>
                    </a>
                ))}
            </div>
        </details>
    );
}
