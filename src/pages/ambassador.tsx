import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardList,
  Megaphone,
  Sparkles,
  Users,
  Vote,
  Wallet,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PORTAL = "https://portal.sabidub.com";
const APPLY = `${PORTAL}/ambassador/join`;
const SIGN_IN = `${PORTAL}/ambassador/login`;

const AREAS = [
  { title: "Campus outreach", img: "/images/campus-outreach.png" },
  { title: "Academic support", img: "/images/academic-support.png" },
  { title: "Digital learning", img: "/images/digital-evolution.png" },
  { title: "Student advocacy", img: "/images/student-advocacy.png" },
  { title: "Community", img: "/images/community-build.png" },
];

const ROLE = [
  {
    icon: Megaphone,
    title: "Advocacy",
    body: "Introduce SabiDub to students on your campus and help them get the most from it.",
  },
  {
    icon: Users,
    title: "Leadership",
    body: "Run workshops, coordinate outreach and build a strong study community in your department.",
  },
  {
    icon: Sparkles,
    title: "Impact",
    body: "Share what students need so we can improve SabiDub for your campus and others.",
  },
];

const TOOLS = [
  { icon: ClipboardList, title: "Tasks", body: "Get assignments, submit proof and track approvals." },
  { icon: Wallet, title: "Payroll", body: "See your payments and merit points in one place." },
  { icon: CalendarDays, title: "Calendar", body: "Keep your school's academic session and dates current." },
  { icon: Vote, title: "Elections", body: "Run and follow student elections from the portal." },
  { icon: BookOpen, title: "Resources", body: "Upload handouts and past questions for your department." },
  { icon: Users, title: "Referrals", body: "Bring students on board and see who joined through you." },
];

const STEPS = [
  {
    title: "Apply",
    body: "Submit your profile and institution details. Our team reviews every application.",
  },
  {
    title: "Account activation",
    body: "Once approved, your SabiDub account is upgraded and you get your Ambassador ID and dashboard access by email.",
  },
  {
    title: "Lead your hub",
    body: "Focus on your faculty and department: organise workshops, run outreach and support students.",
  },
  {
    title: "Earn and grow",
    body: "Complete tasks to earn merit points and monthly pay as your work is approved.",
  },
];

export default function AmbassadorInfo() {
  return (
    <>
      <Head>
        <title>SabiDub Ambassador Programme | Lead on your campus</title>
        <meta
          name="description"
          content="Become a SabiDub Campus Ambassador. Lead outreach on your campus, support students and earn as you grow."
        />
      </Head>
      <main className="min-h-screen bg-[#FAFAF7] text-gray-900 selection:bg-[#014751] selection:text-white">
        <Navbar />

        {/* Hero */}
        <section className="pt-28 sm:pt-36 pb-12 sm:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#014751]/5 border border-[#014751]/10 px-3 py-1 text-xs font-semibold text-[#014751]">
                <Megaphone className="w-3.5 h-3.5" /> Campus Ambassador Programme
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
                Lead SabiDub <span className="text-[#014751]">on your campus.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
                Help students on your campus learn better, build a community around your department, and earn while
                you do it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={APPLY}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#014751] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#013a42] transition-colors"
                >
                  Apply now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={SIGN_IN}
                  className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 hover:border-gray-300 transition-colors"
                >
                  Ambassador sign in
                </Link>
                <a
                  href="#guidelines"
                  className="inline-flex items-center px-3 py-3.5 text-sm font-semibold text-[#014751] hover:underline"
                >
                  Read the guidelines
                </a>
              </div>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {AREAS.map((card, i) => (
                <div
                  key={card.title}
                  className={`relative aspect-[3/4] rounded-3xl overflow-hidden border border-gray-200 ${
                    i === 4 ? "hidden lg:block" : ""
                  }`}
                >
                  <Image
                    src={card.img}
                    alt={card.title}
                    fill
                    priority={i < 2}
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-sm font-semibold text-white">{card.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Role */}
        <section className="py-16 sm:py-24 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#014751]">Your role</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">Lead with purpose</h2>
              <p className="mt-3 text-gray-600">Ambassadors are the link between SabiDub and the students on their campus.</p>
            </div>
            <div className="mt-12 grid md:grid-cols-3 gap-4">
              {ROLE.map(({ icon: Icon, title, body }, i) => (
                <div
                  key={title}
                  className={`rounded-2xl p-6 sm:p-8 ${
                    i === 1 ? "bg-[#014751] text-white" : "border border-gray-200 bg-[#FAFAF7]"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      i === 1 ? "bg-[#FFEDB1] text-[#014751]" : "bg-[#014751] text-white"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${i === 1 ? "text-white/75" : "text-gray-600"}`}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#014751]">Your dashboard</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">Everything you need to run your hub</h2>
            </div>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TOOLS.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFEDB1] text-[#014751]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guidelines */}
        <section id="guidelines" className="scroll-mt-24 py-16 sm:py-24 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#014751]">Guidelines</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">How the programme works</h2>
            </div>
            <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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

        {/* CTA */}
        <section className="py-20 sm:py-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#014751] px-6 py-14 sm:px-16 sm:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Ready to lead on your campus?
              </h2>
              <p className="mt-4 text-white/70 max-w-xl mx-auto">
                Apply today. We review every application and reply by email.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href={APPLY}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFEDB1] px-6 py-3.5 text-sm font-semibold text-[#014751] hover:bg-[#ffe594] transition-colors"
                >
                  Apply now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={SIGN_IN}
                  className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Ambassador sign in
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
