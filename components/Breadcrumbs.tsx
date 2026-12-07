import Link from 'next/link';
import type { Crumb } from '@/lib/schema';
import styles from '@/styles/Breadcrumbs.module.css';

/** Visible breadcrumb trail. Pair it with breadcrumbSchema() in <Seo jsonLd> so Google sees the same trail. */
export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
    return (
        <nav aria-label="Навигация" className={styles.breadcrumbs}>
            <ol>
                {crumbs.map((c, i) => (
                    <li key={c.path}>
                        {i < crumbs.length - 1
                            ? <Link href={c.path}>{c.name}</Link>
                            : <span aria-current="page">{c.name}</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
