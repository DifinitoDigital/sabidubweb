import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { GetServerSideProps } from "next";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Search, X } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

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
  image: string;
  category: string;
  tags: string[];
  readingTime: string;
  isFeatured: boolean;
  publishedAt: string;
  createdAt: string;
  author?: Author;
}

interface BlogResponse {
  posts: BlogPost[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const PAGE_SIZE = 9;
const FALLBACK_IMAGE = "/images/black.png";

const formatDate = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

function Meta({ post, light = false }: { post: BlogPost; light?: boolean }) {
  const parts = [formatDate(post.publishedAt || post.createdAt), post.readingTime].filter(Boolean);
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${light ? "text-white/70" : "text-gray-500"}`}>
      {post.category && (
        <span className={`rounded-full px-2.5 py-0.5 font-semibold ${light ? "bg-white/15 text-white" : "bg-[#014751]/5 text-[#014751]"}`}>
          {post.category}
        </span>
      )}
      {parts.map((p, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i === 1 && <Clock className="h-3 w-3" />}
          {p}
        </span>
      ))}
    </div>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white hover:border-[#014751]/30 hover:shadow-sm transition-all"
    >
      <div className="relative aspect-[16/10] bg-gray-100">
        <Image
          src={post.image || FALLBACK_IMAGE}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Meta post={post} />
        <h3 className="mt-3 text-lg font-bold leading-snug text-gray-900 group-hover:text-[#014751] line-clamp-2">{post.title}</h3>
        {post.excerpt && <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">{post.excerpt}</p>}
        <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751]">
          Read story <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="aspect-[16/10] bg-gray-100 animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-24 rounded bg-gray-100 animate-pulse" />
        <div className="h-5 w-4/5 rounded bg-gray-100 animate-pulse" />
        <div className="h-4 w-full rounded bg-gray-100 animate-pulse" />
      </div>
    </div>
  );
}

type Category = { name: string; count: number };

interface BlogPageProps {
  initialData: BlogResponse | null;
  initialCategories: Category[];
}

// Render the first page on the server so search engines (and slow phones) get
// the story links in the HTML, not an empty page that fills in later.
export const getServerSideProps: GetServerSideProps<BlogPageProps> = async ({ res }) => {
  const base = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");
  const get = async (url: string) => {
    try {
      const r = await fetch(url);
      return r.ok ? await r.json() : null;
    } catch {
      return null;
    }
  };
  const [d, c] = await Promise.all([
    get(`${base}/blog/posts?page=1&limit=${PAGE_SIZE}`),
    get(`${base}/blog/categories`),
  ]);
  // Only what the cards show: no article bodies, no author emails.
  const slim = (p: any): BlogPost => ({
    id: p.id ?? "",
    title: p.title ?? "",
    slug: p.slug ?? "",
    excerpt: p.excerpt ?? "",
    image: p.image ?? "",
    category: p.category ?? "",
    tags: p.tags ?? [],
    readingTime: p.readingTime ?? "",
    isFeatured: !!p.isFeatured,
    publishedAt: p.publishedAt ?? null,
    createdAt: p.createdAt ?? null,
    author: p.author ? { id: p.author.id ?? "", name: p.author.name ?? "SabiDub Team", profilePicture: p.author.profilePicture ?? "" } : undefined,
  } as BlogPost);
  const initialData: BlogResponse | null =
    d && Array.isArray(d.posts)
      ? { posts: d.posts.map(slim), total: d.total ?? 0, page: d.page ?? 1, limit: d.limit ?? PAGE_SIZE, totalPages: d.totalPages ?? 1 }
      : null;
  const initialCategories: Category[] = Array.isArray(c) ? c.filter((x: any) => x?.name) : [];
  return { props: { initialData, initialCategories } };
};

const SITE_URL = "https://www.sabidub.com";
const BLOG_TITLE = "SabiDub Blog: JAMB, WAEC, NECO and Admission Tips for Nigerian Students";
const BLOG_DESC =
  "News, exam tips, admission guides and stories from SabiDub, the learning app helping Nigerian students prepare for JAMB, WAEC, NECO and university life.";

export default function BlogPage({ initialData, initialCategories }: BlogPageProps) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<BlogResponse | null>(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  // The server already loaded page 1 of "All": skip fetching it again on first open.
  const skipFirst = useRef(!!initialData);

  // Real categories with published posts
  useEffect(() => {
    if (initialCategories.length) return;
    fetch(`${API}/blog/categories`)
      .then((r) => (r.ok ? r.json() : []))
      .then((c) => setCategories(Array.isArray(c) ? c.filter((x) => x?.name) : []))
      .catch(() => setCategories([]));
  }, [initialCategories.length]);

  // Debounce the search box
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(query.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (skipFirst.current) {
      skipFirst.current = false;
      return;
    }
    let cancelled = false;
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    let url: string;
    if (search) {
      params.set("q", search);
      url = `${API}/blog/search?${params}`;
    } else {
      if (category !== "All") params.set("category", category);
      url = `${API}/blog/posts?${params}`;
    }
    fetch(url)
      .then(async (r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return (await r.json()) as BlogResponse;
      })
      .then((d) => {
        if (cancelled) return;
        setData({ ...d, posts: Array.isArray(d.posts) ? d.posts : [] });
        setError(null);
      })
      .catch(() => {
        if (cancelled) return;
        setError("We couldn't load the stories. Check your connection and try again.");
        setData(null);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [category, search, page, reloadKey]);

  const posts = useMemo(() => data?.posts ?? [], [data]);
  const totalPages = Math.max(1, data?.totalPages ?? 1);
  // Lead story only on the first page of the unfiltered list
  const showFeatured = page === 1 && !search && category === "All";
  const featured = showFeatured ? posts.find((p) => p.isFeatured) || posts[0] : undefined;
  const rest = featured ? posts.filter((p) => p.id !== featured.id) : posts;

  const pick = (c: string) => {
    setCategory(c);
    setQuery("");
    setSearch("");
    setPage(1);
  };

  const go = (p: number) => {
    setPage(p);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Head>
        <title key="title">{BLOG_TITLE}</title>
        <meta name="description" content={BLOG_DESC} key="description" />
        <link rel="canonical" href={`${SITE_URL}/blog`} key="canonical" />
        <meta property="og:type" content="website" key="og-type" />
        <meta property="og:url" content={`${SITE_URL}/blog`} key="og-url" />
        <meta property="og:title" content={BLOG_TITLE} key="og-title" />
        <meta property="og:description" content={BLOG_DESC} key="og-desc" />
        <meta name="twitter:title" content={BLOG_TITLE} key="twitter-title" />
        <meta name="twitter:description" content={BLOG_DESC} key="twitter-desc" />
        <script
          type="application/ld+json"
          key="ld-json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Blog",
              name: "SabiDub Blog",
              url: `${SITE_URL}/blog`,
              description: BLOG_DESC,
              inLanguage: "en-NG",
              publisher: { "@type": "Organization", name: "SabiDub", url: SITE_URL, logo: `${SITE_URL}/images/black.png` },
              blogPost: (initialData?.posts ?? []).map((p) => ({
                "@type": "BlogPosting",
                headline: p.title,
                url: `${SITE_URL}/blog/${p.slug}`,
                datePublished: p.publishedAt || p.createdAt || undefined,
                image: p.image ? (p.image.startsWith("http") ? p.image : `${SITE_URL}${p.image}`) : undefined,
              })),
            }).replace(/</g, "\\u003c"),
          }}
        />
      </Head>
      <main className="min-h-screen bg-white text-gray-900">
        <Navbar />

        {/* Header */}
        <section className="bg-[#FAFAF7] border-b border-gray-100 pt-28 sm:pt-32 pb-10 sm:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#014751]">SabiDub Blog</p>
                <h1 className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight">Stories, news and study tips</h1>
                <p className="mt-3 text-lg text-gray-600">Updates from the SabiDub team, our partners and the students we work with.</p>
              </div>
              <label className="relative w-full lg:w-80">
                <span className="sr-only">Search stories</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search stories"
                  className="h-11 w-full rounded-full border border-gray-200 bg-white pl-10 pr-10 text-sm focus:border-[#014751] focus:outline-none focus:ring-4 focus:ring-[#014751]/10"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </label>
            </div>

            {categories.length > 0 && (
              <div className="mt-8 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {[{ name: "All", count: 0 }, ...categories].map((c) => {
                  const active = !search && category === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => pick(c.name)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? "border-[#014751] bg-[#014751] text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {c.name}
                      {c.name !== "All" && <span className={`ml-1.5 text-xs ${active ? "text-white/70" : "text-gray-400"}`}>{c.count}</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {search && !loading && !error && (
            <p className="mb-6 text-sm text-gray-600">
              {data?.total ?? 0} {data?.total === 1 ? "result" : "results"} for <span className="font-semibold text-gray-900">&ldquo;{search}&rdquo;</span>
            </p>
          )}

          {error ? (
            <div className="rounded-2xl border border-gray-200 p-10 text-center">
              <p className="text-gray-700">{error}</p>
              <button
                onClick={() => setReloadKey((k) => k + 1)}
                className="mt-5 rounded-full bg-[#014751] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#013a42]"
              >
                Try again
              </button>
            </div>
          ) : loading && !data ? (
            <>
              {showFeatured && <div className="mb-10 aspect-[21/9] rounded-3xl bg-gray-100 animate-pulse" />}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
              </div>
            </>
          ) : posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center">
              <p className="font-semibold text-gray-900">{search ? "No stories match your search" : "No stories here yet"}</p>
              <p className="mt-1 text-sm text-gray-500">{search ? "Try a different word." : "Check back soon."}</p>
              {(search || category !== "All") && (
                <button onClick={() => pick("All")} className="mt-5 text-sm font-semibold text-[#014751] hover:underline">
                  Show all stories
                </button>
              )}
            </div>
          ) : (
            <div className={loading ? "opacity-60 transition-opacity" : "transition-opacity"}>
              {featured && (
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group mb-10 grid overflow-hidden rounded-3xl border border-gray-200 bg-white lg:grid-cols-[1.25fr_1fr] hover:border-[#014751]/30 transition-colors"
                >
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-gray-100">
                    <Image
                      src={featured.image || FALLBACK_IMAGE}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-10">
                    <span className="mb-4 inline-flex w-fit items-center rounded-full bg-[#FFEDB1] px-3 py-1 text-xs font-bold text-[#014751]">Featured</span>
                    <Meta post={featured} />
                    <h2 className="mt-3 text-2xl sm:text-3xl font-bold leading-tight tracking-tight group-hover:text-[#014751]">{featured.title}</h2>
                    {featured.excerpt && <p className="mt-3 text-gray-600 leading-relaxed line-clamp-4">{featured.excerpt}</p>}
                    <div className="mt-6 flex items-center justify-between gap-4">
                      {featured.author?.name && (
                        <span className="flex items-center gap-2.5 text-sm">
                          <span className="relative h-8 w-8 overflow-hidden rounded-full bg-gray-100">
                            <Image src={featured.author.profilePicture || "/images/jnr.jpg"} alt={featured.author.name} fill sizes="32px" className="object-cover" />
                          </span>
                          <span className="font-semibold text-gray-900">{featured.author.name}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751]">
                        Read story <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {rest.length > 0 && (
                <>
                  {featured && <h2 className="mb-5 text-xl font-bold">Latest stories</h2>}
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((p) => <PostCard key={p.id} post={p} />)}
                  </div>
                </>
              )}

              {totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pages">
                  <button
                    onClick={() => go(page - 1)}
                    disabled={page <= 1}
                    aria-label="Previous page"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 disabled:opacity-30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      onClick={() => go(n)}
                      aria-current={n === page ? "page" : undefined}
                      className={`h-10 min-w-[2.5rem] rounded-full px-3 text-sm font-semibold ${n === page ? "bg-[#014751] text-white" : "text-gray-600 hover:bg-gray-50"}`}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    onClick={() => go(page + 1)}
                    disabled={page >= totalPages}
                    aria-label="Next page"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 disabled:opacity-30"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </nav>
              )}
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#014751] px-6 py-12 sm:px-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Ready to start practising?</h2>
                <p className="mt-2 text-white/70">WAEC, NECO and JAMB practice, admission checks and more. Free to start.</p>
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
