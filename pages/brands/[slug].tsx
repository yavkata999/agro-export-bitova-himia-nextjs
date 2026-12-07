import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Seo from '@/components/Seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductCard from '@/components/ProductCard';
import { Markdown } from '@/lib/markdown';
import { getCatalog, getCategories } from '@/lib/products';
import { breadcrumbSchema, type Crumb } from '@/lib/schema';
import type { Category, CategoryWithProducts } from '@/types';
import styles from '@/styles/Brand.module.css';

interface Props {
    brand: CategoryWithProducts;
    otherBrands: Pick<Category, 'name' | 'slug'>[];
}

export default function BrandPage({ brand, otherBrands }: Props) {
    const crumbs: Crumb[] = [
        { name: 'Начало', path: '/' },
        { name: 'Продукти', path: '/products' },
        { name: brand.name, path: `/brands/${brand.slug}` },
    ];

    return (
        <>
            <Seo
                title={brand.seoTitle || `${brand.name} на едро | Официален вносител на Grupa INCO`}
                description={brand.seoDescription || brand.description}
                path={`/brands/${brand.slug}`}
                image={brand.products[0]?.imageUrl}
                jsonLd={breadcrumbSchema(crumbs)}
            />

            <div className={styles.container}>
                <Breadcrumbs crumbs={crumbs} />

                <header className={styles.header}>
                    <h1 className={styles.title}>{brand.name} на едро</h1>
                    <p className={styles.lead}>{brand.description}</p>
                    {brand.intro && <Markdown text={brand.intro} className={styles.intro} />}
                </header>

                <section>
                    <h2 className={styles.sectionTitle}>
                        Продукти {brand.name} <span className={styles.count}>({brand.products.length})</span>
                    </h2>
                    <div className={styles.grid}>
                        {brand.products.map((p) => <ProductCard key={p.id} product={p} />)}
                    </div>
                </section>

                <section className={styles.cta}>
                    <h2>Търсите {brand.name} на едро?</h2>
                    <p>Като официален вносител на Grupa INCO за България предлагаме цени на едро директно от производителя.</p>
                    <div className={styles.ctaActions}>
                        <Link href="/distributors" className={styles.primaryBtn}>Заявете цени на едро</Link>
                        <Link href="/contact" className={styles.secondaryBtn}>Задайте въпрос</Link>
                    </div>
                </section>

                {otherBrands.length > 0 && (
                    <nav className={styles.otherBrands} aria-label="Други марки">
                        <h2>Други марки на Grupa INCO</h2>
                        <ul>
                            {otherBrands.map((b) => (
                                <li key={b.slug}><Link href={`/brands/${b.slug}`}>{b.name}</Link></li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: getCatalog().map((c) => ({ params: { slug: c.slug } })),
    fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
    const brand = getCatalog().find((c) => c.slug === params?.slug);
    if (!brand) return { notFound: true };
    const otherBrands = getCategories()
        .filter((c) => c.slug !== brand.slug)
        .map(({ name, slug }) => ({ name, slug }));
    return { props: { brand: JSON.parse(JSON.stringify(brand)), otherBrands } };
};
