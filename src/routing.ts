import { defineRouting } from 'next-intl/routing';


export const routing = defineRouting({
    // A list of all locales that are supported
    locales: ['es', 'en', 'pt-BR', 'fr', 'de', 'it', 'zh-CN', 'ja', 'ar', 'ko'],

    // Used when no locale matches
    defaultLocale: 'es',

    localePrefix: 'always'
});
