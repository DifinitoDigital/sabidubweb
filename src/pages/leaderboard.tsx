import Head from "next/head";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type StudentTab = "top50" | "tertiary" | "secondary";
type SchoolTab = "universities" | "secondary";

interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  institution: string;
  category: "Tertiary" | "Secondary";
  department?: string;
  level?: string;
  class?: string;
  points: number;
  competitions: number;
  previousRank: number;
  profileImage?: string;
}

interface SchoolLeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  shortName?: string;
  state: string;
  type: string;
  category: "University" | "Secondary";
  totalStudents: number;
  totalPoints: number;
  avgPoints: number;
}

interface LeaderboardData {
  top50?: LeaderboardEntry[];
  tertiary?: LeaderboardEntry[];
  secondary?: LeaderboardEntry[];
  topUniversities?: SchoolLeaderboardEntry[];
  topSecondarySchools?: SchoolLeaderboardEntry[];
}

const BRAND = "#014751";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function Trend({ previous, rank }: { previous?: number; rank: number }) {
  const diff = (previous || rank) - rank;
  if (diff > 0) return <span className="text-xs font-semibold text-emerald-600">▲ {diff}</span>;
  if (diff < 0) return <span className="text-xs font-semibold text-rose-500">▼ {Math.abs(diff)}</span>;
  return <span className="text-xs text-gray-300">—</span>;
}

function Avatar({ name, image, size = 40 }: { name: string; image?: string; size?: number }) {
  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={image} alt="" width={size} height={size} className="rounded-full object-cover bg-gray-100 shrink-0" style={{ width: size, height: size }} />
    );
  }
  return (
    <span
      className="rounded-full bg-[#014751]/8 text-[#014751] font-bold flex items-center justify-center shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials(name) || "?"}
    </span>
  );
}

