"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Head from "next/head";
import { motion } from "framer-motion";
import axios from "axios";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import {
    AlertCircle,
    Calendar,
    Check,
    ChevronDown,
    Clock,
    Crown,
    Link2,
    Loader2,
    Share2,
    ShieldCheck,
    Users,
    Vote,
} from "lucide-react";

interface Candidate {
    rank: number;
    candidateId: string;
    name: string;
    profilePicture?: string | null;
    manifesto?: string | null;
    campaignSlogan?: string | null;
    voteCount: number;
    percentage: number;
    isWinner?: boolean;
}

interface ElectionResult {
    electionId: string;
    title: string;
    type?: string;
    status: string;
    institution?: string | null;
    institutionLogo?: string | null;
    department?: string | null;
    facultyName?: string | null;
    votingStartDate?: string | null;
    votingEndDate?: string | null;
    totalVotes: number;
    totalVoters: number;
    allowLiveResults?: boolean;
    winner?: { name: string; profilePicture?: string | null; voteCount: number; percentage: number } | null;
    results: Candidate[];
}

const STATUS: Record<string, { label: string; dot: string; pill: string; note: string }> = {
    UPCOMING: { label: "Upcoming", dot: "bg-sky-400", pill: "bg-sky-400/15 text-sky-100 ring-sky-300/30", note: "Voting has not opened yet. Results will show here once votes come in." },
    NOMINATION: { label: "Nominations open", dot: "bg-violet-400", pill: "bg-violet-400/15 text-violet-100 ring-violet-300/30", note: "Candidates are still being nominated. Voting has not started." },
    CAMPAIGNING: { label: "Campaigning", dot: "bg-indigo-400", pill: "bg-indigo-400/15 text-indigo-100 ring-indigo-300/30", note: "Candidates are campaigning. Voting opens soon." },
    VOTING: { label: "Live voting", dot: "bg-red-400 animate-pulse", pill: "bg-red-400/15 text-red-100 ring-red-300/30", note: "Voting is open. These numbers update every 30 seconds." },
    COUNTING: { label: "Counting votes", dot: "bg-amber-400 animate-pulse", pill: "bg-amber-400/15 text-amber-100 ring-amber-300/30", note: "Voting has closed and votes are being counted." },
    COMPLETED: { label: "Final results", dot: "bg-emerald-400", pill: "bg-emerald-400/15 text-emerald-100 ring-emerald-300/30", note: "Voting has closed. These are the final, verified results." },
    CANCELLED: { label: "Cancelled", dot: "bg-gray-400", pill: "bg-white/10 text-gray-200 ring-white/20", note: "This election was cancelled." },
};

const TYPE_LABELS: Record<string, string> = {
    DEPT_PRESIDENT: "Departmental president",
    FACULTY_PRESIDENT: "Faculty president",
    SUG_PRESIDENT: "SUG president",
    CLASS_REP: "Class representative",
};

const titleCase = (v: string) => v.replace(/_/g, " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase());

function formatDate(d: string) {
    return new Date(d).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });
}

function Avatar({ src, name, size = 56, ring = "" }: { src?: string | null; name: string; size?: number; ring?: string }) {
    const initials = name.split(" ").filter(Boolean).map((n) => n[0]).join("").slice(0, 2).toUpperCase();
    return (
        <div className={`shrink-0 overflow-hidden rounded-full ${ring}`} style={{ width: size, height: size }}>
            {src ? (
                <Image src={src} alt={name} width={size} height={size} className="h-full w-full object-cover" unoptimized />
            ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#014751] to-[#02707f] font-bold text-white" style={{ fontSize: size * 0.36 }}>
                    {initials}
                </div>
            )}
        </div>
    );
}

