/**
 * schema.org structured data (JSON-LD) that helps Google understand the site.
 * Test any page at https://search.google.com/test/rich-results
 */
import { absoluteUrl, site } from '@/config/site';

const ORG_ID = `${site.url}/#organization`;

export const organizationSchema = () => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': ORG_ID,
            name: site.company.legalName,
            legalName: site.company.legalName,
            alternateName: site.name,
            url: site.url,
            description: 'Изключителен представител на Grupa INCO за България. Директен внос и търговия на едро с професионална битова химия.',
            email: site.company.email,
            telephone: site.company.phoneE164,
            taxID: site.company.eik,
            address: {
                '@type': 'PostalAddress',
                streetAddress: site.company.streetAddress,
                addressLocality: site.company.city,
                addressCountry: 'BG',
            },
            areaServed: 'BG',
            sameAs: [site.company.website],
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: site.company.phoneE164,
                email: site.company.email,
                contactType: 'sales',
                areaServed: 'BG',
                availableLanguage: 'Bulgarian',
            },
        },
        {
            '@type': 'WebSite',
            '@id': `${site.url}/#website`,
            name: site.logoText,
            alternateName: site.name,
            url: site.url,
            inLanguage: 'bg',
            publisher: { '@id': ORG_ID },
        },
    ],
});

export type Crumb = { name: string; path: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absoluteUrl(c.path),
    })),
});

/** Only used when the page shows a price: Google requires an offer, review or rating for Product markup. */
export const productSchema = (p: {
    name: string; slug: string; imageUrl: string; description?: string; brand: string; price: string;
}) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    image: p.imageUrl,
    description: p.description,
    brand: { '@type': 'Brand', name: p.brand },
    offers: {
        '@type': 'Offer',
        url: absoluteUrl(`/products/${p.slug}`),
        price: p.price,
        priceCurrency: 'EUR',
        seller: { '@type': 'Organization', name: site.company.legalName, url: site.url },
    },
});
