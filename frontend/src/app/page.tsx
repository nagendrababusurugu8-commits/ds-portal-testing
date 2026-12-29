
"use client";

import PortalGate from "@/components/PortalGate";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  Flame,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  MessageCircle,
  MoreHorizontal,
  Play,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import course from "@/data/course.json";

const worlds = [
  {
    name: "Spreadsheet Village",
    range: "01–14",
    color: "#a8dcbf",
    bg: "#e4f4e9",
    icon: "▦",
  },
  {
    name: "SQL Vault",
    range: "15–28",
    color: "#9c8ae8",
    bg: "#efebff",
    icon: "⌘",
  },
  {
    name: "Python Jungle",
    range: "29–49",
    color: "#83cda4",
    bg: "#e9f7ee",
    icon: "⌁",
  },
  {
    name: "Statistics Peaks",
    range: "50–63",
    color: "#f2bb74",
    bg: "#fff4e5",
    icon: "⌁",
  },
  {
    name: "Dashboard City",
    range: "64–77",
    color: "#83b7ec",
    bg: "#eaf4ff",
    icon: "▥",
  },
  {
    name: "Summit Observatory",
    range: "78–90",
    color: "#c89af0",
    bg: "#f7edff",
    icon: "✦",
  },
];

const today = new Date();

function SideNav({ section }: { section: string }) {
  const links = [
    {
      label: "Overview",
      href: "/",
      icon: LayoutDashboard,
      key: "Overview",
    },
    {
      label: "90-day journey",
      href: "/?tab=journey",
      icon: Compass,
      key: "Journey",
    },
    {
      label: "My projects",
      href: "/?tab=projects",
      icon: FolderKanban,
      key: "Projects",
    },
    {
      label: "My portfolio",
      href: "/?tab=portfolio",
      icon: Award,
      key: "Portfolio",
    },
  ];

  return (
    <aside className="sidebar">
      <Link className="brand" href="/">
        <div className="brand-mark">E</div>
        <div>
          <div className="brand-name">E-Learning Platform</div>
          <div className="brand-sub">LEARN WITHOUT LIMITS</div>
        </div>
      </Link>

      <div className="side-label">Learning space</div>

      <nav className="nav-list">
        {links.map(({ label, href, icon: Icon, key }) => (
          <a
            key={label}
            href={href}
            className={`nav-link ${section === key ? "active" : ""}`}
          >
            <Icon />
            {label}
          </a>
        ))}
      </nav>

      <div className="side-world">
        <div className="side-label">Your worlds</div>
        <div className="world-list">
          {worlds.map((w) => (
            <div className="world-row" key={w.name}>
              <i
                className="world-dot"
                style={{ "--dot": w.color } as React.CSSProperties}
              />
              {w.name}
            </div>
          ))}
        </div>
      </div>

      <div className="profile-mini">
        <div className="avatar">E</div>
        <div className="profile-copy">
          <b>Student account</b>
          <span>Learning profile</span>
        </div>

        <button
          className="profile-more"
          title="Log out"
          aria-label="Log out"
          onClick={async () => {
            await fetch("/api/auth/logout", { method: "POST" });
            location.href = "/student/login";
          }}
        >
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="topbar">
      <div className="crumb">
        Learning space
        <span style={{ padding: "0 7px", color: "#c1c7d1" }}>/</span>
        <b>Overview</b>
      </div>

      <div className="top-actions">
        <Link className="icon-button" href="/login" aria-label="Account">
          <Users size={16} />
        </Link>
      </div>
    </header>
  );
}

function Mascot() {
  return (
    <div
      className="hero-illustration"
      aria-label="Dexo the Data Bot, your learning guide"
    >
      <div className="orb" />
      <span className="spark s1">✦</span>
      <span className="spark s2">✧</span>
      <div className="bot">
        <i className="bot-eye" />
        <i className="bot-cheek" />
        <i className="bot-smile" />
        <i className="bot-base" />
      </div>
      <div className="plant" />
    </div>
  );
}

