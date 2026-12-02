import type { ReactNode } from "react";
import Script from "next/script";
import { SiteLoader } from "@/components/site/SiteLoader";
import { getSiteContent } from "@/lib/content";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { settings } = await getSiteContent();

  return (
    <>
      <link rel="stylesheet" href="/assets/css/styles.css?v=75" />
      <link rel="stylesheet" href="/assets/css/atm.css?v=19" />
      <link rel="stylesheet" href="/assets/css/site-fixes.css?v=1" />
      <SiteLoader caption={settings.loaderCaption} />
      {children}
      <Script src="/assets/js/site.js?v=48" strategy="afterInteractive" />
      <Script src="/assets/js/vendor/gsap.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/vendor/ScrollTrigger.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/atm-depth.js?v=12" strategy="afterInteractive" />
    </>
  );
}
