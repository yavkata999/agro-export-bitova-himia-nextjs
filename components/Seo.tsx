import Head from 'next/head';
import { absoluteUrl, site } from '@/config/site';

interface SeoProps {
    title: string;
    description: string;
    /** Path of this page, e.g. "/products". Used for the canonical URL. */
    path: string;
    /** Share picture. Defaults to the site-wide one in config/site.ts. */
    image?: string;
    /** Structured data (schema.org) objects, rendered as JSON-LD. */
    jsonLd?: object | object[];
}

export default function Seo({ title, description, path, image, jsonLd }: SeoProps) {
    const url = absoluteUrl(path);
    const shareImage = image || absoluteUrl(site.shareImage);
    const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="bg_BG" />
            <meta property="og:site_name" content={site.name} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={shareImage} />
            <meta name="twitter:card" content="summary_large_image" />
            {schemas.map((schema, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}
        </Head>
    );
}
