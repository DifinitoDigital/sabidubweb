import Head from "next/head";

export const SITE_URL = "https://www.sabidub.com";
export const SITE_NAME = "SabiDub";

interface SeoProps {
  /** Full page title as it should appear in search results (keep under ~60 characters). */
  title: string;
  /** Search result snippet (keep under ~155 characters). */
  description: string;
  /** Preview image for shared links; a path on this site or a full URL. */
  image?: string;
  /** Set for pages that must stay out of search results. */
  noindex?: boolean;
  /** schema.org structured data for this page. */
  jsonLd?: object | object[];
}

/**
 * Title, description and link-preview tags for a page, in one place, so the
 * text Google shows and the text WhatsApp/X/Facebook previews show match.
 * The canonical link and site-wide defaults live in _app.tsx; the keys here
 * replace those defaults.
 */
export default function Seo({ title, description, image, noindex, jsonLd }: SeoProps) {
  const img = image ? (image.startsWith("http") ? image : `${SITE_URL}${image}`) : undefined;
  return (
    <Head>
      <title key="title">{title}</title>
      {/* No key on purpose: next/head then drops _app's default description. */}
      <meta name="description" content={description} />
      <meta property="og:title" content={title} key="og-title" />
      <meta property="og:description" content={description} key="og-desc" />
      <meta name="twitter:title" content={title} key="twitter-title" />
      <meta name="twitter:description" content={description} key="twitter-desc" />
      {img && <meta property="og:image" content={img} key="og-image" />}
      {img && <meta name="twitter:image" content={img} key="twitter-image" />}
      {noindex && <meta name="robots" content="noindex, follow" key="robots" />}
      {jsonLd && (
        <script
          type="application/ld+json"
          key="ld-json"
          // "<" escaped so text in the data can never close the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
    </Head>
  );
}