function CandidateRow({ c, leaderVotes, showVotes, index }: { c: Candidate; leaderVotes: number; showVotes: boolean; index: number }) {
    const [open, setOpen] = useState(false);
    const share = leaderVotes > 0 ? (c.voteCount / leaderVotes) * 100 : 0;
    const medal = ["bg-amber-400 text-amber-950", "bg-slate-300 text-slate-800", "bg-orange-300 text-orange-950"][c.rank - 1];

    return (
        <motion.li
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * index }}
            className={`rounded-2xl border bg-white p-4 sm:p-5 ${c.isWinner ? "border-amber-300 shadow-[0_8px_30px_-12px_rgba(245,158,11,0.45)]" : "border-gray-200/80"}`}
        >
            <div className="flex items-center gap-4">
                {showVotes && (
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${medal || "bg-gray-100 text-gray-500"}`}>{c.rank}</span>
                )}
                <Avatar src={c.profilePicture} name={c.name} size={52} />
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-base font-semibold text-gray-900 sm:text-lg">{c.name}</h3>
                        {c.isWinner && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                                <Crown className="h-3 w-3" /> Elected
                            </span>
                        )}
                    </div>
                    {c.campaignSlogan && <p className="mt-0.5 truncate text-sm italic text-gray-500">&ldquo;{c.campaignSlogan}&rdquo;</p>}
                </div>
                {showVotes && (
                    <div className="shrink-0 text-right">
                        <p className="text-xl font-bold tabular-nums text-gray-900 sm:text-2xl">{c.percentage}%</p>
                        <p className="text-xs tabular-nums text-gray-500">{c.voteCount.toLocaleString()} votes</p>
                    </div>
                )}
            </div>

            {showVotes && (
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${share}%` }}
                        transition={{ duration: 1.2, delay: 0.2 + index * 0.08, ease: "easeOut" }}
                        className={`h-full rounded-full ${c.isWinner || c.rank === 1 ? "bg-gradient-to-r from-amber-400 to-amber-500" : "bg-[#014751]"}`}
                    />
                </div>
            )}

            {c.manifesto && (
                <div className="mt-3">
                    <button
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#014751] hover:underline"
                        aria-expanded={open}
                    >
                        {open ? "Hide manifesto" : "Read manifesto"}
                        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && <p className="mt-2 whitespace-pre-line break-words rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-600">{c.manifesto}</p>}
                </div>
            )}
        </motion.li>
    );
}

