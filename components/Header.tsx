import { useState } from 'react';
import Link from 'next/link';
import { site } from '@/config/site';
import styles from '@/styles/Header.module.css';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <div className={styles.logo}>
                    <Link href="/" onClick={closeMenu}>{site.logoText}</Link>
                </div>

                <button
                    type="button"
                    className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ''}`}
                    onClick={() => setIsMenuOpen((open) => !open)}
                    aria-label="Меню"
                    aria-expanded={isMenuOpen}
                    aria-controls="main-nav"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav id="main-nav" className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
                    {site.nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeMenu}
                            className={'highlight' in item && item.highlight ? styles.highlight : undefined}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
