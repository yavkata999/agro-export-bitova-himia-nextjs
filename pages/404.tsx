import Link from 'next/link';
import Head from 'next/head';
import styles from '@/styles/Page.module.css';

export default function NotFound() {
    return (
        <>
            <Head>
                <title>Страницата не е намерена | Bitova-Himia.com</title>
                <meta name="robots" content="noindex" />
            </Head>
            <div className={`${styles.page} ${styles.centered}`}>
                <h1 className={styles.title}>Страницата не е намерена</h1>
                <p className={styles.lead}>Възможно е продуктът или страницата да са преместени.</p>
                <p className={styles.actions}>
                    <Link href="/products" className={styles.button}>Към каталога</Link>
                    <Link href="/" className={styles.linkButton}>Начална страница</Link>
                </p>
            </div>
        </>
    );
}
