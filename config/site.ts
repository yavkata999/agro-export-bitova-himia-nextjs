/**
 * Everything about the business that appears in more than one place lives here.
 * Change a phone number, email or address once and every page picks it up.
 */
export const site = {
    url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://bitova-himia.com').replace(/\/+$/, ''),
    name: 'Bitova-Himia.com',
    logoText: 'Битова Химия',

    company: {
        legalName: 'Агро Експорт-Импорт ООД',
        eik: '103164689',
        registeredAddress: 'гр. Варна, ул. Иван Аксаков № 26',
        // Same address split up for Google's structured data.
        streetAddress: 'ул. Иван Аксаков № 26',
        city: 'Варна',
        postalAddress: 'гр. Варна, ул. Орех №2',
        phone: '+359 895 64 61 64',
        phoneE164: '+359895646164',
        email: 'agro_export@abv.bg',
        website: 'https://agro-export.com',
        aboutUrl: 'https://agro-export.com/za-nas',
    },

    // Loaded only after the visitor accepts cookies.
    analytics: {
        gtmId: 'GTM-N9ZX6F6L',
        shinyStatUser: 'SS-51204917-cd327',
    },

    nav: [
        { href: '/', label: 'Начало' },
        { href: '/products', label: 'Продукти' },
        { href: '/distributors', label: 'Дистрибутори', highlight: true },
        { href: '/about', label: 'За нас' },
        { href: '/contact', label: 'Контакти' },
    ],

    /** Default picture when a page is shared on Facebook, Viber, LinkedIn etc. */
    shareImage: '/og-image.png',

    privacyPolicyPath: '/politika-za-zashtita-na-lichnite-danni',
} as const;

/** Turns "/products/x" into "https://bitova-himia.com/products/x". */
export function absoluteUrl(path = '/'): string {
    if (path === '/' || path === '') return site.url;
    return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}
