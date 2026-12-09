import { useTranslations } from 'next-intl'

interface StructuredDataProps {
    locale: string
}

const SITE_URL = 'https://www.drandrespereznieto.com'
const PHYSICIAN_ID = `${SITE_URL}/#physician`
const CLINIC_ID = `${SITE_URL}/#clinic`
const WEBSITE_ID = `${SITE_URL}/#website`

const localeCodes: Record<string, string> = {
    es: 'es-CO',
    'pt-BR': 'pt-BR',
    fr: 'fr-FR',
    de: 'de-DE',
    it: 'it-IT',
    'zh-CN': 'zh-CN',
    ja: 'ja-JP',
    ar: 'ar',
    ko: 'ko-KR',
    en: 'en-US',
}

export default function StructuredData({ locale }: StructuredDataProps) {
    const t = useTranslations('structured_data')
    const procedures = useTranslations('surgical_procedures')
    const metadata = useTranslations('metadata')
    const localeCode = localeCodes[locale] ?? 'en-US'
    const socialProfiles = [
        t('facebook_url'),
        t('instagram_url'),
        t('youtube_url'),
    ]
    const address = {
        "@type": "PostalAddress",
        "streetAddress": t('street_address'),
        "addressLocality": t('address_locality'),
        "addressRegion": t('address_region'),
        "addressCountry": t('address_country'),
        "postalCode": t('postal_code')
    }
    const geo = {
        "@type": "GeoCoordinates",
        "latitude": Number(t('geo_latitude')),
        "longitude": Number(t('geo_longitude'))
    }

    const physicianSchema = {
        "@type": "Physician",
        "@id": PHYSICIAN_ID,
        "name": t('physician_name'),
        "image": t('physician_image'),
        "url": SITE_URL,
        "telephone": t('physician_telephone'),
        "description": metadata('description'),
        "address": address,
        "geo": geo,
        "medicalSpecialty": "https://schema.org/PlasticSurgery",
        "knowsAbout": [
            t('medical_specialty_plastic'),
            t('medical_specialty_cosmetic'),
            procedures('facelift_title'),
            procedures('blepharoplasty_title'),
            procedures('rhinoplasty_title'),
            procedures('lipofilling_title')
        ],
        "areaServed": [
            {
                "@type": "City",
                "name": t('address_locality')
            },
            {
                "@type": "Country",
                "name": "Colombia"
            }
        ],
        "memberOf": [
            {
                "@type": "Organization",
                "name": "Sociedad Colombiana de Cirugía Plástica Estética y Reconstructiva",
                "alternateName": "SCCP",
                "url": "https://www.cirugiaplastica.org.co/"
            },
            {
                "@type": "Organization",
                "name": "International Society of Aesthetic Plastic Surgery",
                "alternateName": "ISAPS",
                "url": "https://www.isaps.org/"
            }
        ],
        "sameAs": socialProfiles
    }

    const clinicSchema = {
        "@type": "MedicalClinic",
        "@id": CLINIC_ID,
        "name": t('organization_name'),
        "description": t('organization_description'),
        "url": SITE_URL,
        "telephone": t('physician_telephone'),
        "email": "info@drandrespereznieto.com",
        "image": t('physician_image'),
        "address": address,
        "geo": geo
    }

    const webSiteSchema = {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        "name": t('organization_name'),
        "url": SITE_URL,
        "inLanguage": [localeCode],
        "publisher": {
            "@id": CLINIC_ID
        },
        "about": {
            "@id": PHYSICIAN_ID
        }
    }

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [physicianSchema, clinicSchema, webSiteSchema]
    }

    return (
        <script
            id="physician-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
    )
}