
"use client";
import PortalGate from "@/components/PortalGate";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, Bell, BookOpen, CalendarDays,
  Check, CircleHelp, Flame, MessageCircle, LogOut, MoreHorizontal,
  Search, ShieldCheck, TrendingUp, Users, Zap
} from "lucide-react";

type Learner = {
  email: string;
  full_name: string;
  days_started: number;
  days_completed: number;
  xp: number;
  last_active_at: string;
};

export default function Mentor() {
  const [mentorName, setMentorName] = useState("");
  const [learners, setLearners] = useState<Learner[]>([]);
  const [pending, setPending] = useState<{
    id: string;
    email: string;
    full_name: string;
    phone: string;
    created_at: string;
  }[]>([]);
  const [query, setQuery] = useState("");
  const [updated, setUpdated] = useState("Just now");

  useEffect(() => {
    let alive = true;

    const loadMentor = async () => {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store"
        });
        const data = await response.json();

        if (alive && response.ok && data.user?.role === "mentor") {
          setMentorName(data.user.name || "Mentor");
        }
      } catch {
        // PortalGate handles sign-in validation.
      }
    };

    const refresh = async () => {
      try {
        const r = await fetch("/api/mentor", { cache: "no-store" });
        const data = await r.json();

        if (alive && r.ok) {
          setLearners(data.learners || []);
          setPending(data.pending || []);
          setUpdated(
            new Date(data.updatedAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit"
            })
          );
        }
      } catch {
        // Keep the existing dashboard data if refresh fails.
      }
    };

    loadMentor();
    refresh();

    const id = setInterval(refresh, 3000);

    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const filtered = learners.filter(
    l =>
      l.full_name.toLowerCase().includes(query.toLowerCase()) ||
      l.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PortalGate role="mentor">
      <div className="shell">
        <aside className="sidebar">
          <Link className="brand" href="/">
            <div className="brand-mark">E</div>
            <div>
              <div className="brand-name">E-Learning Platform</div>
              <div className="brand-sub">mentor workspace</div>
            </div>
          </Link>

          <div className="side-label">MENTOR PORTAL</div>

          <nav className="nav-list">
            <Link className="nav-link active" href="/mentor">
              <Users />Cohort overview
            </Link>
            <Link className="nav-link" href="/mentor#learners">
              <Activity />Learner progress
            </Link>
            <Link className="nav-link" href="/mentor#sessions">
              <CalendarDays />Live sessions
              <span className="nav-pill">2</span>
            </Link>
            <Link className="nav-link" href="/mentor#messages">
              <MessageCircle />Messages
            </Link>
          </nav>

          <div className="side-world">
            <div className="side-label">YOUR COHORT</div>
            <div className="world-row">
              <i className="world-dot" style={{ "--dot": "#60c791" } as React.CSSProperties} />
              Student cohort
            </div>
            <div className="world-row">
              <i className="world-dot" style={{ "--dot": "#a08ce8" } as React.CSSProperties} />
              Live account list
            </div>
          </div>

          <div className="profile-mini">
            <div className="mentor-avatar">
              {(mentorName || "M").charAt(0).toUpperCase()}
            </div>
            <div className="profile-copy">
              <b>{mentorName || "Mentor account"}</b>
              <span>Workspace administrator</span>
            </div>
            <button
              className="profile-more"
              title="Log out"
              aria-label="Log out"
              onClick={async () => {
                await fetch("/api/auth/logout", { method: "POST" });
                location.href = "/mentor/login";
              }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <div className="crumb">
              <Link href="/">E-Learning Platform</Link>
              <span style={{ padding: "0 7px", color: "#c1c7d1" }}>/</span>
              <b>Mentor workspace</b>
            </div>

            <div className="top-actions">
              <div className="xp-pill" style={{ color: "#409469", background: "#effaf4" }}>
                <i className="online" /> Cohort is live
              </div>
              <button className="icon-button" aria-label="Notifications">
                <Bell size={16} />
              </button>
              <Link className="icon-button" href="/" aria-label="Student view">
                <ArrowLeft size={15} />
              </Link>
            </div>
          </header>

          <div className="content">
            <div className="welcome-row">
              <div>
                <div className="eyebrow">MENTOR WORKSPACE</div>
                <h1>
                  Good morning, {mentorName || "Mentor"} <span>☕</span>
                </h1>
                <p>
                  Live learner records and progress will appear here as student accounts are created.
                </p>
              </div>

              <Link href="/" className="date-chip">
                Switch to student view{" "}
                <ArrowRight size={12} style={{ verticalAlign: "-2px" }} />
              </Link>
            </div>

            <div className="stats-grid">
              <Stat
                icon={<Users />}
                label="Learners in cohort"
                value={String(learners.length)}
                foot="Registered students"
                color="#7358e8"
                bg="#f0edff"
              />
              <Stat
                icon={<TrendingUp />}
                label="Course completion"
                value={`${learners.length ? Math.round(learners.reduce((a, l) => a + l.days_completed, 0) / (learners.length * 90) * 100) : 0}%`}
                foot="Based on saved learner progress"
                color="#42a777"
                bg="#eaf8f0"
              />
              <Stat
                icon={<MessageCircle />}
                label="Need a check-in"
                value="0 learners"
                foot="No student accounts need follow-up"
                color="#e69b37"
                bg="#fff5e5"
              />
              <Stat
                icon={<ShieldCheck />}
                label="Projects to review"
                value="0 waiting"
                foot="No project submissions yet"
                color="#5594cf"
                bg="#edf6ff"
              />
            </div>

            {pending.length > 0 && (
              <section className="panel" style={{ marginBottom: 18 }}>
                <div className="panel-title">
                  <div>
                    <h3>Student account requests</h3>
                    <span style={{ display: "block", marginTop: 4 }}>
                      Review contact details and approve new accounts
                    </span>
                  </div>
                  <span>{pending.length} PENDING</span>
                </div>

                {pending.map(student => (
                  <div className="learner-row" key={student.id}>
                    <div className="avatar">
                      {student.full_name.split(" ").map(x => x[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <b>{student.full_name}</b>
                      <span>{student.email} · {student.phone}</span>
                    </div>
                    <button
                      className="primary-btn"
                      onClick={async () => {
                        const r = await fetch("/api/mentor", {
                          method: "POST",
                          headers: { "content-type": "application/json" },
                          body: JSON.stringify({
                            action: "approve",
                            id: student.id
                          })
                        });

                        if (r.ok) {
                          setPending(list => list.filter(x => x.id !== student.id));
                          const fresh = await fetch("/api/mentor", {
                            cache: "no-store"
                          }).then(x => x.json());
                          setLearners(fresh.learners || []);
                        }
                      }}
                    >
                      Approve <Check size={13} />
                    </button>
                  </div>
                ))}
              </section>
            )}

            <div className="mentor-layout" style={{ marginTop: 20 }}>
              <section id="learners" className="panel">
                <div className="panel-title">
                  <div>
                    <h3>Your learners</h3>
                    <span style={{ display: "block", marginTop: 4 }}>
                      Live progress · refreshes every 3 seconds · Last sync {updated}
                    </span>
                  </div>
                  <button className="icon-button" aria-label="Learner options">
                    <MoreHorizontal size={16} />
                  </button>
                </div>

                <div style={{ position: "relative", margin: "15px 0 4px" }}>
                  <Search
                    size={14}
                    color="#929cad"
                    style={{ position: "absolute", top: 11, left: 11 }}
                  />
                  <input
                    className="field"
                    style={{ paddingLeft: 33, height: 35, fontSize: 10 }}
                    placeholder="Search your cohort…"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                  />
                </div>

                {filtered.map((l, i) => (
                  <div className="learner-row" key={l.email}>
                    <div
                      className="avatar"
                      style={{
                        background: ["#ffc9a7", "#d4c6fc", "#b8e4c9", "#f3d48b"][i % 4]
                      }}
                    >
                      {l.full_name.split(" ").map(p => p[0]).join("")}
                    </div>
                    <div>
                      <b>{l.full_name}</b>
                      <span>
                        Day {Math.max(1, l.days_started)} · {l.xp.toLocaleString()} XP ·{" "}
                        {i === 0 ? "Active now" : i === 1 ? "1 hour ago" : "Last seen recently"}
                      </span>
                      <div className="progress-track" style={{ height: 4, marginTop: 7, width: 130 }}>
                        <div
                          className="progress-fill"
                          style={{
                            width: `${Math.min(100, l.days_completed / 90 * 100)}%`,
                            background: "#76c596"
                          }}
                        />
                      </div>
                    </div>
                    <div className="learner-progress">
                      {Math.round(l.days_completed / 90 * 100)}%
                      <div style={{ color: "#96a0ae", fontSize: 8, fontWeight: 500 }}>
                        complete
                      </div>
                    </div>
                  </div>
                ))}

                {!filtered.length && (
                  <p style={{ fontSize: 11, color: "#8792a4" }}>
                    No learners match that search.
                  </p>
                )}
              </section>

              <section>
                <div className="panel">
                  <div className="panel-title">
                    <h3>Mentor’s focus today</h3>
                    <span>3 QUICK WINS</span>
                  </div>

                  {[
                    {
                      icon: <Flame size={15} />,
                      title: "Celebrate the streaks",
                      text: "Student milestones will appear here when learners join."
                    },
                    {
                      icon: <CircleHelp size={15} />,
                      title: "Support learners",
                      text: "Check-ins will be based on real learner activity."
                    },
                    {
                      icon: <BookOpen size={15} />,
                      title: "Review project feedback",
                      text: "Project reviews will appear after student submissions."
                    }
                  ].map((x, i) => (
                    <div className="task-row" key={x.title}>
                      <div
                        className="stat-icon"
                        style={{
                          "--statcolor": ["#e69b37", "#7358e8", "#459b70"][i],
                          "--statbg": ["#fff5e5", "#f0edff", "#eaf8f0"][i]
                        } as React.CSSProperties}
                      >
                        {x.icon}
                      </div>
                      <div className="task-copy">
                        <b>{x.title}</b>
                        <span>{x.text}</span>
                      </div>
                      <button className="world-go" aria-label="Open action">
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  ))}

                  <div className="mentor-card">
                    <div className="mentor-head">
                      <div className="mentor-avatar">
                        {(mentorName || "M").charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <b>Student messages</b>
                        <span>Real messages appear here</span>
                      </div>
                    </div>
                    <p>
                      No student messages yet. Invite students after the mentor account is set up.
                    </p>
                  </div>
                </div>

                <div id="sessions" className="panel" style={{ marginTop: 16 }}>
                  <div className="panel-title">
                    <h3>Live sessions</h3>
                    <span>Schedule sessions for your cohort</span>
                  </div>
                  <p style={{ fontSize: 11, color: "#78859a" }}>
                    No sessions scheduled yet.
                  </p>
                </div>
              </section>
            </div>

            <div className="panel" style={{ marginTop: 18, background: "#f0f7ff" }}>
              <div className="panel-title">
                <h3>
                  <Zap
                    size={15}
                    color="#689fd7"
                    style={{ verticalAlign: "-3px", marginRight: 5 }}
                  />
                  A note for you
                </h3>
                <span>WEEK 3 · SQL FOUNDATIONS</span>
              </div>
              <p style={{ fontSize: 11, color: "#71859c", lineHeight: 1.65, margin: "10px 0 0" }}>
                Good mentoring makes room for a learner’s own discovery. Offer a small clue,
                then let them make the connection. Dexo is ready with a three-step hint ladder
                inside every lesson.
              </p>
            </div>
          </div>
        </main>
      </div>
    </PortalGate>
  );
}

function Stat({
  icon,
  label,
  value,
  foot,
  color,
  bg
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
          style={{ "--statcolor": color, "--statbg": bg } as React.CSSProperties}
        >
          {icon}
        </div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">{foot}</div>
    </div>
  );
}