function Dashboard() {
  const [progress, setProgress] = useState<
    { day: number; status: string; xp_earned: number }[]
  >([]);

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { progress: [] }))
      .then((d) => setProgress(d.progress || []))
      .catch(() => setProgress([]));
  }, []);

  const completed = progress.filter(
    (p) => p.status === "completed"
  ).length;

  const xp = progress.reduce(
    (sum, p) => sum + p.xp_earned,
    0
  );

  const next = progress.length
    ? Math.max(...progress.map((p) => p.day)) + 1
    : 1;

  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">YOUR LEARNING SPACE</div>
          <h1>Welcome back.</h1>
          <p>Your lessons and progress will appear here as you learn.</p>
        </div>

        <Link href="/courses" className="date-chip">
          Explore courses <ArrowRight size={12} />
        </Link>
      </div>

      <div className="stats-grid">
        <Stat
          icon={<Target />}
          label="Lessons completed"
          value={`${completed} / 90`}
          foot="Progress saved to your account"
          color="#7358e8"
          bg="#f0edff"
        />

        <Stat
          icon={<Zap />}
          label="Experience earned"
          value={`${xp} XP`}
          foot="Earn XP as you complete lessons"
          color="#e69b37"
          bg="#fff5e5"
        />

        <Stat
          icon={<BookOpen />}
          label="Days started"
          value={String(progress.length)}
          foot="Your own saved activity"
          color="#42a777"
          bg="#eaf8f0"
        />

        <Stat
          icon={<Award />}
          label="Portfolio projects"
          value="0"
          foot="Projects appear when you submit them"
          color="#5594cf"
          bg="#edf6ff"
        />
      </div>

      <section className="panel" style={{ marginTop: 20 }}>
        <div className="panel-title">
          <h3>Your next lesson</h3>
          <span>
            {progress.length ? `DAY ${next}` : "READY WHEN YOU ARE"}
          </span>
        </div>

        <p
          style={{
            fontSize: 12,
            color: "#78859a",
            lineHeight: 1.7,
          }}
        >
          {progress.length
            ? "Continue your course from your next saved lesson."
            : "No learning activity yet. Start the Data Analysis course or browse other paths."}
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link
            href={
              progress.length
                ? `/day/${Math.min(next, 90)}`
                : "/courses"
            }
            className="primary-btn"
          >
            {progress.length ? "Continue learning" : "Browse courses"}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}

function Stat({
  icon,
  label,
  value,
  foot,
  color,
  bg,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  foot: string;
  color: string;
  bg: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div
          className="stat-icon"
          style={
            {
              "--statcolor": color,
              "--statbg": bg,
            } as React.CSSProperties
          }
        >
          {icon}
        </div>
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-foot">{foot}</div>
    </div>
  );
}

function Task({
  title,
  meta,
  time,
  checked = false,
}: {
  title: string;
  meta: string;
  time: string;
  checked?: boolean;
}) {
  const [isChecked, setIsChecked] = useState(checked);

  return (
    <div className="task-row">
      <button
        onClick={() => setIsChecked(!isChecked)}
        className={`task-check ${isChecked ? "checked" : ""}`}
        aria-label={
          isChecked ? "Mark task incomplete" : "Mark task complete"
        }
      >
        {isChecked && <Check />}
      </button>

      <div className="task-copy">
        <b>{title}</b>
        <span>{meta}</span>
      </div>

      <span className="task-time">{time}</span>
    </div>
  );
}

