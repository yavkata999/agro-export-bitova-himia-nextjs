import Link from 'next/link';
import { site } from '@/config/site';
import { getCategories } from '@/lib/products';
import styles from '@/styles/Footer.module.css';

export default function Footer() {
    const { company } = site;
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.companyInfo}>
                    <strong>{company.legalName}</strong>
                    <p>{company.registeredAddress}</p>
                    <p>Email: <a href={`mailto:${company.email}`}>{company.email}</a></p>
                </div>
                <nav className={styles.brands} aria-label="Марки">
                    <strong>Марки</strong>
                    <ul>
                        {getCategories().map((c) => (
                            <li key={c.slug}><Link href={`/brands/${c.slug}`}>{c.name}</Link></li>
                        ))}
                    </ul>
                </nav>
                <div className={styles.links}>
                    <Link href="/distributors">Станете Дистрибутор</Link>
                    <Link href="/contact">Контакти</Link>
                    <Link href={site.privacyPolicyPath}>Политика за поверителност</Link>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>&copy; {new Date().getFullYear()} {site.name}. Всички права запазени.</p>
                <p className={styles.credit}>
                    Проект на <a href={company.website} target="_blank" rel="noopener noreferrer">{company.legalName}</a> - Изключителен представител на Grupa INCO за България.
                </p>
            </div>
        </footer>
    );
}