export default function PublicElectionResultsPage() {
    const router = useRouter();
    const { id } = router.query;
    const [data, setData] = useState<ElectionResult | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

    const fetchResults = useCallback(async () => {
        if (!id) return;
        try {
            const res = await axios.get(`${BASE_URL}/elections/${id}/public-results`);
            setData(res.data);
            setError(null);
        } catch (err: any) {
            setError(err.response?.data?.message || "We couldn't load these results. Please try again later.");
        } finally {
            setLoading(false);
        }
    }, [id, BASE_URL]);

    useEffect(() => {
        fetchResults();
    }, [fetchResults]);

    // Refresh every 30 seconds while votes are still coming in.
    const isLive = data?.status === "VOTING" || data?.status === "COUNTING";
    useEffect(() => {
        if (!isLive) return;
        const t = setInterval(fetchResults, 30000);
        return () => clearInterval(t);
    }, [isLive, fetchResults]);

    function copyLink() {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    function share() {
        const url = window.location.href;
        if (typeof navigator.share === "function") {
            navigator.share({ title: data?.title || "Election results", text: `Results for ${data?.title} on SabiDub`, url }).catch(() => undefined);
        } else {
            copyLink();
        }
    }

    if (!id || loading) {
        return (
            <div className="flex min-h-screen flex-col bg-gray-50">
                <Navbar />
                <div className="flex flex-1 items-center justify-center pt-24">
                    <div className="space-y-3 text-center">
                        <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#014751]" />
                        <p className="text-sm text-gray-500">Loading results…</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="flex min-h-screen flex-col bg-gray-50">
                <Navbar />
                <div className="flex flex-1 items-center justify-center p-8 pt-32">
                    <div className="max-w-md space-y-4 rounded-3xl border border-gray-200 bg-white p-10 text-center">
                        <AlertCircle className="mx-auto h-12 w-12 text-red-400" />
                        <h2 className="text-2xl font-bold text-gray-900">Results not found</h2>
                        <p className="text-gray-500">{error || "These results aren't available, or the link is wrong."}</p>
                        <button onClick={() => router.push("/")} className="rounded-xl bg-[#014751] px-6 py-3 text-sm font-semibold text-white hover:bg-[#026372]">
                            Back to homepage
                        </button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const status = STATUS[data.status] || { label: titleCase(data.status), dot: "bg-gray-400", pill: "bg-white/10 text-gray-200 ring-white/20", note: "" };
    const results = data.results || [];
    const isCompleted = data.status === "COMPLETED";
    const hasVotes = data.totalVotes > 0;
    // Before voting there is nothing to rank, so candidates show as a plain list.
    const showVotes = hasVotes || isLive || isCompleted;
    const leaderVotes = results[0]?.voteCount || 0;
    const winner = isCompleted && hasVotes ? results.find((r) => r.isWinner) || results[0] : null;
    const typeLabel = data.type ? TYPE_LABELS[data.type] || titleCase(data.type) : "Election";
    const place = [data.department, data.facultyName].filter(Boolean).join(" · ");
    const endLabel = data.votingEndDate ? (isCompleted || new Date(data.votingEndDate) < new Date() ? "Closed" : "Closes") : null;

    return (
        <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
            <Head>
                <title>{`${data.title} results | ${data.institution || "SabiDub"} | SabiDub Elections`}</title>
                <meta name="description" content={`Results for ${data.title}${data.institution ? ` at ${data.institution}` : ""}. Secure and transparent student elections on SabiDub.`} />
            </Head>

            <Navbar />

            {/* Hero */}
            <section className="relative overflow-hidden bg-[#014751] pb-28 pt-32 text-white">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#02707f]/60 blur-3xl" />
                    <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#FFEDB1]/10 blur-3xl" />
                    <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
                </div>

                <div className="relative mx-auto max-w-5xl px-4">
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center text-center">
                        <div className="flex items-center gap-3">
                            {data.institutionLogo && (
                                <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-lg">
                                    <Image src={data.institutionLogo} alt={data.institution || ""} width={40} height={40} className="h-full w-full object-contain" unoptimized />
                                </span>
                            )}
                            <span className="text-sm font-medium text-white/80">{data.institution || "SabiDub"}</span>
                        </div>

                        <span className={`mt-6 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status.pill}`}>
                            <span className={`h-2 w-2 rounded-full ${status.dot}`} />
                            {status.label}
                        </span>

                        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{data.title}</h1>
                        <p className="mt-3 text-base text-white/70 sm:text-lg">
                            {typeLabel}
                            {place ? ` · ${place}` : ""}
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <button onClick={share} className="inline-flex items-center gap-2 rounded-xl bg-[#FFEDB1] px-5 py-2.5 text-sm font-semibold text-[#014751] shadow-lg transition hover:bg-[#ffe592] active:scale-95">
                                <Share2 className="h-4 w-4" /> Share results
                            </button>
                            <button onClick={copyLink} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15">
                                {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                                {copied ? "Link copied" : "Copy link"}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats, overlapping the hero */}
            <div className="relative z-10 mx-auto -mt-16 w-full max-w-5xl px-4">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 shadow-xl shadow-gray-900/5 sm:grid-cols-4">
                    {[
                        { icon: Vote, label: "Votes cast", value: data.totalVotes.toLocaleString() },
                        { icon: Users, label: "Voters", value: data.totalVoters.toLocaleString() },
                        { icon: ShieldCheck, label: "Candidates", value: results.length.toLocaleString() },
                        { icon: Calendar, label: endLabel || "Voting ends", value: data.votingEndDate ? formatDate(data.votingEndDate) : "Not set" },
                    ].map((s) => (
                        <div key={s.label} className="bg-white p-5">
                            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                <s.icon className="h-4 w-4 text-[#014751]" /> {s.label}
                            </div>
                            <p className="mt-1.5 text-lg font-bold tabular-nums text-gray-900 sm:text-xl">{s.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
                {/* What this page is showing right now */}
                {status.note && (
                    <div className={`mb-8 flex items-start gap-3 rounded-2xl border p-4 text-sm ${isLive ? "border-red-200 bg-red-50 text-red-800" : isCompleted ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-sky-200 bg-sky-50 text-sky-800"}`}>
                        {isLive ? <Clock className="mt-0.5 h-4 w-4 shrink-0" /> : <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />}
                        <p>{status.note}</p>
                    </div>
                )}

                {/* Winner */}
                {winner && (
                    <motion.section
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-white to-amber-50 p-8 ring-1 ring-amber-200 sm:p-10"
                    >
                        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-200/40 blur-2xl" />
                        <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
                            <div className="relative">
                                <Avatar src={winner.profilePicture} name={winner.name} size={112} ring="ring-4 ring-amber-300 shadow-xl" />
                                <span className="absolute -right-1 -top-1 flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 shadow-lg">
                                    <Crown className="h-5 w-5 text-amber-950" />
                                </span>
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">Elected {typeLabel.toLowerCase()}</p>
                                <h2 className="mt-1 text-3xl font-bold text-gray-900">{winner.name}</h2>
                                <p className="mt-2 text-lg text-gray-600">
                                    <span className="font-bold text-amber-700">{winner.percentage}%</span> of the vote · {winner.voteCount.toLocaleString()} votes
                                </p>
                            </div>
                        </div>
                    </motion.section>
                )}

                {/* Candidates */}
                <section>
                    <div className="mb-4 flex items-end justify-between">
                        <h2 className="text-xl font-bold text-gray-900">{isCompleted ? "Final standings" : showVotes ? "Current standings" : "Candidates"}</h2>
                        {isLive && (
                            <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> Updating live
                            </span>
                        )}
                    </div>

                    {results.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-gray-300 bg-white py-16 text-center">
                            <Vote className="mx-auto mb-3 h-10 w-10 text-gray-300" />
                            <p className="font-medium text-gray-500">No candidates yet</p>
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {results.map((c, i) => (
                                <CandidateRow key={c.candidateId} c={c} leaderVotes={leaderVotes} showVotes={showVotes} index={i} />
                            ))}
                        </ul>
                    )}
                </section>

                {/* Trust footer */}
                <div className="mt-14 flex flex-col items-center gap-2 border-t border-gray-200 pt-8 text-center">
                    <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#014751]">
                            <Vote className="h-4 w-4 text-white" />
                        </span>
                        <span className="font-semibold text-gray-900">SabiDub Elections</span>
                    </div>
                    <p className="text-sm text-gray-500">Secure, transparent student elections.</p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