function Journey() {
  const [progress, setProgress] = useState<
    { day: number; status: string }[]
  >([]);

  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/progress", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { progress: [] }))
      .then((d) => {
        if (active) {
          setProgress(
            Array.isArray(d.progress) ? d.progress : []
          );
        }
      })
      .catch(() => {
        if (active) setProgress([]);
      })
      .finally(() => {
        if (active) setProgressLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const completedDays = new Set(
    progress
      .filter((p) => p.status === "completed")
      .map((p) => p.day)
  );

  let unlockedDay = 1;

  while (unlockedDay <= 90 && completedDays.has(unlockedDay)) {
    unlockedDay++;
  }

  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">YOUR 90-DAY ADVENTURE</div>
          <h1>One step at a time.</h1>
          <p>Six worlds. Ninety missions. One analyst in the making.</p>
        </div>

        <div className="date-chip">
          {progressLoaded
            ? `Day ${Math.min(unlockedDay, 90)} is next to unlock`
            : "Loading your progress…"}
        </div>
      </div>

      <div className="journey-grid">
        {worlds.map((w, wi) => {
          const start = [1, 15, 29, 50, 64, 78][wi];
          const end = [14, 28, 49, 63, 77, 90][wi];

          const complete = Array.from(
            { length: end - start + 1 },
            (_, i) => start + i
          ).filter((day) => completedDays.has(day)).length;

          return (
            <article className="journey-card" key={w.name}>
              <div className="journey-card-top">
                <div
                  className="world-icon"
                  style={
                    {
                      "--worldbg": w.bg,
                      "--worldcolor": w.color,
                    } as React.CSSProperties
                  }
                >
                  {w.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <h3>{w.name}</h3>
                  <span>
                    Days {w.range} ·{" "}
                    {complete === end - start + 1
                      ? "Complete"
                      : complete > 0
                      ? `${complete} completed`
                      : "Not started"}
                  </span>
                </div>

                {unlockedDay < start && (
                  <LockKeyhole size={15} color="#a8b0bc" />
                )}
              </div>

              <p>
                {
                  [
                    "Build your data instincts and spreadsheet confidence.",
                    "Query the Zenvo Mart data vault using SQL.",
                    "Grow your toolkit with Python and pandas.",
                    "Use statistical thinking to make stronger decisions.",
                    "Turn analysis into dashboards people can use.",
                    "Model, present and launch your analyst career.",
                  ][wi]
                }
              </p>

              <div className="days-strip">
                {Array.from(
                  { length: end - start + 1 },
                  (_, i) => {
                    const day = start + i;
                    const isDone = completedDays.has(day);
                    const isUnlocked = day === unlockedDay;

                    const canOpen =
                      progressLoaded && (isDone || isUnlocked);

                    const cls = `mini-day ${
                      isDone ? "done" : ""
                    } ${isUnlocked ? "active" : ""}`;

                    const dayStyle: React.CSSProperties = isDone
                      ? {
                          background: "#16865D",
                          color: "#FFFFFF",
                          border: "2px solid #0F6B49",
                          opacity: 1,
                          fontWeight: 700,
                        }
                      : isUnlocked
                      ? {
                          background: "#2457C5",
                          color: "#FFFFFF",
                          border: "2px solid #173F96",
                          opacity: 1,
                          fontWeight: 700,
                        }
                      : {
                          background: "#FFFFFF",
                          color: "#263B55",
                          border: "2px solid #8AA8C5",
                          opacity: 1,
                          fontWeight: 600,
                        };

                    return canOpen ? (
                      <Link
                        href={`/day/${day}`}
                        title={
                          isDone
                            ? `Day ${day} completed`
                            : `Start Day ${day}`
                        }
                        key={i}
                        className={cls}
                        style={dayStyle}
                      >
                        {isDone ? <Check size={11} /> : day}
                      </Link>
                    ) : (
                      <span
                        title="Complete the previous day to unlock this mission"
                        key={i}
                        className={cls}
                        style={{
                          ...dayStyle,
                          background: "#E2EAF3",
                          color: "#52657A",
                          border: "2px solid #A8B8C9",
                          cursor: "not-allowed",
                        }}
                      >
                        {day}
                      </span>
                    );
                  }
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function Projects() {
  const projects = (
    course as {
      day: number;
      title: string;
      world: string;
      week: number;
      kind: string;
      businessBrief: string;
    }[]
  ).filter((d) => d.kind === "project");

  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">PROJECT STUDIO</div>
          <h1>Make your work visible.</h1>
          <p>
            Build one portfolio-ready project at the end of each learning
            week.
          </p>
        </div>
      </div>

      <div className="journey-grid">
        {projects.map((p) => (
          <article className="journey-card" key={p.day}>
            <div className="journey-card-top">
              <div className="world-icon">
                <FolderKanban />
              </div>

              <div style={{ flex: 1 }}>
                <h3>{p.title.replace("PROJECT: ", "")}</h3>
                <span>
                  Week {p.week} · {p.world}
                </span>
              </div>

              <span
                style={{
                  background: "#fff5df",
                  padding: "5px 8px",
                  borderRadius: 30,
                  color: "#d28b34",
                  fontSize: 9,
                }}
              >
                +300 XP
              </span>
            </div>

            <p>{p.businessBrief}</p>

            <Link className="text-link" href={`/day/${p.day}`}>
              Open project studio <ArrowRight size={12} />
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

function Review() {
  const topics = (
    course as {
      day: number;
      title: string;
      mcqFocus: string;
    }[]
  )
    .filter((d) => d.day < 16 && d.mcqFocus)
    .slice(-6);

  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">SPACED REPETITION</div>
          <h1>Keep the good stuff.</h1>
          <p>
            Short reviews bring important ideas back right when you need
            them.
          </p>
        </div>

        <div className="date-chip">3 cards due today</div>
      </div>

      <div className="panel">
        <div className="panel-title">
          <h3>Ready for a 5-minute refresh?</h3>
          <span>REVIEW QUEUE · 3 DUE</span>
        </div>

        {topics.map((t, i) => (
          <div className="task-row" key={t.day}>
            <div
              className="task-check"
              style={{
                background: ["#f4efff", "#e8f7ee", "#fff4e5"][i % 3],
                border: 0,
                color: ["#7358e8", "#4b9f70", "#d5963c"][i % 3],
              }}
            >
              <BookOpen size={12} />
            </div>

            <div className="task-copy">
              <b>
                Day {t.day} · {t.title}
              </b>
              <span>{t.mcqFocus}</span>
            </div>

            <span className="task-time">
              {i === 0 ? "Due now" : "Due today"}
            </span>
          </div>
        ))}

        <Link
          className="primary-btn"
          href="/day/15"
          style={{ marginTop: 15 }}
        >
          Start review <ArrowRight />
        </Link>
      </div>
    </>
  );
}

function Portfolio() {
  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">YOUR ANALYST PROFILE</div>
          <h1>A story worth sharing.</h1>
          <p>Your portfolio grows with every project you finish.</p>
        </div>

        <div className="date-chip">0 projects published</div>
      </div>

      <div
        className="hero-card"
        style={{
          minHeight: 180,
          marginBottom: 17,
          background: "#e9e4ff",
        }}
      >
        <div className="hero-copy" style={{ maxWidth: 550 }}>
          <div className="hero-tag" style={{ color: "#604cbd" }}>
            <Award size={12} /> Portfolio preview
          </div>

          <h2 style={{ fontSize: 23 }}>
            Your first project is just around the corner.
          </h2>

          <p>
            Complete your Day 7 project to start building a profile that
            shows how you think with data.
          </p>

          <Link className="primary-btn" href="/day/7">
            See your first project <ArrowRight />
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <Stat
          icon={<FolderKanban />}
          label="Projects completed"
          value="0 / 13"
          foot="First project unlocks at Day 7"
          color="#7358e8"
          bg="#f0edff"
        />

        <Stat
          icon={<Star />}
          label="Best rubric score"
          value="—"
          foot="Self-review after each submission"
          color="#e69b37"
          bg="#fff5e5"
        />

        <Stat
          icon={<ShieldCheck />}
          label="Certificate"
          value="In progress"
          foot="Complete the capstone on Day 90"
          color="#42a777"
          bg="#eaf8f0"
        />

        <Stat
          icon={<Users />}
          label="Peer reviews"
          value="0 received"
          foot="Reviews are opt-in"
          color="#5594cf"
          bg="#edf6ff"
        />
      </div>
    </>
  );
}

export default function Home() {
  const [tab, setTab] = useState("Overview");

  useEffect(() => {
    const key = new URLSearchParams(
      window.location.search
    ).get("tab");

    const mapped: Record<string, string> = {
      journey: "Journey",
      projects: "Projects",
      portfolio: "Portfolio",
    };

    if (key && mapped[key]) {
      setTab(mapped[key]);
    }
  }, []);

  const filtered = tab;

  return (
    <PortalGate role="student">
      <div className="shell">
        <SideNav section={filtered} />

        <main className="main">
          <Header />

          <div
            className="content"
            style={{
              background: "#CCE4FB",
              minHeight: "100vh",
            }}
          >
            {filtered === "Overview" ? (
              <Dashboard />
            ) : filtered === "Journey" ? (
              <Journey />
            ) : filtered === "Projects" ? (
              <Projects />
            ) : (
              <Portfolio />
            )}
          </div>
        </main>
      </div>
    </PortalGate>
  );
}
