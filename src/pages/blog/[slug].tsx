import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock, Link2 } from "lucide-react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ArticleBody from "../../components/ArticleBody";
import { GetServerSideProps } from "next";

// Types for the API response
interface Author {
  id: string;
  name: string;
  profilePicture: string;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  tags: string[];
  readingTime: string;
  isPublished: boolean;
  isFeatured: boolean;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  author: Author;
}

interface BlogPostViewProps {
  post: BlogPost;
  related: BlogPost[];
}

export const getServerSideProps: GetServerSideProps<BlogPostViewProps> = async (context) => {
  const { slug } = context.params as { slug: string };
  const baseUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  try {
    const response = await fetch(`${baseUrl}/blog/posts/${slug}`);

    if (!response.ok) {
      return { notFound: true };
    }

    const raw = await response.json();
    // Only send the author fields the page shows (never their email).
    const pickAuthor = (au: any): Author => ({
      id: au?.id ?? "",
      name: au?.name ?? "SabiDub Team",
      profilePicture: au?.profilePicture ?? "",
    });
    const post: BlogPost = { ...raw, author: pickAuthor(raw.author), tags: raw.tags ?? [] };

    // Fetch related posts
    let related: BlogPost[] = [];
    const relatedResponse = await fetch(`${baseUrl}/blog/posts?limit=4&category=${encodeURIComponent(post.category || "")}`);
    if (relatedResponse.ok) {
      const relatedData = await relatedResponse.json();
      related = (relatedData.posts || [])
        .filter((p: BlogPost) => p.slug !== slug)
        .slice(0, 3)
        .map((p: any) => ({ ...p, content: "", author: pickAuthor(p.author), tags: p.tags ?? [] }));
    }

    return {
      props: {
        post,
        related,
      },
    };
  } catch (err) {
    console.error('Error in getServerSideProps:', err);
    return { notFound: true };
  }
};

const SITE_URL = "https://www.sabidub.com";
const FALLBACK_IMAGE = "/images/black.png";

// Anonymous ID this browser keeps, so a returning reader is counted once.
// It is random and holds nothing about the person.
const getDeviceId = (): string | null => {
  try {
    const KEY = "sd_device_id";
    let id = localStorage.getItem(KEY);
    if (!id || !/^[A-Za-z0-9-]{16,64}$/.test(id)) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return null; // storage blocked (some private modes): don't count
  }
};

