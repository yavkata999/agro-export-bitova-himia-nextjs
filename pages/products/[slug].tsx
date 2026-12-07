import Image from 'next/image';
import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductCard from '@/components/ProductCard';
import { CheckIcon, DocumentIcon, InfoIcon } from '@/components/Icons';
import { Markdown } from '@/lib/markdown';
import { getAllProducts, getCategoryByName, getProductBySlug, getRelatedProducts, parseEuroPrice } from '@/lib/products';
import { breadcrumbSchema, productSchema, type Crumb } from '@/lib/schema';
import type { Product, ProductSummary } from '@/types';
import styles from '@/styles/ProductDetail.module.css';

/** Fields the page actually shows. Everything else in products.json stays out of the page bundle. */
type ProductPageData = Pick<Product,
    'slug' | 'name' | 'category' | 'description' | 'imageUrl'
> & Partial<Pick<Product,
    'seoTitle' | 'seoDescription' | 'shortDescription' | 'brand' | 'keyBenefits' | 'features' |
    'usageInstructions' | 'safetyDataSheetUrl' | 'price' | 'priceNote' | 'priceNoteExtra'
>>;

interface Props {
    product: ProductPageData;
    categorySlug: string | null;
    related: ProductSummary[];
}

export default function ProductDetail({ product, categorySlug, related = [] }: Props) {
    const priceNotes = [product.priceNote, product.priceNoteExtra].filter(Boolean) as string[];
    const brandPath = categorySlug ? `/brands/${categorySlug}` : '/products';

    const crumbs: Crumb[] = [
        { name: 'Начало', path: '/' },
        { name: 'Продукти', path: '/products' },
        ...(categorySlug ? [{ name: product.category, path: brandPath }] : []),
        { name: product.name, path: `/products/${product.slug}` },
    ];

    const price = parseEuroPrice(product.price);
    const jsonLd: object[] = [breadcrumbSchema(crumbs)];
    if (price) {
        jsonLd.push(productSchema({
            name: product.name,
            slug: product.slug,
            imageUrl: product.imageUrl,
            description: product.seoDescription || product.shortDescription,
            brand: product.brand?.replace(/\s*\(.*\)\s*$/, '') || product.category,
            price,
        }));
    }

    return (
        <>
            <Seo
                title={product.seoTitle || `${product.name} | Продукти на Grupa INCO`}
                description={product.seoDescription || `Поръчайте ${product.name} директно от официалния вносител.`}
                path={`/products/${product.slug}`}
                image={product.imageUrl}
                jsonLd={jsonLd}
            />

            <div className={styles.crumbBar}>
                <Breadcrumbs crumbs={crumbs} />
            </div>

            <div className={styles.detailContainer}>
                <div className={styles.imageColumn}>
                    <div className={styles.imageStickyWrapper}>
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 600px"
                            className={styles.detailImage}
                            priority
                        />
                    </div>
                </div>

                <div className={styles.infoColumn}>
                    <div className={styles.tagsWrapper}>
                        <span className={styles.detailCategory}>{product.category}</span>
                        {product.brand && <span className={styles.brandTag}>{product.brand}</span>}
                    </div>

                    <h1 className={styles.detailTitle}>{product.name}</h1>

                    <div className={styles.trustBadges}>
                        <span>✓ Директен внос</span>
                        <span>✓ Гарантиран произход</span>
                        <span>✓ Цени на едро</span>
                    </div>

                    {product.price && (
                        <div className={styles.priceContainer}>
                            <div className={styles.priceMain}>
                                <span className={styles.priceValue}>{product.price}</span>
                            </div>
                            {priceNotes.map((note) => (
                                <div key={note} className={styles.priceNote}>
                                    <InfoIcon />
                                    {note}
                                </div>
                            ))}
                        </div>
                    )}

                    {product.shortDescription && (
                        <p className={styles.shortDescription}>{product.shortDescription}</p>
                    )}

                    {product.keyBenefits && product.keyBenefits.length > 0 && (
                        <div className={styles.benefitsGrid}>
                            {product.keyBenefits.map((benefit) => (
                                <div key={benefit} className={styles.benefitItem}>
                                    <CheckIcon className={styles.checkIcon} />
                                    <span>{benefit}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    <Markdown text={product.description} className={styles.description} />

                    {product.features && product.features.length > 0 && (
                        <div className={styles.featuresSection}>
                            <h2>Характеристики:</h2>
                            <ul className={styles.featuresList}>
                                {product.features.map((feature) => <li key={feature}>{feature}</li>)}
                            </ul>
                        </div>
                    )}

                    {product.usageInstructions && (
                        <div className={styles.usageBox}>
                            <h2 className={styles.usageTitle}>Начин на употреба</h2>
                            <p>{product.usageInstructions}</p>
                        </div>
                    )}

                    {product.safetyDataSheetUrl && (
                        <a href={product.safetyDataSheetUrl} target="_blank" rel="noopener noreferrer" className={styles.docBtn}>
                            <DocumentIcon className={styles.docIcon} />
                            Информационен лист за безопасност (ИЛБ)
                        </a>
                    )}

                    <div className={styles.actionArea}>
                        <Link href="/contact" className={styles.primaryBtn}>Запитване за оферта</Link>
                        <Link href="/distributors" className={styles.secondaryBtn}>Станете дистрибутор</Link>
                    </div>
                </div>
            </div>

            {related.length > 0 && (
                <section className={styles.related}>
                    <div className={styles.relatedHeader}>
                        <h2>Още продукти от {product.category}</h2>
                        <Link href={brandPath}>Всички продукти {product.category} →</Link>
                    </div>
                    <div className={styles.relatedGrid}>
                        {related.map((p) => <ProductCard key={p.id} product={p} />)}
                    </div>
                </section>
            )}
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: getAllProducts().map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const p = getProductBySlug(params?.slug as string);
    if (!p) return { notFound: true };

    // Next.js can't serialise `undefined`, so optional fields that are missing are dropped.
    const product: ProductPageData = JSON.parse(JSON.stringify({
        slug: p.slug,
        name: p.name,
        category: p.category,
        description: p.description,
        imageUrl: p.imageUrl,
        seoTitle: p.seoTitle,
        seoDescription: p.seoDescription,
        shortDescription: p.shortDescription,
        brand: p.brand,
        keyBenefits: p.keyBenefits,
        features: p.features,
        usageInstructions: p.usageInstructions,
        safetyDataSheetUrl: p.safetyDataSheetUrl,
        price: p.price,
        priceNote: p.priceNote,
        priceNoteExtra: p.priceNoteExtra,
    }));

    return {
        props: {
            product,
            categorySlug: getCategoryByName(p.category)?.slug ?? null,
            related: getRelatedProducts(p),
        },
    };
};
