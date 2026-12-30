import Script from "next/script";
import { GA_ID } from "@/lib/site";

/**
 * Google Analytics 4. Renders nothing until NEXT_PUBLIC_GA_ID is set.
 * Consent Mode starts as "denied", so Google sets no analytics or advertising cookies.
 */
export default function Analytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script id="ga-setup" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
    </>
  );
}
