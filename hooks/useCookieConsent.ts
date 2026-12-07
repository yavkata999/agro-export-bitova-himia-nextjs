import { useEffect, useState } from 'react';

const STORAGE_KEY = 'cookieConsent';

/** null = not decided yet, true = accepted, false = declined. Remembered in localStorage. */
export function useCookieConsent() {
    const [consent, setConsent] = useState<boolean | null>(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored === 'granted') setConsent(true);
            else if (stored === 'denied') setConsent(false);
        } catch {
            // Storage blocked (private mode etc.) - just ask again.
        }
        setLoaded(true);
    }, []);

    const save = (value: boolean) => {
        try {
            localStorage.setItem(STORAGE_KEY, value ? 'granted' : 'denied');
        } catch {
            // ignore
        }
        setConsent(value);
    };

    return {
        consent,
        /** True once we know whether to show the banner (avoids a flash on page load). */
        loaded,
        accept: () => save(true),
        decline: () => save(false),
    };
}
