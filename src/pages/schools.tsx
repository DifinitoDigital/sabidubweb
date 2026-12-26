import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  FileText,
  GraduationCap,
  School,
  Trophy,
  UserCog,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PORTAL = "https://portal.sabidub.com";
const SIGN_UP = `${PORTAL}/auth/school/signup`;
const SIGN_IN = `${PORTAL}/auth/school/signin`;

const FEATURES = [
  {
    icon: Users,
    title: "Student records",
    body: "Every student in one list, with class, profile and practice history ready when you need it.",
  },
  {
    icon: UserCog,
    title: "Staff management",
    body: "Add teachers and admins, give each person the right role and keep their profiles up to date.",
  },
  {
    icon: BarChart3,
    title: "Exam analytics",
    body: "See scores by student and subject, spot weak areas early and track progress over time.",
  },
  {
    icon: FileText,
    title: "Printable reports",
    body: "Clean, one-click report sheets with subject scores, strengths and a space for teacher comments.",
  },
  {
    icon: CalendarDays,
    title: "Timetable",
    body: "Plan the school week and keep everyone working from the same schedule.",
  },
  {
    icon: Trophy,
    title: "School leaderboard",
    body: "Celebrate your top learners and see how your school ranks across SabiDub.",
  },
];

const GALLERY = [
  { title: "Student tracking", img: "/images/student-tracking.png" },
  { title: "Admin portal", img: "/images/admin-portal.png" },
  { title: "Secure records", img: "/images/secure-record.png" },
];

const STEPS = [
  {
    title: "Register your school",
    body: "Create your school account in a few minutes and get your School ID.",
  },
  {
    title: "Add staff and students",
    body: "Invite your team and bring your students onto the platform.",
  },
  {
    title: "Track and report",
    body: "Follow results as students practise, then print reports for parents.",
  },
];

export default function SchoolsInfo() {
  return (
    <>
      <Head>
        <title>SabiDub for Schools | Student, staff and exam management</title>
        <meta
          name="description"
          content="Manage students, staff, exams and reports in one place. SabiDub gives Nigerian schools clear analytics and printable report sheets."
        />
      </Head>
      <main className="min-h-screen bg-[#FAFAF7] text-gray-900 selection:bg-[#014751] selection:text-white">
        <Navbar />

        {/* Hero */}
        <section className="pt-28 sm:pt-36 pb-16 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#014751]/5 border border-[#014751]/10 px-3 py-1 text-xs font-semibold text-[#014751]">
                <GraduationCap className="w-3.5 h-3.5" /> SabiDub for Schools
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
                Run your school from <span className="text-[#014751]">one clear portal.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
                Students, staff, exams and report sheets in one place, built for Nigerian secondary and tertiary
                institutions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={SIGN_UP}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#014751] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#013a42] transition-colors"
                >
                  Register your school <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={SIGN_IN}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 hover:border-gray-300 transition-colors"
                >
                  Sign in
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                {["Exam analytics", "Printable reports", "Staff roles"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#014751]" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                <Image
                  src="/images/admin-portal.png"
                  alt="SabiDub school portal"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-5 sm:left-8 flex items-center gap-3 rounded-2xl bg-white border border-gray-200 px-4 py-3 shadow-md">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFEDB1] text-[#014751]">
                  <School className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Built for Nigerian schools</p>
                  <p className="text-xs text-gray-500">Secondary and tertiary</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 sm:py-24 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#014751]">What you get</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Everything your admin team needs
              </h2>
              <p className="mt-3 text-gray-600">
                No spreadsheets passed around and no guessing how a class is doing.
              </p>
            </div>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURES.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-gray-200 bg-[#FAFAF7] p-6 hover:border-[#014751]/30 hover:bg-white transition-colors"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#014751] text-white">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-3 gap-4">
              {GALLERY.map((card) => (
                <div key={card.title} className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gray-200">
                  <Image
                    src={card.img}
                    alt={card.title}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <p className="absolute bottom-5 left-5 text-white font-semibold">{card.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16 sm:py-24 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#014751]">How it works</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">Up and running in three steps</h2>
            </div>
            <ol className="mt-12 grid md:grid-cols-3 gap-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-gray-200 p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFEDB1] text-sm font-bold text-[#014751]">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Admission hub */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center rounded-3xl bg-[#FFEDB1] p-8 sm:p-12">
              <div>
                <p className="text-sm font-semibold text-[#014751]">For your final-year students</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
                  Admission guidance built in
                </h2>
                <p className="mt-4 text-gray-700 leading-relaxed">
                  Students can check what tertiary institutions require, practise past questions and see where they
                  stand before they apply.
                </p>
              </div>
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#014751]/10">
                <Image
                  src="/images/admission-hub.png"
                  alt="Admission hub"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 sm:pb-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#014751] px-6 py-14 sm:px-16 sm:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Bring your school onto SabiDub
              </h2>
              <p className="mt-4 text-white/70 max-w-xl mx-auto">
                Register in a few minutes, then add your staff and students.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href={SIGN_UP}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFEDB1] px-6 py-3.5 text-sm font-semibold text-[#014751] hover:bg-[#ffe594] transition-colors"
                >
                  Register your school <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={SIGN_IN}
                  className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
