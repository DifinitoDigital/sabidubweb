/* eslint-disable @next/next/no-img-element */
import Head from "next/head";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  FaSearch, FaUsers, FaStar, FaCheckCircle
} from "react-icons/fa";

const DEFAULT_AVATAR = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2RjZTJlNSI+PHBhdGggZD0iTTEyIDEyYzIuMjEgMCA0LWUtMS43OS00IDRTOC4yMSA4IDEyIDhzNC0xLjc5IDQtNHMtMS43OS00LTQtNHptMCAyYy0yLjY3IDAtOCAxLjM0LTggNHYyaDE2di0yYzAtMi42Ni01LjMzLTQtOC00erIvPjwvc3ZnPg==";

const BADGE_STYLES = {
  emerald: {
    name: "Forest Emerald Theme",
    cardGradient: "from-[#0a3f2d] via-[#04241a] to-[#01140e]",
    accentText: "text-emerald-400",
    subText: "text-emerald-300/80",
    dot: "bg-emerald-500",
    cardGradientStyle: "linear-gradient(to bottom, #0a3f2d, #04241a, #01140e)",
    accentColor: "#34d399",
    subTextColor: "rgba(110, 231, 183, 0.8)",
    dotColor: "#10b981",
  },
  classic: {
    name: "Classic Green Theme",
    cardGradient: "from-[#045233] via-[#02311e] to-[#00170e]",
    accentText: "text-green-400",
    subText: "text-green-300/80",
    dot: "bg-green-600",
    cardGradientStyle: "linear-gradient(to bottom, #045233, #02311e, #00170e)",
    accentColor: "#4ade80",
    subTextColor: "rgba(134, 239, 172, 0.8)",
    dotColor: "#16a34a",
  },
  sage: {
    name: "Sage Green Theme",
    cardGradient: "from-[#3b523e] via-[#243326] to-[#121a13]",
    accentText: "text-emerald-300",
    subText: "text-emerald-400/80",
    dot: "bg-emerald-600",
    cardGradientStyle: "linear-gradient(to bottom, #3b523e, #243326, #121a13)",
    accentColor: "#6ee7b7",
    subTextColor: "rgba(52, 211, 153, 0.8)",
    dotColor: "#059669",
  }
};

let cachedYearbookList: any[] | null = null;
let cacheTimestamp: number | null = null;
let cachedVisibleCount = 20;
let cachedScrollY = 0;
const CACHE_TTL = 60 * 60 * 1000; // 1 hour in ms

