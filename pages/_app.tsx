import { useEffect } from 'react';
import type { AppProps } from 'next/app';
// Inter font, self-hosted (no request to Google). Only the Latin + Cyrillic letters are bundled.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/cyrillic-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/cyrillic-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/cyrillic-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/cyrillic-700.css';
import '@/styles/globals.css';
import Layout from '@/components/Layout';
import CookieBanner from '@/components/CookieBanner';
import Analytics from '@/components/Analytics';
import { useCookieConsent } from '@/hooks/useCookieConsent';
import { initEmailJS } from '@/lib/email';

export default function App({ Component, pageProps }: AppProps) {
    const { consent, loaded, accept, decline } = useCookieConsent();

    useEffect(() => {
        initEmailJS();
    }, []);

    return (
        <>
            {consent === true && <Analytics />}

            <Layout>
                <Component {...pageProps} />
            </Layout>

            {loaded && consent === null && <CookieBanner onAccept={accept} onDecline={decline} />}
        </>
    );
}
