import "@/styles/globals.css";
import "@/lib/console-override";
import type { AppProps } from "next/app";
import Head from 'next/head';
import { Manrope } from 'next/font/google';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800',],
});

import { Neonderthaw, Grey_Qo } from 'next/font/google';
const neonderthaw = Neonderthaw({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-neonderthaw',
});

const greyQo = Grey_Qo({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-grey-qo',
});

import CookieConsent from "@/components/CookieConsent";
import { trackPageview } from "@/lib/track";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  // Count page views with our own analytics (no third party).
  useEffect(() => {
    trackPageview(window.location.pathname);
    const onRoute = (url: string) => trackPageview(url);
    router.events.on("routeChangeComplete", onRoute);
    return () => router.events.off("routeChangeComplete", onRoute);
  }, [router.events]);

  // Global URL Sanitizer: Removes ugly tracking parameters
  useEffect(() => {
    if (!router.isReady) return;

    const cleanUrl = () => {
      const currentUrl = new URL(window.location.href);
      const params = new URLSearchParams(currentUrl.search);
      const paramsToRemove = [
        'fbclid', 'gclid', 'gclsrc', 'dclid',
        'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
        'msclkid', 'ref', 'token', 'code' // 'token' and 'code' are often used for auth and should be hidden after use
      ];

      let changed = false;
      paramsToRemove.forEach(param => {
        if (params.has(param)) {
          // Verify Email and Reset Password pages handle 'token' internally, 
          // so we can safe-guard or just let them handle it. 
          // However, for a global cleaner, we might want to be careful with 'token' if it's needed for initial render.
          // The page-specific logic I added earlier runs on mount. 
          // If this global cleaner runs first, conflict might occur. 
          // BUT: router.replace is async.

          // Better strategy: Only remove tracking params globally. 
          // Leave 'token' to specific pages to ensure they capture it first.
          if (['token', 'code'].includes(param)) return;

          params.delete(param);
          changed = true;
        }
      });

      if (changed) {
        const newPath = `${currentUrl.pathname}${params.toString() ? '?' + params.toString() : ''}`;
        router.replace(newPath, undefined, { shallow: true });
      }
    };

    cleanUrl();
  }, [router.asPath, router.isReady, router]);

  const canonicalPath = (router.asPath || "/").split(/[?#]/)[0];
  const canonicalUrl = `https://www.sabidub.com${canonicalPath === "/" ? "" : canonicalPath}`;
  // Pre-built dynamic pages render with "[id]" in the path, and 404s have no real
  // address: give those no canonical rather than a wrong one.
  const hasCanonical = !canonicalPath.includes("[") && !["/404", "/_error"].includes(router.pathname);
  return (
    <>
      <Head>
        <title key="title">SabiDub | Empowering Students through Educational Innovation</title>
        <meta name="description" content="SabiDub is a student-first educational ecosystem providing advanced admission analysis, career guidance, and streamlined school management for educational excellence." />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="SabiDub | Empowering Students through Educational Innovation" key="og-title" />
        <meta property="og:description" content="SabiDub is a student-first educational ecosystem providing advanced admission analysis, career guidance, and streamlined school management for educational excellence." key="og-desc" />
        <meta property="og:image" content="https://www.sabidub.com/images/black.png" key="og-image" />
        <meta property="og:type" content="website" key="og-type" />
        {/* One address per page for Google: always www.sabidub.com, never a vercel.app copy */}
        {hasCanonical && <link rel="canonical" href={canonicalUrl} key="canonical" />}
        {hasCanonical && <meta property="og:url" content={canonicalUrl} key="og-url" />}
        <meta property="og:site_name" content="SabiDub" key="og-site-name" />
        <meta property="og:locale" content="en_NG" key="og-locale" />
        
        {/* Global Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" key="twitter-card" />
        <meta name="twitter:site" content="@isabidub" key="twitter-site" />
        <meta name="twitter:title" content="SabiDub | Empowering Students through Educational Innovation" key="twitter-title" />
        <meta name="twitter:description" content="SabiDub is a student-first educational ecosystem providing advanced admission analysis, career guidance, and streamlined school management for educational excellence." key="twitter-desc" />
        <meta name="twitter:image" content="https://www.sabidub.com/images/black.png" key="twitter-image" />
      </Head>
      <main className={`${manrope.className} ${neonderthaw.variable} ${greyQo.variable}`}>
        <Component {...pageProps} />
        <CookieConsent />
      </main>
    </>
  );
}
