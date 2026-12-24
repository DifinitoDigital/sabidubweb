import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Compass, HeartHandshake, Lightbulb, Sparkles, Target, Telescope } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

const values = [
  { icon: HeartHandshake, title: "Inclusion", text: "Every student deserves good tools, wherever they live and whatever they can pay." },
  { icon: Lightbulb, title: "Innovation", text: "We build simple technology that solves real problems in Nigerian schools." },
  { icon: Target, title: "Excellence", text: "We hold our content and our product to a high standard, because students rely on it." },
  { icon: Sparkles, title: "Empowerment", text: "We give students the information to make their own good decisions." },
];

const facts = [
  { label: "Founded", value: "30 March 2026" },
  { label: "Based in", value: "Nigeria" },
  { label: "Serving", value: "Secondary, university and NYSC" },
  { label: "Goal by 2030", value: "1 million learners" },
];

export default function About() {
  return (
    <>
      <Head>
        <title>About SabiDub | Our mission and team</title>
        <meta
          name="description"
          content="SabiDub helps Nigerian students move from secondary school to university and beyond. Learn about our mission, vision, values and founder."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-white text-gray-900">
        <Navbar />

        {/* Hero */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
              <p className="text-sm font-semibold text-[#014751] mb-3">About us</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
                Helping every Nigerian student take the next step
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
                SabiDub bridges the gap between secondary school and university. We give students clear information,
                good practice material and the tools to stay organised, so fewer people lose a year to guesswork.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-12 grid grid-cols-6 grid-rows-2 gap-3 sm:gap-4 h-[320px] sm:h-[460px]"
            >
              <div className="relative col-span-4 row-span-2 overflow-hidden rounded-3xl bg-gray-100">
                <Image src="/images/IMG_5599.JPG" alt="Students at a SabiDub outreach event" fill priority sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" />
              </div>
              <div className="relative col-span-2 overflow-hidden rounded-3xl bg-gray-100">
                <Image src="/images/IMG_5562.JPG" alt="Students learning together" fill sizes="33vw" className="object-cover" />
              </div>
              <div className="relative col-span-2 overflow-hidden rounded-3xl bg-gray-100">
                <Image src="/images/IMG_5569.JPG" alt="The SabiDub team on campus" fill sizes="33vw" className="object-cover" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Facts */}
        <section className="border-y border-gray-100 bg-gray-50">
          <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-gray-500">{f.label}</dt>
                <dd className="mt-1 text-lg sm:text-xl font-bold text-[#014751]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Story */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div {...reveal}>
              <p className="text-sm font-semibold text-[#014751] mb-3">Our story</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">Built for the Nigerian classroom</h2>
            </motion.div>
            <motion.div {...reveal} className="space-y-5 text-lg text-gray-600 leading-relaxed">
              <p>
                At SabiDub, we believe every Nigerian student deserves access to world-class education. Too many students
                pick the wrong subjects, miss an admission requirement or arrive at university unprepared.
              </p>
              <p>
                Our platform brings together exam practice, admission information and campus tools that follow the
                Nigerian curriculum, so students know where they stand and what to do next.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission and vision */}
        <section className="pb-20 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-5">
            <motion.div {...reveal} className="rounded-3xl bg-[#014751] p-8 sm:p-10 text-white">
              <Compass className="h-8 w-8 text-[#AFF8C8]" />
              <h3 className="mt-6 text-2xl font-bold">Our mission</h3>
              <p className="mt-4 text-lg text-white/80 leading-relaxed">
                To make quality education in Nigeria accessible, affordable and complete, so every student can reach
                their full potential, whatever their background.
              </p>
            </motion.div>
            <motion.div {...reveal} className="rounded-3xl bg-gray-50 p-8 sm:p-10 ring-1 ring-gray-100">
              <Telescope className="h-8 w-8 text-[#014751]" />
              <h3 className="mt-6 text-2xl font-bold">Our vision</h3>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                To become Nigeria&apos;s leading education platform, creating a generation of confident students ready for
                higher education and beyond. By 2030, we aim to reach over 1 million learners.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 sm:py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#014751] mb-3">What we stand for</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Our values</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div key={v.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.06 }} className="rounded-2xl bg-white p-6 ring-1 ring-gray-200">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F5EC] text-[#014751]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{v.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
            <motion.div {...reveal} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gray-100">
              <Image src="/images/founder.png" alt="Hamman Dlama Kwaji, founder and CEO of SabiDub" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-top" />
            </motion.div>
            <motion.div {...reveal}>
              <p className="text-sm font-semibold text-[#014751] mb-3">Founder and CEO</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Hamman Dlama Kwaji</h2>
              <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                Hamman is dedicated to transforming education in Nigeria. He combines technical expertise with a passion
                for student success to close the gap between secondary and tertiary learning.
              </p>
              <blockquote className="mt-8 border-l-4 border-[#014751] pl-5 text-lg italic text-gray-800">
                &ldquo;Growth is not just about numbers; it&apos;s about the depth of impact on every individual student.&rdquo;
              </blockquote>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#012a30] px-6 py-12 sm:px-12 sm:py-14 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Join us</h2>
                <p className="mt-2 text-white/75 max-w-xl">Start learning with SabiDub, or help bring it to your campus as an ambassador.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://student.portal.sabidub.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#AFF8C8] px-6 py-3 font-semibold text-[#012a30] hover:bg-white transition-colors"
                >
                  Get started free <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/ambassador" className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3 font-semibold hover:bg-white/10 transition-colors">
                  Become an ambassador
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
