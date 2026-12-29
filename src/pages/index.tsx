import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import Seo, { SITE_URL } from "../components/Seo";

import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  Medal,
  School,
  Sparkles,
  Swords,
  Target,
  Users,
  Vote,
  X,
} from "lucide-react";

// Who SabiDub is, for search engines: lets Google show the SabiDub name, logo
// and official profiles when someone searches for SabiDub.
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.difinito.digital.sabidub.i";
const HOME_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "SabiDub",
    alternateName: ["Sabi Dub", "Sabidub"],
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/images/favicon-black.png`, width: 371, height: 545 },
    description:
      "SabiDub is a learning app for Nigerian students: WAEC, NECO and JAMB practice, an admission checker, study circles, school management and the NYSC yearbook.",
    email: "isabidub@gmail.com",
    areaServed: { "@type": "Country", name: "Nigeria" },
    sameAs: [
      "https://www.instagram.com/isabidub/",
      "https://x.com/isabidub",
      "https://www.linkedin.com/company/sabi-dub/",
      PLAY_STORE_URL,
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "SabiDub",
    alternateName: "Sabi Dub",
    url: SITE_URL,
    inLanguage: "en-NG",
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "SabiDub",
    operatingSystem: "ANDROID",
    applicationCategory: "EducationalApplication",
    url: PLAY_STORE_URL,
    installUrl: PLAY_STORE_URL,
    offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];


interface Author {
  id: string;
  name: string;
  email: string;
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

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

const audiences = [
  {
    icon: BookOpenCheck,
    title: "Secondary school students",
    text: "Prepare for WAEC, NECO and JAMB with past questions, quizzes and a daily practice plan built around your weak topics.",
    points: ["Past questions by subject and year", "Check your subject combination", "Admission chances and cut-off marks"],
    image: "/images/ambassador.jpg",
    href: "/admission-checker",
    cta: "Check your admission chances",
  },
  {
    icon: GraduationCap,
    title: "University and polytechnic students",
    text: "Course materials, handouts, quizzes and campus life in one place, from your first semester to graduation.",
    points: ["Handouts and past questions for your courses", "Department and faculty hubs", "Campus elections and study circles"],
    image: "/images/IMG_5609.JPG",
    href: "https://student.portal.sabidub.com/signin",
    cta: "Open the student portal",
  },
  {
    icon: Medal,
    title: "NYSC corps members",
    text: "Your digital corps profile, platoon yearbook and travel pods to share the trip to camp with other corpers.",
    points: ["Digital yearbook and passport", "Find corpers on the same route", "Platoon budgets and updates"],
    image: "/images/digital-nysc.jpg",
    href: "/nysc",
    cta: "Create your NYSC profile",
  },
  {
    icon: School,
    title: "Schools and administrators",
    text: "Manage student records, results, timetables and elections from one dashboard your staff can learn in an afternoon.",
    points: ["Student records and results", "Timetables and academic calendar", "Secure school elections"],
    image: "/images/school-image.jpg",
    href: "https://portal.sabidub.com/auth/school/signin",
    cta: "Sign in as a school",
  },
];

const steps = [
  { title: "Create a free account", text: "Download the app or sign up on the web. Tell us your level and the course you want." },
  { title: "Get your study plan", text: "SabiDub finds your weak topics and gives you a short daily practice set to fix them." },
  { title: "Track your progress", text: "See your scores improve, compare with friends, and know where you stand before the exam." },
];

const features = [
  { icon: Target, title: "Daily practice", text: "A few questions a day, chosen from the topics you get wrong most." },
  { icon: Sparkles, title: "Explain this question", text: "Stuck on an answer? Get a clear, step-by-step explanation in seconds." },
  { icon: ClipboardCheck, title: "Admission checker", text: "Compare your scores with cut-off marks and subject requirements." },
  { icon: Swords, title: "1 vs 1 challenges", text: "Test yourself against students from other schools in real time." },
  { icon: Vote, title: "School elections", text: "Transparent, secure voting for student unions and class reps." },
  { icon: CalendarDays, title: "Academic calendar", text: "Exams, deadlines and events, with reminders so nothing slips." },
  { icon: Users, title: "Study circles", text: "Learn with classmates in groups for your subjects and courses." },
  { icon: Building2, title: "School and department hubs", text: "One place for notices, materials and updates from your school." },
];

const faqs = [
  {
    q: "Is SabiDub free?",
    a: "Yes. You can create an account and practise for free. Premium plans unlock more subjects, more practice and extra tools. See the pricing page for details.",
  },
  {
    q: "Can I use it for both secondary school and university?",
    a: "Yes. SabiDub covers WAEC, NECO and JAMB preparation, and has course materials and tools for universities, polytechnics and colleges of education.",
  },
  {
    q: "Which languages does the app support?",
    a: "The app is available in English, Hausa, Igbo, Yoruba and Arabic. You choose your language the first time you open it, and can change it in Settings.",
  },
  {
    q: "How do I update my account information?",
    a: "Open Settings in the app or student portal. You can edit your personal details, your school information and your password there.",
  },
  {
    q: "Can I use my account on more than one device?",
    a: "Yes. Sign in on your phone or on the web and your progress, saved materials and settings stay in sync.",
  },
];

function SectionHeading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`mb-12 sm:mb-14 ${center ? "text-center mx-auto" : ""} max-w-2xl`}>
      <p className="text-sm font-semibold text-[#014751] mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight leading-tight">{title}</h2>
      {text && <p className="mt-4 text-lg text-gray-600 leading-relaxed">{text}</p>}
    </div>
  );
}

export default function Home() {
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [institutionCount, setInstitutionCount] = useState<number | null>(null);
  const [nyscFaces, setNyscFaces] = useState<{ id: string; name: string; photo: string }[]>([]);

  // Photos corps members uploaded to the public NYSC yearbook, for the closing banner.
  useEffect(() => {
    const fetchFaces = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
        const res = await fetch(`${baseUrl}/profile/registered-as/NYSC`);
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data)) return;
        const faces = data
          .map((s: { id: string; name?: string; profilePicture?: string; nyscDetails?: { fullName?: string; avatarUrl?: string } }) => ({
            id: s.id,
            name: s.nyscDetails?.fullName || s.name || "Corps member",
            photo: s.nyscDetails?.avatarUrl || s.profilePicture || "",
          }))
          .filter((f) => /^https?:\/\//.test(f.photo));
        // Shuffle so a different set of three shows on every visit.
        for (let i = faces.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [faces[i], faces[j]] = [faces[j], faces[i]];
        }
        setNyscFaces(faces.slice(0, 3));
      } catch (err) {
        console.error("Failed to fetch NYSC faces:", err);
      }
    };
    fetchFaces();
  }, []);
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
        const response = await fetch(`${baseUrl}/blog/posts?limit=3`);
        if (response.ok) {
          const data = await response.json();
          setFeaturedPosts(data.posts || []);
        }
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setLoadingPosts(false);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
        const res = await fetch(`${baseUrl}/institutions/all?page=1&limit=1&slim=true`);
        if (res.ok) {
          const data = await res.json();
          if (data?.meta?.total !== undefined) setInstitutionCount(data.meta.total);
        }
      } catch (err) {
        console.error("Failed to fetch institution count:", err);
      }
    };
    fetchCount();
  }, []);

  useEffect(() => {
    if (!isGetStartedOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsGetStartedOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isGetStartedOpen]);

  return (
    <>
      <Seo
        title={"SabiDub | Study smarter for WAEC, JAMB, NECO and university"}
        description={"SabiDub helps Nigerian students prepare for WAEC, NECO and JAMB, check admission chances and stay organised at university and NYSC. Start free."}
        jsonLd={HOME_JSON_LD}
      />

      <main className="min-h-screen bg-white text-gray-900">
        <Navbar />

        {/* Hero */}
        <section data-suni-section="intro" className="relative overflow-hidden bg-[#F3F4F1] pt-20 sm:pt-24">
          <div className="relative max-w-7xl mx-auto">
            <div className="pointer-events-none absolute -right-28 -top-28 h-[28rem] w-[28rem] rotate-45 rounded-[5rem] bg-white/60" />
            <div className="pointer-events-none absolute right-1/3 -bottom-48 h-96 w-96 rotate-45 rounded-[5rem] bg-white/40" />

            <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-4 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-gray-900 tracking-tight leading-[1.08]">
                  Pass your exams and get into the{" "}
                  <span className="relative inline-block whitespace-nowrap">
                    right school
                    <svg
                      className="absolute left-0 -bottom-2 h-3 w-full text-[#014751]"
                      viewBox="0 0 200 12"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path d="M2 9 C 40 2, 80 2, 110 6 S 170 11, 198 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>
                </h1>
                <p className="mt-6 text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg">
                  Prepare for WAEC, NECO and JAMB, check your admission chances, and stay on top of university life, all in
                  one free app.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setIsGetStartedOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#014751] px-8 py-4 text-sm font-semibold text-white shadow-sm hover:bg-[#013a42] transition-colors"
                  >
                    Get started free <ArrowRight className="h-4 w-4" />
                  </button>
                  <svg className="hidden sm:block h-10 w-20 -ml-1 text-gray-800" viewBox="0 0 80 40" fill="none" aria-hidden="true">
                    <path d="M78 6 C 60 2, 52 22, 40 22 C 30 22, 30 10, 38 12 C 46 14, 36 34, 6 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M12 25 L5 30 L13 34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <Link
                    href="/admission-checker"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 underline-offset-4 hover:underline"
                  >
                    Check admission chances <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-12 max-w-lg border-t border-gray-300/70 pt-6">
                  <p className="text-sm text-gray-500">Free to start, on phone and web, in five languages.</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {["English", "Hausa", "Igbo", "Yoruba", "Arabic"].map((t) => (
                      <li key={t} className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-semibold text-gray-700">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Visual */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative mx-auto w-full max-w-[540px] lg:max-w-[600px] aspect-square"
              >
                <div className="absolute inset-[10%] rounded-full bg-white/50 blur-2xl" />
                <div className="absolute inset-0 flex items-center justify-center [perspective:1200px] lg:translate-x-12">
                  <div className="logo3d relative h-[84%] aspect-[371/545]">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        aria-hidden="true"
                        className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                        style={{
                          backgroundImage: "url(/images/favicon-black.png)",
                          transform: `translateZ(${(i - 11) * 2}px)`,
                          // front face in full colour; back layers slightly darker so the edge reads as depth
                          filter: i === 11 ? "saturate(1.35) contrast(1.05)" : `saturate(1.2) brightness(${0.6 + i * 0.03})`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <span className="sr-only">SabiDub logo</span>

                {/* Floating cards: examples of what the app shows */}
                <div className="absolute right-[2%] top-[7%] w-52 rounded-2xl border border-gray-100 bg-white p-3.5 shadow-md">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">Today&apos;s practice</p>
                    <span className="rounded-full bg-[#E6F5EC] px-2 py-0.5 text-[10px] font-semibold text-[#014751]">10 Qs</span>
                  </div>
                  <p className="mt-0.5 text-sm font-bold text-gray-900">Mathematics · JAMB</p>
                  <div className="mt-2.5 h-1.5 rounded-full bg-gray-100">
                    <div className="h-full w-[62%] rounded-full bg-[#014751]" />
                  </div>
                </div>

                <div className="absolute left-0 top-[44%] flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-3 py-2.5 shadow-md">
                  <div className="relative h-11 w-11">
                    <svg viewBox="0 0 36 36" className="h-11 w-11 -rotate-90" aria-hidden="true">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#EEF2F1" strokeWidth="4" />
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#014751" strokeWidth="4" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset="18" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-900">81%</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Statistics</p>
                    <p className="text-[10px] text-gray-500">Your best topic</p>
                  </div>
                </div>

                <div className="absolute right-0 top-[56%] w-44 rounded-2xl border border-gray-100 bg-white p-3 shadow-md">
                  <p className="text-[10px] font-semibold text-gray-500">Admission check</p>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className="text-gray-700">Accounting</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">Likely</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-gray-700">Economics</span>
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 font-bold text-amber-700">Close</span>
                  </div>
                </div>

                <div className="absolute bottom-[3%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#FFEDB1] px-4 py-2 shadow-sm">
                  <Check className="h-3.5 w-3.5 text-[#014751]" />
                  <span className="whitespace-nowrap text-xs font-semibold text-[#014751]">Focus on quadratic equations today</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <style jsx global>{`
          .logo3d {
            transform-style: preserve-3d;
            animation: logo3d-spin 14s linear infinite;
          }
          .logo3d > div {
            backface-visibility: visible;
          }
          @keyframes logo3d-spin {
            from { transform: rotateX(8deg) rotateY(0deg); }
            to { transform: rotateX(8deg) rotateY(360deg); }
          }
          @media (prefers-reduced-motion: reduce) {
            .logo3d { animation: none; transform: rotateX(8deg) rotateY(-20deg); }
          }
        `}</style>

        {/* Quick facts */}
        <section className="border-b border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: institutionCount !== null ? `${institutionCount.toLocaleString()}+` : "—", label: "Nigerian institutions listed" },
              { value: "WAEC · NECO · JAMB", label: "Exam preparation" },
              { value: "5 languages", label: "In the app" },
              { value: "Free", label: "To get started" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-bold text-[#014751]">{s.value}</p>
                <p className="mt-1 text-sm text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The problem */}
        <section data-suni-section="problem" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...reveal}>
              <p className="text-sm font-semibold text-[#014751] mb-3">Why SabiDub</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">School shouldn&apos;t be guesswork</h2>
              <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                Picking the wrong subjects, missing a requirement or not knowing the cut-off mark can cost you a whole year.
                SabiDub puts the information in one place and tells you what to do next.
              </p>
            </motion.div>
            <motion.ul {...reveal} className="space-y-4">
              {[
                { before: "Not sure your subjects fit your course?", after: "Check your subject combination in seconds." },
                { before: "Don't know if your score is enough?", after: "Compare it with real cut-off marks." },
                { before: "Studying everything and still failing some topics?", after: "Practise only the topics you keep missing." },
              ].map((r) => (
                <li key={r.before} className="rounded-2xl border border-gray-200 p-5 sm:p-6">
                  <p className="text-gray-500">{r.before}</p>
                  <p className="mt-1.5 flex items-start gap-2 font-semibold text-gray-900">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#014751]" /> {r.after}
                  </p>
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* Who it's for */}
        <section data-suni-section="whatwedo" className="py-20 sm:py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Who it's for"
              title="One platform for every stage of your education"
              text="Choose where you are today. SabiDub grows with you from secondary school to NYSC."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {audiences.map((a, i) => {
                const Icon = a.icon;
                const external = a.href.startsWith("http");
                return (
                  <motion.a
                    key={a.title}
                    href={a.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...reveal}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 hover:ring-[#014751]/40 hover:shadow-xl transition-all"
                  >
                    <div className="relative aspect-[16/10] bg-gray-100">
                      <Image src={a.image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute left-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#014751] shadow">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-bold">{a.title}</h3>
                      <p className="mt-2 text-sm text-gray-600 leading-relaxed">{a.text}</p>
                      <ul className="mt-4 space-y-2 flex-1">
                        {a.points.map((p) => (
                          <li key={p} className="flex items-start gap-2 text-sm text-gray-700">
                            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#014751]" /> {p}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751] group-hover:gap-2.5 transition-all">
                        {a.cta} <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section data-suni-section="secondary" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading eyebrow="How it works" title="Start in three simple steps" />
              <ol className="relative space-y-8 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-gray-200">
                {steps.map((s, i) => (
                  <motion.li key={s.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.08 }} className="relative flex gap-5">
                    <span className="relative z-10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#014751] text-sm font-bold text-white ring-4 ring-white">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-bold">{s.title}</h3>
                      <p className="mt-1 text-gray-600 leading-relaxed">{s.text}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
              <button
                onClick={() => setIsGetStartedOpen(true)}
                className="mt-10 inline-flex items-center gap-2 rounded-lg bg-[#014751] px-6 py-3 font-semibold text-white hover:bg-[#013a42] transition-colors"
              >
                Create your free account <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <motion.div {...reveal} className="relative aspect-square overflow-hidden rounded-3xl bg-gray-100">
              <Image src="/images/IMG_5562.JPG" alt="Students using SabiDub in class" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[30%_50%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-md backdrop-blur">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#014751] text-white">
                  <Check className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Real students, real practice</p>
                  <p className="text-xs text-gray-500">SabiDub learners preparing together</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section data-suni-section="tertiary" className="py-20 sm:py-24 bg-[#012a30] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 sm:mb-14 max-w-2xl">
              <p className="text-sm font-semibold text-[#AFF8C8] mb-3">What you get</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything you need to study and stay organised</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 hover:bg-white/[0.07] transition-colors">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#AFF8C8]/10 text-[#AFF8C8]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm text-white/65 leading-relaxed">{f.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* NYSC and schools */}
        <section data-suni-section="yearbook" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
            {[
              {
                eyebrow: "For corps members",
                title: "Your NYSC year, organised",
                text: "Create your digital corps profile, appear in your platoon yearbook, and find corpers on the same route to share the trip to camp.",
                image: "/images/digital-nysc.jpg",
                primary: { label: "Create your NYSC profile", href: "/nysc" },
                secondary: null as null | { label: string; href: string },
                suni: undefined as string | undefined,
              },
              {
                eyebrow: "For schools",
                title: "Run your school from one dashboard",
                text: "Keep student records, publish results, plan timetables and run secure elections. Your students get everything on their phones.",
                image: "/images/school-image.jpg",
                primary: { label: "Sign in as a school", href: "https://portal.sabidub.com/auth/school/signin" },
                secondary: { label: "Talk to our team", href: "/contact" },
                suni: "schooltools",
              },
            ].map((c) => {
              const external = c.primary.href.startsWith("http");
              return (
                <motion.div
                  key={c.title}
                  {...reveal}
                  data-suni-section={c.suni}
                  className="relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-3xl bg-gray-900 p-7 sm:p-10 text-white"
                >
                  <Image src={c.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/0" />
                  <div className="relative">
                    <p className="text-sm font-semibold text-[#AFF8C8]">{c.eyebrow}</p>
                    <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">{c.title}</h2>
                    <p className="mt-3 max-w-md text-white/80 leading-relaxed">{c.text}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={c.primary.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-semibold text-gray-900 hover:bg-[#AFF8C8] transition-colors"
                      >
                        {c.primary.label} <ArrowRight className="h-4 w-4" />
                      </a>
                      {c.secondary && (
                        <Link href={c.secondary.href} className="inline-flex items-center rounded-lg border border-white/30 px-5 py-2.5 font-semibold hover:bg-white/10 transition-colors">
                          {c.secondary.label}
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* On campus */}
        <section data-suni-section="partners" className="py-20 sm:py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
            <motion.div {...reveal}>
              <p className="text-sm font-semibold text-[#014751] mb-3">On campus</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">Built with students, not just for them</h2>
              <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                Our ambassadors run outreach, share handouts and help classmates get started in schools across Nigeria.
                Want to lead SabiDub on your campus?
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/ambassador"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#014751] px-6 py-3 font-semibold text-white hover:bg-[#013a42] transition-colors"
                >
                  Become an ambassador <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-900 hover:border-gray-400 transition-colors"
                >
                  About SabiDub
                </Link>
              </div>
            </motion.div>
            <motion.div {...reveal} className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 h-[360px] sm:h-[440px]">
              <div className="relative row-span-2 overflow-hidden rounded-2xl bg-gray-200">
                <Image src="/images/IMG_5569.JPG" alt="SabiDub team at a campus event" fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-gray-200">
                <Image src="/images/IMG_5599.JPG" alt="Students at a SabiDub outreach" fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-gray-200">
                <Image src="/images/IMG_5713.JPG" alt="SabiDub ambassadors" fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
              </div>
            </motion.div>
          </div>
        </section>
        {/* Blog */}
        <section data-suni-section="community" className="py-20 sm:py-24 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-semibold text-[#014751] mb-3">From the blog</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Guides and tips for students</h2>
              </div>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751] hover:gap-2.5 transition-all">
                See all articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {loadingPosts ? (
              <div className="grid md:grid-cols-3 gap-6">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-80 rounded-2xl bg-gray-200/70 animate-pulse" />
                ))}
              </div>
            ) : featuredPosts.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6">
                {featuredPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <div className="relative aspect-[16/10] bg-gray-100">
                      <Image
                        src={post.image || "/images/background.jpg"}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-semibold text-[#014751]">
                        {post.category || "Featured"}
                        {post.readingTime ? <span className="text-gray-400 font-normal"> · {post.readingTime}</span> : null}
                      </p>
                      <h3 className="mt-2 text-lg font-bold leading-snug line-clamp-2 group-hover:text-[#014751] transition-colors">{post.title}</h3>
                      {post.excerpt && <p className="mt-2 text-sm text-gray-600 line-clamp-3">{post.excerpt}</p>}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-gray-200 py-16 text-center text-gray-500">
                No articles yet. Check back soon.
              </div>
            )}
          </div>
        </section>

        {/* FAQ + CTA */}
        <section data-suni-section="cta" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-[#014751] mb-3">Questions</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Frequently asked questions</h2>
              <p className="mt-4 text-gray-600">
                Can&apos;t find what you need? Email{" "}
                <a href="mailto:support@sabidub.com" className="font-semibold text-[#014751] hover:underline">
                  support@sabidub.com
                </a>{" "}
                or visit the{" "}
                <Link href="/help" className="font-semibold text-[#014751] hover:underline">
                  help centre
                </Link>
                .
              </p>
            </div>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q}>
                    <button
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      onClick={() => setOpenFaq(open ? -1 : i)}
                      aria-expanded={open}
                    >
                      <span className="font-semibold text-gray-900">{f.q}</span>
                      <ChevronDown className={`h-5 w-5 flex-shrink-0 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && <p className="pb-5 -mt-1 text-gray-600 leading-relaxed">{f.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
            <div className="relative overflow-hidden rounded-3xl bg-[#014751] text-white">
              <div className="grid lg:grid-cols-[1.2fr_0.8fr] items-center">
                <div className="px-6 py-12 sm:px-12 sm:py-16">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Your future starts today</h2>
                  <p className="mt-4 text-lg text-white/75 max-w-lg">
                    Download SabiDub on your phone or use it on the web. It&apos;s free to start.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://play.google.com/store/apps/details?id=com.difinito.digital.sabidub.i"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 rounded-xl bg-black px-5 py-3 hover:bg-gray-900 transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
                        <path fill="#34A853" d="M3.6 1.8 13.5 12l-9.9 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
                        <path fill="#FBBC04" d="m17 8.4-3.5 3.6L17 15.6l4-2.3c.9-.5.9-1.9 0-2.4Z" />
                        <path fill="#4285F4" d="M13.5 12 3.6 22.2c.3.2.8.2 1.2 0L17 15.6Z" />
                        <path fill="#EA4335" d="M4.8 1.8c-.4-.2-.9-.2-1.2 0L13.5 12 17 8.4Z" />
                      </svg>
                      <span className="text-left leading-tight">
                        <span className="block text-[10px] text-white/70">Get it on</span>
                        <span className="block font-semibold">Google Play</span>
                      </span>
                    </a>
                    <button
                      onClick={() => setIsGetStartedOpen(true)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#AFF8C8] px-6 py-3 font-semibold text-[#012a30] hover:bg-white transition-colors"
                    >
                      Use it on the web <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="relative px-6 pb-10 sm:px-12 lg:py-10 lg:pl-0 lg:pr-10">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {nyscFaces.length > 0
                      ? nyscFaces.map((f, i) => (
                          <div
                            key={f.id}
                            className={`relative aspect-[3/4] overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 ${i % 3 === 1 ? "translate-y-4" : ""}`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={f.photo} alt={f.name} loading="lazy" className="h-full w-full object-cover" />
                          </div>
                        ))
                      : [0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className={`aspect-[3/4] animate-pulse rounded-2xl bg-white/10 ring-1 ring-white/10 ${i % 3 === 1 ? "translate-y-4" : ""}`}
                          />
                        ))}
                  </div>
                  {nyscFaces.length > 0 && (
                    <Link href="/nysc" className="mt-8 inline-flex items-center gap-1 text-sm text-white/70 hover:text-white">
                      Corps members already in the SabiDub yearbook <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer showAppDownload={false} />

        {/* Get started dialog */}
        <AnimatePresence>
          {isGetStartedOpen && (
            <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="get-started-title">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsGetStartedOpen(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ y: "100%", opacity: 0.5 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "100%", opacity: 0.5 }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="relative z-10 w-full max-w-2xl rounded-t-3xl sm:rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 id="get-started-title" className="text-2xl font-bold">Get started with SabiDub</h2>
                    <p className="mt-1 text-gray-500">Choose the option that describes you.</p>
                  </div>
                  <button
                    onClick={() => setIsGetStartedOpen(false)}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <a
                    href="https://student.portal.sabidub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-2xl border border-gray-200 p-6 hover:border-[#014751] hover:shadow-md transition-all"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F5EC] text-[#014751]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold">Student or NYSC corps member</h3>
                    <p className="mt-1.5 flex-1 text-sm text-gray-600 leading-relaxed">
                      For secondary school, JAMB and university students, and corps members. Practice questions, admission checker, NYSC yearbook and travel pods.
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751]">
                      Sign up or sign in <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </a>

                  <div className="flex flex-col rounded-2xl border border-gray-200 p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                      <School className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold">School or teacher</h3>
                    <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                      For school owners, principals and teachers. Pick what you want to do:
                    </p>
                    <div className="mt-4 flex flex-col gap-2">
                      {[
                        { href: "https://portal.sabidub.com/auth/school/signup", label: "Register a new school", hint: "First time? Add your school" },
                        { href: "https://portal.sabidub.com/auth/school/signin", label: "School admin sign in", hint: "Your school already has an account" },
                        { href: "https://portal.sabidub.com/auth/staff/signin", label: "Teacher or staff sign in", hint: "Use the Staff ID your school gave you" },
                      ].map((o) => (
                        <a
                          key={o.href}
                          href={o.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 rounded-xl border border-gray-200 px-4 py-2.5 hover:border-[#014751] hover:bg-[#F2FAF5] transition-colors"
                        >
                          <span>
                            <span className="block text-sm font-semibold text-[#014751]">{o.label}</span>
                            <span className="block text-xs text-gray-500">{o.hint}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#014751] group-hover:translate-x-0.5 transition-transform" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-center text-sm text-gray-500">
                  Prefer the app?{" "}
                  <a
                    href="#download-app"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsGetStartedOpen(false);
                      document.getElementById("download-app")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="font-semibold text-[#014751] hover:underline"
                  >
                    Download it here
                  </a>
                </p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
