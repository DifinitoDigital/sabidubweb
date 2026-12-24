import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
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
    href: "/admission-checker",
    cta: "Check your admission chances",
  },
  {
    icon: GraduationCap,
    title: "University and polytechnic students",
    text: "Course materials, handouts, quizzes and campus life in one place, from your first semester to graduation.",
    points: ["Handouts and past questions for your courses", "Department and faculty hubs", "Campus elections and study circles"],
    href: "https://student.portal.sabidub.com/signin",
    cta: "Open the student portal",
  },
  {
    icon: Medal,
    title: "NYSC corps members",
    text: "Your digital corps profile, platoon yearbook and travel pods to share the trip to camp with other corpers.",
    points: ["Digital yearbook and passport", "Find corpers on the same route", "Platoon budgets and updates"],
    href: "/nysc",
    cta: "Create your NYSC profile",
  },
  {
    icon: School,
    title: "Schools and administrators",
    text: "Manage student records, results, timetables and elections from one dashboard your staff can learn in an afternoon.",
    points: ["Student records and results", "Timetables and academic calendar", "Secure school elections"],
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

const partners = [
  {
    logo: "/images/difinito.png",
    name: "Difinito",
    quote: "SabiDub is a visionary platform that bridges the gap for Nigerian students. We are proud to support their efforts in enhancing educational accessibility.",
    photo: "/images/founder.jpg",
    person: "Hamman Dlama",
    role: "Founder",
  },
  {
    name: "Dr. Oghogho Garrick",
    quote: "Providing structural transformation by sponsoring 10,000 students in Edo State. Committed to restoring hope and empowering the next generation through SabiDub.",
    photo: "/images/taiye-garrick.jpeg",
    person: "Dr. Oghogho Taiye Garrick (PhD)",
    role: "Strategic partner",
  },
  {
    logo: "/images/thevoice2u.png",
    name: "Voice2u",
    quote: "The future of education is digital. SabiDub is at the forefront of this change, and we are excited to be part of their journey in transforming student lives.",
    photo: "/images/one-one-alt.png",
    person: "Voice2u",
    role: "CEO",
  },
  {
    logo: "/images/facesta.png",
    name: "Facesta",
    quote: "SabiDub is redefining how students prepare for their future. We are proud to be part of this transformation in the Nigerian educational ecosystem.",
    photo: "/images/jnr.jpg",
    person: "Facesta",
    role: "CEO & Founder",
  },
  {
    logo: "/images/melab.png",
    name: "MELAB",
    quote: "The innovation SabiDub brings to the table is exactly what the education sector needs. Their commitment to student success is unparalleled.",
    photo: "/images/abafoni.jpg",
    person: "Abafoni Jesse Jackson",
    role: "Founder/CEO",
  },
  {
    name: "Venndoor",
    quote: "SabiDub's ecosystem is perfectly positioned to capture the next wave of digital transformation in African education. We believe in their vision.",
    photo: "/images/IMG_5562.JPG",
    person: "Ijeaku Valentine Kelechi",
    role: "Founder/CEO",
  },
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
      <Head>
        <title>SabiDub | Study smarter for WAEC, JAMB and university</title>
        <meta
          name="description"
          content="SabiDub helps Nigerian students prepare for WAEC, NECO and JAMB, check admission chances, and stay organised at university and NYSC. Schools manage records, results and elections in one place."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-white text-gray-900">
        <Navbar />

        {/* Hero */}
        <section data-suni-section="intro" className="relative overflow-hidden bg-[#012a30]">
          <div className="absolute inset-0">
            <Image src="/images/IMG_5609.JPG" alt="" fill priority className="object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#012a30]/90 via-[#012a30]/70 to-[#012a30]" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 pb-20 sm:pb-28">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80 mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#AFF8C8]" />
                  For students, corps members and schools in Nigeria
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08]">
                  Pass your exams.
                  <br />
                  Get into the right school.
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed max-w-xl">
                  SabiDub helps you prepare for WAEC, NECO and JAMB, check your admission chances, and stay on top of
                  university life — all in one free app.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setIsGetStartedOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#AFF8C8] px-6 py-3.5 font-semibold text-[#012a30] hover:bg-white transition-colors"
                  >
                    Get started free <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    href="/admission-checker"
                    className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    Check admission chances
                  </Link>
                </div>

                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                  {["Free to start", "Works on phone and web", "English, Hausa, Igbo, Yoruba, Arabic"].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#AFF8C8]" /> {t}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Product preview */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative"
              >
                <div className="rounded-2xl bg-white p-6 sm:p-7 shadow-2xl ring-1 ring-black/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Today&apos;s practice</p>
                      <p className="text-xl font-bold text-gray-900">Mathematics · JAMB</p>
                    </div>
                    <span className="rounded-full bg-[#E6F5EC] px-3 py-1 text-xs font-semibold text-[#014751]">10 questions</span>
                  </div>

                  <div className="mt-6 space-y-3">
                    {[
                      { topic: "Quadratic equations", score: 45, weak: true },
                      { topic: "Indices and logarithms", score: 62, weak: true },
                      { topic: "Statistics", score: 81, weak: false },
                    ].map((t) => (
                      <div key={t.topic}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-medium text-gray-800">{t.topic}</span>
                          <span className={t.weak ? "text-amber-600 font-semibold" : "text-emerald-600 font-semibold"}>{t.score}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-gray-100">
                          <div
                            className={`h-2 rounded-full ${t.weak ? "bg-amber-400" : "bg-emerald-500"}`}
                            style={{ width: `${t.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-xl bg-gray-50 p-4">
                    <p className="text-sm font-semibold text-gray-900">Focus on quadratic equations today</p>
                    <p className="mt-1 text-sm text-gray-600">You missed 6 of the last 10. Five short questions will help.</p>
                  </div>

                  <button
                    onClick={() => setIsGetStartedOpen(true)}
                    className="mt-5 w-full rounded-lg bg-[#014751] py-3 text-sm font-semibold text-white hover:bg-[#013a42] transition-colors"
                  >
                    Start practising
                  </button>
                </div>
                <p className="mt-3 text-center text-xs text-white/50">Example of a daily practice plan in the app</p>
              </motion.div>
            </div>
          </div>
        </section>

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
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <motion.div {...reveal}>
              <p className="text-sm font-semibold text-[#014751] mb-3">Why SabiDub</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">School shouldn&apos;t be guesswork</h2>
              <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                Picking the wrong subjects, missing a requirement or not knowing the cut-off mark can cost you a year.
                SabiDub puts the information in one place and shows you what to do next.
              </p>
            </motion.div>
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
            <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
              {audiences.map((a, i) => {
                const Icon = a.icon;
                const external = a.href.startsWith("http");
                return (
                  <motion.div
                    key={a.title}
                    {...reveal}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="flex flex-col rounded-2xl bg-white p-6 sm:p-8 ring-1 ring-gray-200 hover:ring-[#014751]/40 hover:shadow-lg transition-all"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F5EC] text-[#014751]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold">{a.title}</h3>
                    <p className="mt-2 text-gray-600 leading-relaxed">{a.text}</p>
                    <ul className="mt-5 space-y-2 flex-1">
                      {a.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-gray-700">
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#014751]" /> {p}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={a.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751] hover:gap-2.5 transition-all"
                    >
                      {a.cta} <ArrowRight className="h-4 w-4" />
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section data-suni-section="secondary" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="How it works" title="Start in three simple steps" center />
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <motion.div key={s.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.08 }} className="relative rounded-2xl border border-gray-200 p-7">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#014751] text-sm font-bold text-white">{i + 1}</span>
                  <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{s.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section data-suni-section="tertiary" className="py-20 sm:py-24 bg-[#012a30] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 sm:mb-14 max-w-2xl">
              <p className="text-sm font-semibold text-[#AFF8C8] mb-3">What you get</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything you need to study and stay organised</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="bg-[#012a30] p-6 sm:p-7">
                    <Icon className="h-6 w-6 text-[#AFF8C8]" />
                    <h3 className="mt-4 font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm text-white/65 leading-relaxed">{f.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* NYSC highlight */}
        <section data-suni-section="yearbook" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div {...reveal} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
              <Image src="/images/digital-nysc.jpg" alt="NYSC corps members" fill className="object-cover" />
            </motion.div>
            <motion.div {...reveal}>
              <p className="text-sm font-semibold text-[#014751] mb-3">For corps members</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Your NYSC year, organised</h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Create your digital corps profile, appear in your platoon yearbook, and find corpers travelling the same
                route so you can share the trip to camp and back home safely.
              </p>
              <ul className="mt-6 space-y-3">
                {["Digital passport and yearbook page", "Travel pods: move to camp together and split the fare", "Platoon budgets and announcements"].map((p) => (
                  <li key={p} className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#014751]" /> {p}
                  </li>
                ))}
              </ul>
              <Link
                href="/nysc"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#014751] px-6 py-3 font-semibold text-white hover:bg-[#013a42] transition-colors"
              >
                Create your NYSC profile <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Schools */}
        <section data-suni-section="schooltools" className="py-20 sm:py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div {...reveal} className="order-2 lg:order-1">
              <p className="text-sm font-semibold text-[#014751] mb-3">For schools</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Run your school from one dashboard</h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Keep student records, publish results, plan timetables and run secure elections. Your students get
                everything on their phones.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://portal.sabidub.com/auth/school/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#014751] px-6 py-3 font-semibold text-white hover:bg-[#013a42] transition-colors"
                >
                  Sign in as a school <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-900 hover:border-gray-400 transition-colors"
                >
                  Talk to our team
                </Link>
              </div>
              <p className="mt-6 text-sm text-gray-500">
                Want to represent SabiDub on your campus?{" "}
                <Link href="/ambassador" className="font-semibold text-[#014751] hover:underline">
                  Become an ambassador
                </Link>
              </p>
            </motion.div>
            <motion.div {...reveal} className="order-1 lg:order-2 relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
              <Image src="/images/school-image.jpg" alt="Students in a classroom" fill className="object-cover" />
            </motion.div>
          </div>
        </section>

        {/* Partners */}
        <section data-suni-section="partners" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Partners"
              title="Supported by people who believe in Nigerian students"
              text="SabiDub is backed by education and technology partners who share our goal."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {partners.map((p) => (
                <motion.figure key={p.person} {...reveal} className="flex flex-col rounded-2xl bg-gray-50 p-6 sm:p-7 ring-1 ring-gray-100">
                  <div className="h-10 flex items-center">
                    {p.logo ? (
                      <Image src={p.logo} alt={p.name} width={120} height={40} className="h-8 w-auto object-contain" />
                    ) : (
                      <span className="text-xl font-bold tracking-tight">{p.name}</span>
                    )}
                  </div>
                  <blockquote className="mt-5 flex-1 text-gray-700 leading-relaxed">&ldquo;{p.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white ring-2 ring-white">
                      <Image src={p.photo} alt={p.person} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{p.person}</p>
                      <p className="text-xs text-gray-500">{p.role}</p>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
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
            <div className="rounded-3xl bg-[#014751] px-6 py-12 sm:px-12 sm:py-16 text-center text-white">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Your future starts today</h2>
              <p className="mt-4 text-lg text-white/75 max-w-xl mx-auto">
                Join students across Nigeria who use SabiDub to prepare for exams and plan their next step.
              </p>
              <button
                onClick={() => setIsGetStartedOpen(true)}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#AFF8C8] px-7 py-3.5 font-semibold text-[#012a30] hover:bg-white transition-colors"
              >
                Get started free <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <Footer />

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
                    <h3 className="mt-4 text-lg font-bold">Student or corps member</h3>
                    <p className="mt-1.5 flex-1 text-sm text-gray-600 leading-relaxed">
                      Practice questions, admission checker, NYSC yearbook and travel pods.
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751]">
                      Open student portal <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </a>

                  <a
                    href="https://portal.sabidub.com/auth/school/signin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-2xl border border-gray-200 p-6 hover:border-[#014751] hover:shadow-md transition-all"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                      <School className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold">School administrator</h3>
                    <p className="mt-1.5 flex-1 text-sm text-gray-600 leading-relaxed">
                      Student records, results, timetables and secure school elections.
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#014751]">
                      Open school portal <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </a>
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
