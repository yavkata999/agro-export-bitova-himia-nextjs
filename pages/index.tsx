import Link from 'next/link';
import type { GetStaticProps } from 'next';
import Seo from '@/components/Seo';
import ProductCard from '@/components/ProductCard';
import { getCategories, getFeaturedProducts } from '@/lib/products';
import { organizationSchema } from '@/lib/schema';
import { site } from '@/config/site';
import type { Category, ProductSummary } from '@/types';
import styles from '@/styles/Home.module.css';
import page from '@/styles/Page.module.css';


interface Props {
    featuredProducts: ProductSummary[];
    brands: Pick<Category, 'name' | 'slug' | 'description'>[];
}

export default function Home({ featuredProducts, brands }: Props) {
    return (
        <>
            <Seo
                title="Официален вносител на битова химия | Grupa INCO България"
                description="Ексклузивен дистрибутор на Grupa INCO за България. Висококачествена битова химия директно от производителя. Търсим дистрибутори и партньори."
                path="/"
                jsonLd={organizationSchema()}
            />

            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Европейско качество директно от производителя</h1>
                    <p className={styles.heroSubtitle}>
                        <strong>{site.company.legalName}</strong> е изключителен представител на полския гигант <strong>Grupa INCO</strong> за България.
                        Гарантиран произход, топ цени на едро и B2B партньорство.
                    </p>
                    <div className={styles.heroActions}>
                        <Link href="/distributors" className={styles.primaryBtn}>Станете регионален дистрибутор</Link>
                        <Link href="/products" className={styles.secondaryBtn}>Разгледайте каталога</Link>
                    </div>
                </div>
            </section>

            <section className={`${page.page} ${page.centered}`}>
                <h2>Вашият директен достъп до продуктите на Grupa INCO</h2>
                <p className={page.lead}>
                    Чрез платформата <strong>bitova-himia.com</strong>, ние предоставяме директен достъп до пълната гама
                    препарати на Grupa INCO (производители на утвърдени европейски марки).
                    Като единствен официален вносител за страната, ние гарантираме на нашите B2B партньори
                    най-добрите търговски условия, защита на пазара и постоянни наличности.
                </p>
            </section>

            <section className={styles.brands}>
                <h2>Марки, които внасяме</h2>
                <ul className={styles.brandGrid}>
                    {brands.map((b) => (
                        <li key={b.slug}>
                            <Link href={`/brands/${b.slug}`} className={styles.brandCard}>
                                <strong>{b.name}</strong>
                                <span>{b.description}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className={styles.featured}>
                <h2>Популярни продукти</h2>
                <div className={styles.grid}>
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className={styles.viewAll}>
                    <Link href="/products" className={styles.outlineBtn}>Пълен B2B каталог</Link>
                </div>
            </section>
        </>
    );
}

export const getStaticProps: GetStaticProps = async () => ({
    props: {
        featuredProducts: getFeaturedProducts(),
        brands: getCategories().map(({ name, slug, description }) => ({ name, slug, description })),
    },
});
