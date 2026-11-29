import { MetadataRoute } from 'next'
import { blogPosts } from '@/data/blog-posts'

export const dynamic = 'force-static';

const BASE_URL = 'https://www.drandrespereznieto.com'

export default function sitemap(): MetadataRoute.Sitemap {
    const routes = [
        '',
        '/conoce-doctor',
        '/dr-face',
        '/instalaciones',
        '/paso-a-paso',
        '/paciente-extranjero',
        '/testimonios',
        '/contacto',
        '/blog',
        '/videos',
        '/recursos/guias',
        // Procedures - Facial
        '/procedimientos/lifting-facial-hamaca',
        '/procedimientos/lifting-en-hamaca-de-mejilla-y-cuello',
        '/procedimientos/elevacion-cola-cejas',
        '/procedimientos/blefaroplastia',
        '/procedimientos/rinoplastia',
        '/procedimientos/otoplastia',
        '/procedimientos/mentoplastia',
        '/procedimientos/lipofilling-celulas-madre',
        '/procedimientos/lip-lift',
        '/procedimientos/bichectomia',
        '/procedimientos/acido-hialuronico',
        '/procedimientos/botox',
        // Procedures - Body
        '/procedimientos/mamoplastia-aumento',
        '/procedimientos/mamoplastia-reduccion',
        '/procedimientos/pexia',
        '/procedimientos/explantacion-mamaria',
        '/procedimientos/liposuccion',
        '/procedimientos/abdominoplastia',
        // Galleries
        '/galeria',
        '/galeria/procedimientos-faciales',
        '/galeria/procedimientos-corporales'
    ]

    const sitemapEntries: MetadataRoute.Sitemap = []

    routes.forEach((route) => {
        const isHome = route === ''
        const isProcedure = route.startsWith('/procedimientos/')
        const urlSuffix = isHome ? '/' : `${route}/`
        const localeConfig = [
            { locale: 'es', priority: isHome ? 1 : isProcedure ? 0.9 : 0.7, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'en', priority: isHome ? 0.9 : isProcedure ? 0.8 : 0.6, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'pt-BR', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'fr', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'de', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'it', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'zh-CN', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'ja', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'ar', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
            { locale: 'ko', priority: isHome ? 0.8 : isProcedure ? 0.7 : 0.5, priority2: isProcedure ? 'monthly' : 'weekly' },
        ]

        localeConfig.forEach(({ locale, priority, priority2 }) => {
            sitemapEntries.push({
                url: `${BASE_URL}/${locale}${urlSuffix}`,
                lastModified: new Date(),
                changeFrequency: priority2 as 'monthly' | 'weekly',
                priority,
                alternates: {
                    languages: {
                        es: `${BASE_URL}/es${urlSuffix}`,
                        en: `${BASE_URL}/en${urlSuffix}`,
                        'pt-BR': `${BASE_URL}/pt-BR${urlSuffix}`,
                        fr: `${BASE_URL}/fr${urlSuffix}`,
                        de: `${BASE_URL}/de${urlSuffix}`,
                        it: `${BASE_URL}/it${urlSuffix}`,
                        'zh-CN': `${BASE_URL}/zh-CN${urlSuffix}`,
                        ja: `${BASE_URL}/ja${urlSuffix}`,
                        ar: `${BASE_URL}/ar${urlSuffix}`,
                        ko: `${BASE_URL}/ko${urlSuffix}`,
                    }
                }
            })
        })
    })

    blogPosts.forEach((post) => {
        const fullUrl = `${BASE_URL}/${post.locale}/blog/${post.slug}/`
        const languageAlternates = Object.fromEntries(
            blogPosts
                .filter((translatedPost) => translatedPost.slug === post.slug)
                .map((translatedPost) => [
                    translatedPost.locale,
                    `${BASE_URL}/${translatedPost.locale}/blog/${translatedPost.slug}/`,
                ])
        )

        sitemapEntries.push({
            url: fullUrl,
            lastModified: new Date(post.date),
            changeFrequency: 'weekly',
            priority: 0.8,
            alternates: {
                languages: {
                    ...languageAlternates,
                }
            }
        })
    })

    return sitemapEntries
}
