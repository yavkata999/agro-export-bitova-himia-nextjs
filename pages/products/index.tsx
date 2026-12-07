import type { GetStaticProps } from 'next';
import Link from 'next/link';
import Seo from '@/components/Seo';
import ProductCard from '@/components/ProductCard';
import { getCatalog } from '@/lib/products';
import type { CategoryWithProducts } from '@/types';
import styles from '@/styles/Catalog.module.css';

export default function Products({ catalog }: { catalog: CategoryWithProducts[] }) {
    return (
        <>
            <Seo
                title="Каталог продукти Grupa INCO | Bitova-Himia"
                description="Пълен каталог с професионални препарати и битова химия от Grupa INCO. Цени на едро директно от официалния вносител за България."
                path="/products"
            />

            <div className={styles.container}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.title}>B2B Каталог на Grupa INCO</h1>
                    <p className={styles.subtitle}>
                        Като ексклузивен дистрибутор, ние предоставяме директен достъп до пълната гама почистващи препарати на водещия полски производител.
                    </p>
                </div>

                <nav className={styles.categoryNavWrapper} aria-label="Категории">
                    <div className={styles.categoryNav}>
                        {catalog.map((c) => (
                            <a key={c.name} href={`#${c.name}`} className={styles.navPill}>{c.name}</a>
                        ))}
                    </div>
                </nav>

                {catalog.map((c) => (
                    <section id={c.name} key={c.name} className={styles.categorySection}>
                        <div className={styles.sectionInfo}>
                            <div className={styles.categoryHeader}>
                                <h2 className={styles.categoryTitle}>{c.name}</h2>
                                <div className={styles.categoryDivider}></div>
                            </div>
                            {c.description && <p className={styles.categoryDesc}>{c.description}</p>}
                            <Link href={`/brands/${c.slug}`} className={styles.brandLink}>Всички продукти {c.name} →</Link>
                        </div>

                        <div className={styles.grid}>
                            {c.products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}

export const getStaticProps: GetStaticProps = async () => ({
    props: { catalog: getCatalog() },
});