export default function NyscHub() {
  const router = useRouter();
  
  const isCacheValid = cachedYearbookList && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_TTL);
  
  const [yearbookList, setYearbookList] = useState<any[]>(isCacheValid ? cachedYearbookList! : []);
  const [loadingProfiles, setLoadingProfiles] = useState(!isCacheValid);
  const [savedPassport, setSavedPassport] = useState<any>(null);

  // Filtering States for Yearbook Directory
  const [filterYear, setFilterYear] = useState("All");
  const [filterBatch, setFilterBatch] = useState("All");
  const [filterStream, setFilterStream] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Infinite Scroll Pagination State
  const [visibleCount, setVisibleCount] = useState(cachedVisibleCount);

  // Cache visibleCount whenever it changes
  useEffect(() => {
    cachedVisibleCount = visibleCount;
  }, [visibleCount]);

  const fetchYearbook = async () => {
    const isCacheValid = cachedYearbookList && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_TTL);
    if (!isCacheValid) setLoadingProfiles(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || 'http://localhost:4000';
      const response = await fetch(`${baseUrl}/profile/registered-as/NYSC`);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          const mapped = data.map((student: any) => {
            const details = student.nyscDetails || {};
            const rawDate = details.createdAt || student.createdAt || '';
            return {
              id: student.id,
              fullName: details.fullName || student.name || 'Anonymous',
              stateOfOrigin: details.stateOfOrigin || undefined,
              callUpNo: details.callUpNo || 'N/A',
              deploymentState: details.deploymentState || 'N/A',
              yearOfService: details.yearOfService || '2026',
              batch: details.batch || 'Batch A',
              stream: details.stream || 'Stream 1',
              platoonNo: details.platoonNo || 'Platoon 1',
              platoonPosition: details.platoonPosition || 'Member',
              ppa: details.ppa || 'N/A',
              tribe: details.tribe || 'N/A',
              gender: details.gender || student.gender || 'Male',
              badgeTheme: details.badgeTheme || 'emerald',
              avatarUrl: details.avatarUrl || student.profilePicture || DEFAULT_AVATAR,
              serviceStatus: details.serviceStatus || 'Serving',
              createdAt: rawDate ? new Date(rawDate).toLocaleDateString() : new Date().toLocaleDateString(),
              createdAtRaw: rawDate ? new Date(rawDate).getTime() : 0,
            };
          });
          // Arrange cards based on creation timestamp (newest first)
          mapped.sort((a, b) => b.createdAtRaw - a.createdAtRaw);

          setYearbookList(mapped);
          cachedYearbookList = mapped;
          cacheTimestamp = Date.now();
        }
      }
    } catch (e) {
      console.error("Error loading yearbook from backend", e);
    } finally {
      setLoadingProfiles(false);
    }
  };

  useEffect(() => {
    fetchYearbook();

    const stored = localStorage.getItem("sabidub_nysc_passport");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSavedPassport(parsed);
        setYearbookList(prev => {
          if (prev.some(item => item.id === parsed.id || item.callUpNo === parsed.callUpNo)) return prev;
          return [parsed, ...prev];
        });
      } catch (e) {
        console.error("Error parsing saved passport", e);
      }
    }
  }, []);

  // Restore scroll position once data is populated
  useEffect(() => {
    if (yearbookList.length > 0 && cachedScrollY > 0) {
      const timer = setTimeout(() => {
        window.scrollTo(0, cachedScrollY);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [yearbookList]);

  // Filtering Logic
  const filteredDirectory = yearbookList.filter(item => {
    const matchesYear = filterYear === "All" || item.yearOfService === filterYear;
    const matchesBatch = filterBatch === "All" || item.batch === filterBatch;
    const matchesStream = filterStream === "All" || item.stream === filterStream;
    const matchesStatus = filterStatus === "All" || item.serviceStatus === filterStatus;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query ||
      item.fullName.toLowerCase().includes(query) ||
      item.ppa.toLowerCase().includes(query) ||
      item.tribe.toLowerCase().includes(query) ||
      item.deploymentState.toLowerCase().includes(query) ||
      item.callUpNo.toLowerCase().includes(query);

    return matchesYear && matchesBatch && matchesStream && matchesStatus && matchesSearch;
  });

  // Infinite Scroll scroll handler to load more profiles
  useEffect(() => {
    const handleScroll = () => {
      // Record current scroll position
      cachedScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;

      const threshold = 250; // pixels from bottom to trigger loading more
      const totalHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const scrollPosition = window.innerHeight + cachedScrollY;

      if (totalHeight - scrollPosition < threshold) {
        setVisibleCount(prev => prev + 20);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger once on mount/update in case content height is small
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [filteredDirectory.length]);

  // Slice paginated items
  const paginatedDirectory = filteredDirectory.slice(0, visibleCount);

  const serving = yearbookList.filter(i => i.serviceStatus === "Serving").length;
  const served = yearbookList.filter(i => i.serviceStatus === "Served").length;
  const faces = yearbookList.filter(i => i.avatarUrl && i.avatarUrl !== DEFAULT_AVATAR).slice(0, 5);
  const currentYear = new Date().getFullYear();
  const hasFilters = filterYear !== "All" || filterBatch !== "All" || filterStream !== "All" || filterStatus !== "All" || searchQuery !== "";
  const clearFilters = () => {
    setFilterYear("All");
    setFilterBatch("All");
    setFilterStream("All");
    setFilterStatus("All");
    setSearchQuery("");
    setVisibleCount(20);
  };
  const selectClass = "h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 focus:border-[#014751] focus:outline-none focus:ring-2 focus:ring-[#014751]/15";

  return (
    <>
      <Head>
        <title>NYSC Yearbook | Served and serving corps members | SabiDub</title>
        <meta
          name="description"
          content="Browse the yearbook of served and serving NYSC corps members. Create your free digital yearbook card and connect with corpers across Nigeria."
        />
      </Head>

      <Navbar />

      <main className="min-h-screen bg-white text-gray-900">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#012a30] pt-32 sm:pt-40 pb-16 sm:pb-20 text-white">
          <div className="absolute inset-0 opacity-20">
            <img src="/images/digital-nysc.jpg" alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#012a30] via-[#012a30]/90 to-[#012a30]/60" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80">
                <FaStar className="text-yellow-400" /> NYSC yearbook
              </p>
              <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
                Your service year, remembered
              </h1>
              <p className="mt-5 max-w-xl text-lg text-white/75 leading-relaxed">
                Create your digital yearbook card, share your PPA and platoon, and find corps members who served with you.
                It&apos;s free, and we&apos;ll set up your SabiDub account at the same time.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => router.push("/nysc/create")}
                  className="inline-flex items-center justify-center rounded-lg bg-[#AFF8C8] px-6 py-3.5 font-semibold text-[#012a30] hover:bg-white transition-colors"
                >
                  {savedPassport ? "Update my yearbook card" : "Create my yearbook card"}
                </button>
                <a
                  href="#directory-section"
                  className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Browse the yearbook
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white/[0.06] p-6 sm:p-8 ring-1 ring-white/10 backdrop-blur">
              <div className="flex -space-x-3">
                {faces.length > 0 ? faces.map(f => (
                  <img key={f.id} src={f.avatarUrl} alt="" className="h-12 w-12 rounded-full border-2 border-[#012a30] object-cover object-top" />
                )) : [0, 1, 2, 3].map(i => (
                  <div key={i} className="h-12 w-12 rounded-full border-2 border-[#012a30] bg-white/10" />
                ))}
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-4">
                {[
                  { label: "Corps members", value: yearbookList.length },
                  { label: "Serving", value: serving },
                  { label: "Served", value: served },
                ].map(s => (
                  <div key={s.label}>
                    <dt className="text-xs text-white/60">{s.label}</dt>
                    <dd className="mt-1 text-2xl sm:text-3xl font-bold tabular-nums">{loadingProfiles ? "â€”" : s.value.toLocaleString()}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b border-gray-100 bg-gray-50">
          <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-6 md:grid-cols-3">
            {[
              { t: "Fill in your details", d: "Name, call-up number, state, PPA and platoon. Add a photo if you like." },
              { t: "Get your yearbook card", d: "Your card appears in the yearbook for other corpers to find." },
              { t: "Check your email", d: "We send your SabiDub sign-in details so you can update your card any time." },
            ].map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#014751] text-sm font-bold text-white">{i + 1}</span>
                <div>
                  <p className="font-semibold">{s.t}</p>
                  <p className="mt-1 text-sm text-gray-600">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Directory */}
        <section id="directory-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">The yearbook</h2>
              <p className="mt-1 text-gray-600">
                {loadingProfiles ? "Loading corps membersâ€¦" : `${filteredDirectory.length.toLocaleString()} ${filteredDirectory.length === 1 ? "person" : "people"}${hasFilters ? " match your filters" : ""}`}
              </p>
            </div>
            {hasFilters && (
              <button onClick={clearFilters} className="self-start text-sm font-semibold text-[#014751] hover:underline sm:self-auto">
                Clear filters
              </button>
            )}
          </div>

          <div className="sticky top-[72px] z-30 -mx-4 mb-8 border-y border-gray-100 bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
              <label className="relative block">
                <span className="sr-only">Search</span>
                <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setVisibleCount(20); }}
                  placeholder="Search name, PPA, state or call-up number"
                  className={`${selectClass} pl-10`}
                />
              </label>
              <select aria-label="Year" value={filterYear} onChange={e => { setFilterYear(e.target.value); setVisibleCount(20); }} className={selectClass}>
                <option value="All">All years</option>
                {Array.from({ length: currentYear - 1973 + 1 }, (_, i) => currentYear - i).map(year => (
                  <option key={year} value={year.toString()}>{year}</option>
                ))}
              </select>
              <select aria-label="Batch" value={filterBatch} onChange={e => { setFilterBatch(e.target.value); setVisibleCount(20); }} className={selectClass}>
                <option value="All">All batches</option>
                <option value="Batch A">Batch A</option>
                <option value="Batch B">Batch B</option>
                <option value="Batch C">Batch C</option>
              </select>
              <select aria-label="Stream" value={filterStream} onChange={e => { setFilterStream(e.target.value); setVisibleCount(20); }} className={selectClass}>
                <option value="All">All streams</option>
                <option value="Stream 1">Stream 1</option>
                <option value="Stream 2">Stream 2</option>
              </select>
              <select aria-label="Status" value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setVisibleCount(20); }} className={selectClass}>
                <option value="All">Serving and served</option>
                <option value="Serving">Serving now</option>
                <option value="Served">Served</option>
              </select>
            </div>
          </div>

          {loadingProfiles ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[3/4.2] w-full animate-pulse rounded-2xl bg-gradient-to-b from-[#0a3f2d]/30 to-[#01140e]/50" style={{ animationDelay: `${i * 80}ms` }} />
              ))}
            </div>
          ) : filteredDirectory.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-gray-200 py-20 text-center">
              <FaUsers className="text-3xl text-gray-300" />
              <p className="font-semibold text-gray-700">No one matches your search</p>
              <p className="text-sm text-gray-500">Try a different name or clear the filters.</p>
              <button onClick={clearFilters} className="mt-2 text-sm font-semibold text-[#014751] hover:underline">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
              <AnimatePresence>
                {paginatedDirectory.map((item) => (
                  <YearbookCard key={item.id} item={item} router={router} />
                ))}
              </AnimatePresence>
            </div>
          )}

          {visibleCount < filteredDirectory.length && (
            <div className="flex justify-center py-10">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 20)}
                className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 hover:border-gray-400 transition-colors"
              >
                Show more
              </button>
            </div>
          )}
        </section>

        {/* CTA */}
        {!savedPassport && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="flex flex-col gap-6 rounded-3xl bg-[#014751] px-6 py-10 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Not in the yearbook yet?</h2>
                <p className="mt-2 text-white/75">It takes about two minutes to add yourself.</p>
              </div>
              <button
                onClick={() => router.push("/nysc/create")}
                className="inline-flex items-center justify-center rounded-lg bg-[#AFF8C8] px-6 py-3.5 font-semibold text-[#012a30] hover:bg-white transition-colors"
              >
                Create my yearbook card
              </button>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

function YearbookCard({ item, router }: { item: any; router: any }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const [isDefaultAvatar, setIsDefaultAvatar] = useState(!item.avatarUrl || item.avatarUrl === DEFAULT_AVATAR);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setImgLoaded(true);
    }
  }, []);

  const cardTheme = BADGE_STYLES[item.badgeTheme as keyof typeof BADGE_STYLES] || BADGE_STYLES.emerald;

  // Title-case: capitalise first letter of each word, lowercase the rest
  const toTitleCase = (str: string) =>
    str ? str.replace(/\S+/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()) : str;

  // Show at most 2 words on the card if name has 3 or more words
  const nameParts = item.fullName ? item.fullName.trim().split(/\s+/) : [];
  const displayName = toTitleCase(nameParts.length >= 3 ? nameParts.slice(0, 2).join(' ') : item.fullName);

  return (
    <motion.div
      onClick={() => router.push(`/nysc/${item.id}`)}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="relative aspect-[3/4.2] w-full rounded-2xl overflow-hidden border border-white/10 cursor-pointer hover:border-[#01353D]/30 hover:shadow-xl hover:shadow-emerald-950/10 transition-all duration-300 active:scale-95 group"
      style={{ background: cardTheme.cardGradientStyle }}
    >
      {/* Background Pattern Mesh Overlay */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none mix-blend-overlay">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,45 Q25,25 50,45 T100,45" fill="none" stroke="white" strokeWidth="0.8" />
          <path d="M0,60 Q25,40 50,60 T100,60" fill="none" stroke="white" strokeWidth="0.8" />
        </svg>
      </div>

      {/* TOP HEADER WATERMARK */}
      <div className="absolute top-4 sm:top-8 left-0 right-0 px-4 sm:px-6 flex justify-between items-center z-20 text-[10px] font-bold uppercase tracking-widest text-white/70 select-none">
        <span>nysc passport</span>
        <span>SabiDub</span>
      </div>

      {/* FULL BLEED PORTRAIT PHOTO OR BRAND LOGO PLACEHOLDER */}
      <div className={`absolute inset-0 w-full h-full z-0 flex items-center justify-center transition-all ${
        isDefaultAvatar ? "bg-transparent" : "bg-[#02241a]"
      }`}>
        {isDefaultAvatar ? (
          <div className="flex flex-col items-center justify-center select-none pointer-events-none scale-100 group-hover:scale-105 transition-transform duration-500 pb-16">
            <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
              <img
                src="/images/favicon-white.png"
                alt="SabiDub"
                className="w-9 h-9 object-contain animate-pulse"
              />
            </div>
          </div>
        ) : (
          <>
            {/* Shimmer Effect */}
            {!imgLoaded && (
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent animate-pulse z-10" />
            )}
            <img
              ref={imgRef}
              src={item.avatarUrl}
              alt={item.fullName}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              }`}
              onError={(e) => {
                const imgEl = e.target as HTMLImageElement;
                if (imgEl.src !== DEFAULT_AVATAR) {
                  imgEl.src = DEFAULT_AVATAR;
                }
                setIsDefaultAvatar(true);
                setImgLoaded(true);
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent z-10 pointer-events-none" />
          </>
        )}
      </div>

      {/* BOTTOM TEXT ZONE (Pushed up slightly and condensed to space-y-0.5 for premium tight spacing) */}
      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-20 flex flex-col text-left space-y-1 select-none">
        {/* Service Status micro label */}
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider leading-tight" style={{ color: cardTheme.accentColor }}>
          {item.serviceStatus === "Serving" ? "Serving now" : "Served"}
        </span>

        {/* Large bold white name with verified icon */}
        <h3 className="text-sm sm:text-base font-bold text-white leading-tight truncate flex items-center gap-1.5">
          {displayName}
          <FaCheckCircle className="text-[10px] shrink-0" style={{ color: cardTheme.accentColor }} />
        </h3>

        {/* PPA Subtitle */}
        <p className="text-xs text-gray-200 leading-tight truncate">
          with <span className="font-bold" style={{ color: cardTheme.accentColor }}>{item.ppa.split(",")[0]}</span>
        </p>

        {/* Extra Details line */}
        <p className="text-[11px] text-gray-300 leading-tight truncate">
          {[item.stateOfOrigin, item.platoonNo].filter(Boolean).join(" · ")}
        </p>

        {/* Faint footer border line */}
        <div className="flex justify-between items-center pt-1.5 border-t border-white/10 mt-1.5 text-[10px] text-gray-300 leading-tight">
          <span>NYSC {item.yearOfService}</span>
          <span>{item.batch}</span>
        </div>
      </div>
    </motion.div>
  );
}