const formatDate = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "WhatsApp", short: "WA", href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { label: "X", short: "X", href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}` },
    { label: "LinkedIn", short: "in", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "Facebook", short: "f", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${l.label}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-sm font-bold text-gray-700 hover:border-[#014751] hover:text-[#014751] transition-colors"
        >
          {l.short}
        </a>
      ))}
      <button
        onClick={copy}
        aria-label="Copy link"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 hover:border-[#014751] hover:text-[#014751] transition-colors"
      >
        {copied ? <Check className="h-4 w-4 text-[#014751]" /> : <Link2 className="h-4 w-4" />}
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}

export default function BlogPostView({ post, related }: BlogPostViewProps) {
  const cover = post.image || FALLBACK_IMAGE;
  const safeImage = cover.replace(/ /g, "%20");
  const imageUrl = safeImage.startsWith("http") ? safeImage : `${SITE_URL}${safeImage}`;
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const authorName = post.author?.name || "SabiDub Team";
  const date = formatDate(post.publishedAt || post.createdAt);
  const published = post.publishedAt || post.createdAt;
  const modified = post.updatedAt || published;
  // Google shows about 155 characters of the description: cut at a word, not mid-word.
  const rawDesc = (post.excerpt || post.title).replace(/\s+/g, " ").trim();
  const description = rawDesc.length > 158 ? `${rawDesc.slice(0, 155).replace(/\s+\S*$/, "")}…` : rawDesc;
  const tags = (post.tags || []).filter(Boolean);
  // Structured data so Google can show the post as an article (headline, image, date, author).
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: post.title.slice(0, 110),
      description,
      image: [imageUrl],
      datePublished: published,
      dateModified: modified,
      author: { "@type": "Person", name: authorName },
      publisher: {
        "@type": "Organization",
        name: "SabiDub",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/black.png` },
      },
      articleSection: post.category || undefined,
      keywords: tags.length ? tags.join(", ") : undefined,
      inLanguage: "en-NG",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
      ],
    },
  ];

  // Record the read from the browser (not the server render), once per page open.
  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_API_URL;
    const deviceId = getDeviceId();
    if (!api || !deviceId || !post.slug) return;
    fetch(`${api}/blog/posts/${encodeURIComponent(post.slug)}/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId, source: "web" }),
      keepalive: true,
    }).catch(() => {});
  }, [post.slug]);

  return (
    <>
      <Head>
        <title key="title">{`${post.title} | SabiDub Blog`}</title>
        <meta name="description" content={description} key="description" />
        <link rel="canonical" href={pageUrl} key="canonical" />
        <meta name="robots" content="index, follow, max-image-preview:large" key="robots" />
        <meta name="author" content={authorName} key="author" />
        {tags.length > 0 && <meta name="keywords" content={tags.join(", ")} key="keywords" />}

        {/* Open Graph / Facebook / WhatsApp */}
        <meta property="og:type" content="article" key="og-type" />
        <meta property="og:url" content={pageUrl} key="og-url" />
        <meta property="og:title" content={post.title} key="og-title" />
        <meta property="og:description" content={description} key="og-desc" />
        {published && <meta property="article:published_time" content={published} key="article-published" />}
        {modified && <meta property="article:modified_time" content={modified} key="article-modified" />}
        {post.category && <meta property="article:section" content={post.category} key="article-section" />}
        {tags.slice(0, 10).map((t) => (
          <meta property="article:tag" content={t} key={`article-tag-${t}`} />
        ))}
        <meta property="og:image" content={imageUrl} key="og-image" />
        <meta property="og:image:secure_url" content={imageUrl} key="og-image-secure" />
        <meta property="og:image:alt" content={post.title} key="og-image-alt" />
        <meta property="og:site_name" content="SabiDub" key="og-site-name" />

        <meta itemProp="name" content={post.title} />
        <meta itemProp="description" content={post.excerpt || post.title} />
        <meta itemProp="image" content={imageUrl} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" key="twitter-card" />
        <meta name="twitter:site" content="@isabidub" key="twitter-site" />
        <meta name="twitter:url" content={pageUrl} key="twitter-url" />
        <meta name="twitter:title" content={post.title} key="twitter-title" />
        <meta name="twitter:description" content={description} key="twitter-desc" />
        <meta name="twitter:image" content={imageUrl} key="twitter-image" />

        <script
          type="application/ld+json"
          key="ld-json"
          // JSON.stringify output with "<" escaped, so a title can't close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </Head>

      <main className="min-h-screen bg-white text-gray-900">
        <Navbar />

        {/* Header */}
        <header className="pt-28 sm:pt-32">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <nav className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Link href="/blog" className="hover:text-[#014751]">Blog</Link>
              {post.category && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="rounded-full bg-[#014751]/5 px-3 py-0.5 font-semibold text-[#014751]">{post.category}</span>
                </>
              )}
            </nav>
            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]">{post.title}</h1>
            {post.excerpt && <p className="mt-5 text-lg text-gray-600 leading-relaxed">{post.excerpt}</p>}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-gray-500">
              <span className="flex items-center gap-2.5">
                <span className="relative h-9 w-9 overflow-hidden rounded-full bg-gray-100">
                  <Image src={post.author?.profilePicture || "/images/jnr.jpg"} alt={authorName} fill sizes="36px" className="object-cover" />
                </span>
                <span className="font-semibold text-gray-900">{authorName}</span>
              </span>
              {date && <span>{date}</span>}
              {post.readingTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {post.readingTime}
                </span>
              )}
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-gray-100">
              <Image src={cover} alt={post.title} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
            </div>
          </div>
        </header>

        {/* Article */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid lg:grid-cols-[1fr_minmax(0,720px)_1fr] gap-10">
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Share</p>
                <div className="flex flex-col items-start gap-2 [&>div]:flex-col [&>div]:items-start">
                  <ShareLinks url={pageUrl} title={post.title} />
                </div>
              </div>
            </aside>

            <article className="min-w-0">
              <ArticleBody content={post.content} />

              {post.tags?.length > 0 && (
                <div className="mt-12 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">#{tag}</span>
                  ))}
                </div>
              )}

              <div className="mt-10 lg:hidden">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Share this story</p>
                <ShareLinks url={pageUrl} title={post.title} />
              </div>

              <div className="mt-10 flex items-center gap-4 rounded-2xl border border-gray-200 p-5">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-gray-100">
                  <Image src={post.author?.profilePicture || "/images/jnr.jpg"} alt={authorName} fill sizes="56px" className="object-cover" />
                </span>
                <div>
                  <p className="text-xs text-gray-500">Written by</p>
                  <p className="font-bold text-gray-900">{authorName}</p>
                  <p className="text-sm text-gray-500">SabiDub Team</p>
                </div>
              </div>

              <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#014751] hover:underline">
                <ArrowLeft className="h-4 w-4" /> Back to all stories
              </Link>
            </article>
            <div className="hidden lg:block" />
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="border-t border-gray-100 bg-[#FAFAF7] py-14 sm:py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Read this next</h2>
                <Link href="/blog" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751] hover:underline">
                  All stories <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((rel) => (
                  <Link key={rel.id} href={`/blog/${rel.slug}`} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white hover:border-[#014751]/30 transition-colors">
                    <div className="relative aspect-[16/10] bg-gray-100">
                      <Image src={rel.image || FALLBACK_IMAGE} alt={rel.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-gray-500">{[rel.category, formatDate(rel.publishedAt || rel.createdAt)].filter(Boolean).join(" · ")}</p>
                      <h3 className="mt-2 font-bold leading-snug text-gray-900 group-hover:text-[#014751] line-clamp-2">{rel.title}</h3>
                      {rel.excerpt && <p className="mt-2 text-sm text-gray-600 line-clamp-2">{rel.excerpt}</p>}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-[#014751] px-6 py-12 sm:px-14 sm:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Start practising on SabiDub</h2>
                <p className="mt-2 text-white/70">WAEC, NECO and JAMB practice, free to start.</p>
              </div>
              <a
                href="https://student.portal.sabidub.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFEDB1] px-6 py-3.5 text-sm font-semibold text-[#014751] hover:bg-[#ffe594] transition-colors"
              >
                Get started free <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <Footer showAppDownload={false} />
      </main>
    </>
  );
}
