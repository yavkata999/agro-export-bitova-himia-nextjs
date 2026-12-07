import Script from 'next/script';
import { site } from '@/config/site';

/** Google Tag Manager + ShinyStat. Render only after the visitor accepts cookies. */
export default function Analytics() {
    const { gtmId, shinyStatUser } = site.analytics;
    return (
        <>
            <Script id="gtm" strategy="afterInteractive">
                {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
            </Script>
            <Script
                id="shinystat"
                src={`https://codice.shinystat.com/cgi-bin/getcod.cgi?USER=${shinyStatUser}`}
                strategy="afterInteractive"
            />
        </>
    );
}