function Segmented<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { value: T; label: string; count?: number }[] }) {
  return (
    <div className="inline-flex rounded-xl bg-gray-100 p-1">
      {items.map((it) => (
        <button
          key={it.value}
          onClick={() => onChange(it.value)}
          className={`px-3.5 sm:px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${value === it.value ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
        >
          {it.label}
          {typeof it.count === "number" && it.count > 0 && <span className="ml-1.5 text-xs font-medium text-gray-400">{it.count}</span>}
        </button>
      ))}
    </div>
  );
}

const PODIUM_STYLE: Record<number, { ring: string; badge: string; label: string }> = {
  1: { ring: "border-[#014751] bg-[#014751] text-white", badge: "bg-[#FFEDB1] text-[#014751]", label: "1st" },
  2: { ring: "border-gray-200 bg-white", badge: "bg-gray-100 text-gray-700", label: "2nd" },
  3: { ring: "border-amber-200 bg-amber-50/60", badge: "bg-amber-100 text-amber-800", label: "3rd" },
};

export default function Leaderboard() {
  const [view, setView] = useState<"students" | "schools">("students");
  const [studentTab, setStudentTab] = useState<StudentTab>("top50");
  const [schoolTab, setSchoolTab] = useState<SchoolTab>("universities");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [data, setData] = useState<LeaderboardData>({});

  const load = async () => {
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/leaderboards`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as LeaderboardData;
      setData(json && typeof json === "object" ? json : {});
    } catch (err) {
      console.error("Failed to fetch leaderboard", err);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const lists = {
    top50: data.top50 || [],
    tertiary: data.tertiary || [],
    secondary: data.secondary || [],
    universities: data.topUniversities || [],
    secondarySchools: data.topSecondarySchools || [],
  };

  const q = query.trim().toLowerCase();
  const students = useMemo(() => {
    const list = [...(lists[studentTab] || [])].sort((a, b) => a.rank - b.rank);
    return q ? list.filter((s) => `${s.name} ${s.institution} ${s.department || ""} ${s.class || ""}`.toLowerCase().includes(q)) : list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, studentTab, q]);
  const schools = useMemo(() => {
    const list = [...(schoolTab === "universities" ? lists.universities : lists.secondarySchools)].sort((a, b) => a.rank - b.rank);
    return q ? list.filter((s) => `${s.name} ${s.shortName || ""} ${s.state} ${s.type}`.toLowerCase().includes(q)) : list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, schoolTab, q]);

  // Podium only on the full, unfiltered list.
  const showPodium = !q;
  const studentPodium = showPodium ? students.filter((s) => s.rank <= 3).slice(0, 3) : [];
  const studentRest = showPodium ? students.filter((s) => !studentPodium.includes(s)) : students;
  const schoolPodium = showPodium ? schools.filter((s) => s.rank <= 3).slice(0, 3) : [];
  const schoolRest = showPodium ? schools.filter((s) => !schoolPodium.includes(s)) : schools;
  // Display order 2-1-3 on wide screens so 1st sits in the middle.
  const podiumOrder = <T extends { rank: number }>(items: T[]) =>
    [items.find((i) => i.rank === 2), items.find((i) => i.rank === 1), items.find((i) => i.rank === 3)].filter(Boolean) as T[];

  const empty = view === "students" ? students.length === 0 : schools.length === 0;

  return (
    <>
      <Head>
        <title>Leaderboard | SabiDub — Top Nigerian Students & Schools</title>
        <meta name="description" content="See the top-performing Nigerian students and schools, ranked by SabiDub quiz points and competition results." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-[#FAFAF7]">
        <Navbar />

        {/* Hero */}
        <section className="pt-32 sm:pt-40 pb-10 px-5 bg-white border-b border-gray-100">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm font-semibold text-[#014751] mb-3">Leaderboard</p>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-gray-900 leading-[1.1]">
              Nigeria&apos;s top students <span className="text-[#014751]">and schools</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-2xl">
              Ranked by points from SabiDub quizzes, practice and competitions. Every correct answer counts.
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Tertiary students", value: lists.tertiary.length, go: () => { setView("students"); setStudentTab("tertiary"); } },
                { label: "Secondary students", value: lists.secondary.length, go: () => { setView("students"); setStudentTab("secondary"); } },
                { label: "Universities", value: lists.universities.length, go: () => { setView("schools"); setSchoolTab("universities"); } },
                { label: "Secondary schools", value: lists.secondarySchools.length, go: () => { setView("schools"); setSchoolTab("secondary"); } },
              ].map((s) => (
                <button key={s.label} onClick={s.go} className="text-left rounded-xl border border-gray-100 bg-[#FAFAF7] px-4 py-3 hover:border-[#014751]/30 transition">
                  <p className="text-2xl font-black text-[#014751] tabular-nums">{loading ? "—" : s.value.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{s.label} ranked</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Controls */}
        <div className="sticky top-[64px] z-30 bg-[#FAFAF7]/95 backdrop-blur border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-5 py-3 flex flex-col lg:flex-row lg:items-center gap-3">
            <Segmented
              value={view}
              onChange={(v) => { setView(v); setQuery(""); }}
              items={[{ value: "students", label: "Students" }, { value: "schools", label: "Schools" }]}
            />
            <div className="overflow-x-auto -mx-1 px-1">
              {view === "students" ? (
                <Segmented
                  value={studentTab}
                  onChange={setStudentTab}
                  items={[
                    { value: "top50", label: "Top 50" },
                    { value: "tertiary", label: "Tertiary" },
                    { value: "secondary", label: "Secondary" },
                  ]}
                />
              ) : (
                <Segmented
                  value={schoolTab}
                  onChange={setSchoolTab}
                  items={[
                    { value: "universities", label: "Universities" },
                    { value: "secondary", label: "Secondary schools" },
                  ]}
                />
              )}
            </div>
            <div className="relative lg:ml-auto lg:w-72">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={view === "students" ? "Search name or school" : "Search school or state"}
                className="w-full h-10 rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#014751]/20 focus:border-[#014751]"
              />
            </div>
          </div>
        </div>

        {/* Rankings */}
        <section className="px-5 py-8 sm:py-10">
          <div className="max-w-5xl mx-auto">
            {loading ? (
              <div className="space-y-2" aria-busy="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-16 rounded-xl bg-white border border-gray-100 animate-pulse" />
                ))}
              </div>
            ) : failed ? (
              <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
                <p className="text-base font-semibold text-gray-900">We couldn&apos;t load the rankings</p>
                <p className="mt-1 text-sm text-gray-500">Check your connection and try again.</p>
                <button onClick={load} className="mt-5 h-10 px-5 rounded-xl bg-[#014751] text-white text-sm font-semibold hover:bg-[#01606d]">Try again</button>
              </div>
            ) : empty ? (
              <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
                <p className="text-base font-semibold text-gray-900">{q ? `No results for “${query}”` : "No rankings here yet"}</p>
                <p className="mt-1 text-sm text-gray-500">
                  {q ? "Try a different name." : view === "students" ? "Take a quiz on SabiDub to appear here." : "Schools appear once their students start taking quizzes."}
                </p>
              </div>
            ) : view === "students" ? (
              <>
                {studentPodium.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 sm:items-end">
                    {podiumOrder(studentPodium).map((s) => {
                      const st = PODIUM_STYLE[s.rank];
                      const first = s.rank === 1;
                      return (
                        <div key={s.id} className={`rounded-2xl border p-5 text-center ${st.ring} ${first ? "sm:pb-7 sm:pt-7 shadow-lg shadow-[#014751]/10" : ""} ${s.rank === 1 ? "order-first sm:order-none" : ""}`}>
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${st.badge}`}>{st.label}</span>
                          <div className="mt-3 flex justify-center"><Avatar name={s.name} image={s.profileImage} size={first ? 64 : 52} /></div>
                          <p className={`mt-3 font-bold truncate ${first ? "text-lg" : "text-base text-gray-900"}`}>{s.name}</p>
                          <p className={`text-xs truncate ${first ? "text-white/70" : "text-gray-500"}`}>{s.institution || "—"}</p>
                          <p className={`mt-3 text-2xl font-black tabular-nums ${first ? "text-[#FFEDB1]" : "text-[#014751]"}`}>{s.points.toLocaleString()}</p>
                          <p className={`text-xs ${first ? "text-white/60" : "text-gray-400"}`}>points</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {studentRest.length > 0 && (
                  <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
                    <div className="hidden sm:grid grid-cols-[3rem_1fr_6rem_5rem_4rem] gap-3 px-5 py-2.5 text-xs font-medium text-gray-400 border-b border-gray-100">
                      <span>Rank</span><span>Student</span><span className="text-right">Points</span><span className="text-right">Wins</span><span className="text-right">Trend</span>
                    </div>
                    <ul className="divide-y divide-gray-50">
                      {studentRest.map((s) => (
                        <li key={`${studentTab}-${s.id}`} className="grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_6rem_5rem_4rem] items-center gap-3 px-4 sm:px-5 py-3 hover:bg-[#FAFAF7]">
                          <span className="text-sm font-bold text-gray-400 tabular-nums">{s.rank}</span>
                          <div className="flex items-center gap-3 min-w-0">
                            <Avatar name={s.name} image={s.profileImage} size={36} />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate">{s.name}</p>
                              <p className="text-xs text-gray-500 truncate">
                                {s.institution || "—"}
                                {(s.department || s.class) && <> · {s.department || s.class}{s.level ? ` · ${s.level}L` : ""}</>}
                              </p>
                            </div>
                          </div>
                          <div className="text-right sm:contents">
                            <span className="block sm:text-right text-sm font-bold text-[#014751] tabular-nums">{s.points.toLocaleString()}</span>
                            <span className="hidden sm:block text-right text-sm text-gray-700 tabular-nums">{s.competitions}</span>
                            <span className="block sm:text-right"><Trend previous={s.previousRank} rank={s.rank} /></span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <>
                {schoolPodium.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 sm:items-end">
                    {podiumOrder(schoolPodium).map((s) => {
                      const st = PODIUM_STYLE[s.rank];
                      const first = s.rank === 1;
                      return (
                        <div key={s.id} className={`rounded-2xl border p-5 text-center ${st.ring} ${first ? "sm:pb-7 sm:pt-7 shadow-lg shadow-[#014751]/10 order-first sm:order-none" : ""}`}>
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${st.badge}`}>{st.label}</span>
                          <p className={`mt-3 font-bold leading-snug line-clamp-2 ${first ? "text-lg" : "text-base text-gray-900"}`}>{s.name}</p>
                          <p className={`mt-1 text-xs ${first ? "text-white/70" : "text-gray-500"}`}>{s.state}{s.type && s.type !== "Unknown" ? ` · ${s.type}` : ""}</p>
                          <p className={`mt-3 text-2xl font-black tabular-nums ${first ? "text-[#FFEDB1]" : "text-[#014751]"}`}>{s.totalPoints.toLocaleString()}</p>
                          <p className={`text-xs ${first ? "text-white/60" : "text-gray-400"}`}>points · {s.totalStudents.toLocaleString()} students</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {schoolRest.length > 0 && (
                  <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
                    <div className="hidden sm:grid grid-cols-[3rem_1fr_6rem_6rem_6rem] gap-3 px-5 py-2.5 text-xs font-medium text-gray-400 border-b border-gray-100">
                      <span>Rank</span><span>School</span><span className="text-right">Students</span><span className="text-right">Avg points</span><span className="text-right">Total points</span>
                    </div>
                    <ul className="divide-y divide-gray-50">
                      {schoolRest.map((s) => (
                        <li key={`${schoolTab}-${s.id}`} className="grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_6rem_6rem_6rem] items-center gap-3 px-4 sm:px-5 py-3 hover:bg-[#FAFAF7]">
                          <span className="text-sm font-bold text-gray-400 tabular-nums">{s.rank}</span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate">{s.name}</p>
                            <p className="text-xs text-gray-500 truncate">
                              {s.state || "—"}{s.type && s.type !== "Unknown" ? ` · ${s.type}` : ""}
                              <span className="sm:hidden"> · {s.totalStudents.toLocaleString()} students</span>
                            </p>
                          </div>
                          <span className="hidden sm:block text-right text-sm text-gray-700 tabular-nums">{s.totalStudents.toLocaleString()}</span>
                          <span className="hidden sm:block text-right text-sm text-gray-700 tabular-nums">{s.avgPoints.toLocaleString()}</span>
                          <span className="text-right text-sm font-bold text-[#014751] tabular-nums">{s.totalPoints.toLocaleString()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* Call to action */}
        <section className="px-5 pb-20">
          <div className="max-w-5xl mx-auto rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center gap-6" style={{ backgroundColor: BRAND }}>
            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">Want to see your name here?</h2>
              <p className="mt-2 text-white/70 max-w-md">Take quizzes, win 1v1 challenges and put your school on the map.</p>
            </div>
            <Link
              href="https://student.portal.sabidub.com"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#FFEDB1] text-[#014751] font-bold text-sm hover:brightness-95 transition shrink-0"
            >
              Start practising
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4-4 4M21 12H3" /></svg>
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
