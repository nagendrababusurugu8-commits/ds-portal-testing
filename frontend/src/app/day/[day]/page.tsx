
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Flame,
  Lightbulb,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Clock3,
  Zap
} from "lucide-react";
import content from "@/data/course.json";

type Day = {
  day: number;
  week: number;
  world: string;
  title: string;
  kind: string;
  concepts: string;
  hook: string;
  visual: string;
  guided: string;
  task: string;
  mcqFocus: string;
  watchOut: string;
  businessBrief: string;
  steps: string;
  deliverable: string;
  quizFocus: string;
  minutes: number;
  xp: number;
};

const days = content as Day[];

const dayOneSlides = [
  {
    title: "Introduction to Data",
    items: [
      {
        q: "What is Data?",
        a: "Data is a collection of raw facts, numbers, or details. Example: individual product prices and daily sales amounts."
      },
      {
        q: "What is Information?",
        a: "Information is data organised in a way that gives meaning. Example: Zenvo Mart made ₹50,000 in sales today."
      },
      {
        q: "What is an Insight?",
        a: "An insight is a useful finding discovered by studying information. Example: Weekend sales are higher because more customers visit the store."
      }
    ]
  },
  {
    title: "Understanding Data Analysis",
    items: [
      {
        q: "What is Data Analysis?",
        a: "Data Analysis is the process of collecting, cleaning, studying, and understanding data to find useful answers."
      },
      {
        q: "Why is Data Analysis important?",
        a: "It helps people find problems, understand patterns, and make better decisions using facts instead of guesses."
      },
      {
        q: "Where is Data Analysis used?",
        a: "It is used in shops, banks, hospitals, schools, and many other businesses to understand performance and improve results."
      }
    ]
  },
  {
    title: "The Six Steps of Data Analysis",
    items: [
      {
        q: "What are the six steps?",
        a: "Ask, Collect, Clean, Analyse, Visualise, and Decide. These steps help an analyst solve a problem in an organised way."
      },
      {
        q: "Why do we collect and clean data?",
        a: "We collect the information needed to answer a question. We clean it by correcting errors, duplicates, and missing or incorrect values."
      },
      {
        q: "Why do we analyse and visualise data?",
        a: "Analysis helps find patterns and reasons. Visuals such as charts make the findings easier to understand before making a decision."
      }
    ]
  },
  {
    title: "Four Types of Data Analysis",
    items: [
      {
        q: "What is Descriptive Analysis?",
        a: "It explains what happened. Example: Zenvo Mart sold 500 products last week."
      },
      {
        q: "What is Diagnostic Analysis?",
        a: "It explains why something happened. Example: Sales decreased because fewer customers visited the store."
      },
      {
        q: "What are Predictive and Prescriptive Analysis?",
        a: "Predictive analysis estimates what may happen next. Prescriptive analysis suggests what action to take, such as offering a discount to improve sales."
      }
    ]
  },
  {
    title: "Data Analyst Roles and Tools",
    items: [
      {
        q: "What does a Data Analyst do?",
        a: "A Data Analyst collects, organises, cleans, and studies data, then shares findings to help a business make decisions."
      },
      {
        q: "What are Excel and SQL used for?",
        a: "Excel is used to organise and analyse spreadsheet data. SQL is used to find and retrieve information from databases."
      },
      {
        q: "What are Python and Power BI used for?",
        a: "Python helps automate data cleaning and analysis. Power BI helps create charts and interactive dashboards."
      }
    ]
  },
  {
    title: "Apply What You Learned",
    items: [
      {
        q: "Zenvo Mart says sales feel low. What should the analyst ask?",
        a: "Ask a measurable question, such as: Which products had the biggest sales decrease this month compared with last month?"
      },
      {
        q: "How can the analyst investigate low sales?",
        a: "Collect sales records, check and clean the data, compare products and dates, and use charts to show the results."
      },
      {
        q: "What can the business do with the findings?",
        a: "The manager can use the findings to decide which products to promote, when to offer discounts, or where to improve stock."
      }
    ]
  }
];

const sections = ["Learn", "Practice", "Reflect"];

export default function DayPlayer() {
  const params = useParams<{ day: string }>();

  const n = Math.max(
    1,
    Math.min(90, Number(params.day) || 1)
  );

  const d = days[n - 1];

  const [section, setSection] = useState("Learn");
  const [slideIndex, setSlideIndex] = useState(0);
  const [task, setTask] = useState("");
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  if (!d) {
    return (
      <div className="shell">
        <main className="main">
          <h2>Lesson not found</h2>
          <Link href="/">Return to Learning Space</Link>
        </main>
      </div>
    );
  }

  const isDayOne = n === 1;
  const slides = dayOneSlides;
  const currentSlide = slides[slideIndex];

  async function complete() {
    if (saving || done) return;

    setSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          day: n,
          status: "completed",
          taskResponse: task,
          xp: d.xp
        })
      });

      if (!response.ok) {
        throw new Error("Progress could not be saved.");
      }

      setDone(true);
      setSaveMessage("Your progress has been saved!");
    } catch {
      setSaveMessage(
        "Unable to save progress. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  function previousSlide() {
    setSlideIndex((current) => Math.max(0, current - 1));
  }

  function nextSlide() {
    setSlideIndex((current) =>
      Math.min(slides.length - 1, current + 1)
    );
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link className="brand" href="/">
          <div className="brand-mark">E</div>
          <div>
            <div className="brand-name">
              E-Learning Platform
            </div>
            <div className="brand-sub">
              LEARN WITHOUT LIMITS
            </div>
          </div>
        </Link>

        <div className="side-label">
          TODAY'S MISSION
        </div>

        <div className="nav-link active">
          <BookOpen size={18} />
          {d.kind === "project"
            ? "Project Studio"
            : d.kind === "boss"
              ? "Boss Battle"
              : `Day ${n}`}
        </div>

        <Link
          className="nav-link"
          href="/?tab=journey"
        >
          <Compass size={18} />
          Learning path
        </Link>

        <Link
          className="nav-link"
          href="/mentor"
        >
          <MessageCircle size={18} />
          Ask your mentor
        </Link>

        <div className="profile-mini">
          <div className="avatar">E</div>
          <div className="profile-copy">
            <b>Student account</b>
            <span>Learning profile</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <Link href="/" className="crumb">
            <ArrowLeft
              size={13}
              style={{
                verticalAlign: "-2px",
                marginRight: 7
              }}
            />
            Learning space
            <span
              style={{
                padding: "0 7px",
                color: "#c1c7d1"
              }}
            >
              /
            </span>
            <b>Day {n}</b>
          </Link>

          <div className="topbar-right">
            <span>
              <Flame size={15} />
              Learning mode
            </span>
          </div>
        </header>

        <div className="page-content">
          <div className="lesson-heading">
            <div className="lesson-eyebrow">
              <Sparkles size={15} />
              {d.world} · WEEK {d.week}
            </div>

            <h1>
              Day {n}: {d.title}
            </h1>

            <p>
              Learn step by step, practise what you learn,
              and complete today's challenge.
            </p>

            <div className="lesson-meta">
              <span>
                <Clock3 size={15} />
                {d.minutes} minutes
              </span>
              <span>
                <Zap size={15} />
                +{d.xp} XP available
              </span>
              <span>
                <ShieldCheck size={15} />
                Beginner friendly
              </span>
            </div>
          </div>

          <div className="lesson-tabs">
            {sections.map((item) => (
              <button
                key={item}
                type="button"
                className={
                  section === item
                    ? "lesson-tab active"
                    : "lesson-tab"
                }
                onClick={() => setSection(item)}
              >
                {item === "Learn" && (
                  <BookOpen size={16} />
                )}
                {item === "Practice" && (
                  <Lightbulb size={16} />
                )}
                {item === "Reflect" && (
                  <Check size={16} />
                )}
                {item}
              </button>
            ))}
          </div>

          {section === "Learn" && (
            <section className="lesson-panel">
              {isDayOne ? (
                <>
                  <div className="panel-top">
                    <div>
                      <div className="section-kicker">
                        STEP 1 · LEARN
                      </div>
                      <h2>
                        Today's Learning Slides
                      </h2>
                      <p>
                        Three short-answer topics in
                        every slide.
                      </p>
                    </div>

                    <span className="slide-count">
                      {slideIndex + 1} / {slides.length}
                    </span>
                  </div>

                  <div className="slide-progress">
                    <div
                      className="slide-progress-fill"
                      style={{
                        width: `${
                          ((slideIndex + 1) /
                            slides.length) *
                          100
                        }%`
                      }}
                    />
                  </div>

                  <div className="slide-card">
                    <div className="slide-number">
                      SLIDE {slideIndex + 1}
                    </div>

                    <h2>{currentSlide.title}</h2>

                    <div className="slide-questions">
                      {currentSlide.items.map(
                        (item, index) => (
                          <article
                            className="answer-card"
                            key={item.q}
                          >
                            <div className="answer-number">
                              {String(index + 1).padStart(
                                2,
                                "0"
                              )}
                            </div>

                            <div className="answer-content">
                              <h3>{item.q}</h3>
                              <p>{item.a}</p>
                            </div>
                          </article>
                        )
                      )}
                    </div>
                  </div>

                  <div className="slide-navigation">
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={previousSlide}
                      disabled={slideIndex === 0}
                    >
                      <ArrowLeft size={16} />
                      Previous
                    </button>

                    {slideIndex < slides.length - 1 ? (
                      <button
                        type="button"
                        className="primary-button"
                        onClick={nextSlide}
                      >
                        Next slide
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => setSection("Practice")}
                      >
                        Start practice
                        <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="section-kicker">
                    STEP 1 · LEARN
                  </div>

                  <h2>{d.title}</h2>

                  <div className="learning-card">
                    <Lightbulb size={22} />
                    <h3>Today's Concepts</h3>
                    <p>{d.concepts}</p>
                  </div>

                  <div className="learning-card">
                    <BookOpen size={22} />
                    <h3>The Business Story</h3>
                    <p>{d.hook}</p>
                  </div>

                  <div className="learning-card">
                    <Sparkles size={22} />
                    <h3>Visual Learning</h3>
                    <p>{d.visual}</p>
                  </div>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => setSection("Practice")}
                  >
                    Continue to practice
                    <ArrowRight size={16} />
                  </button>
                </>
              )}
            </section>
          )}

          {section === "Practice" && (
            <section className="lesson-panel">
              <div className="section-kicker">
                STEP 2 · PRACTICE
              </div>

              <h2>Guided Practice</h2>

              <p className="panel-description">
                Follow the practical activity below.
                Take your time and understand each step.
              </p>

              <div className="practice-card">
                <div className="practice-icon">
                  <Lightbulb size={24} />
                </div>

                <h3>Today's Guided Activity</h3>
                <p>{d.guided}</p>
              </div>

              <div className="practice-card">
                <div className="practice-icon">
                  <BookOpen size={24} />
                </div>

                <h3>Business Brief</h3>
                <p>{d.businessBrief}</p>
              </div>

              {d.steps && (
                <div className="practice-card">
                  <h3>Steps to Follow</h3>
                  <p>{d.steps}</p>
                </div>
              )}

              <button
                type="button"
                className="primary-button"
                onClick={() => setSection("Reflect")}
              >
                Continue to daily task
                <ArrowRight size={16} />
              </button>
            </section>
          )}

          {section === "Reflect" && (
            <section className="lesson-panel">
              <div className="section-kicker">
                STEP 3 · REFLECT
              </div>

              <h2>Today's Daily Challenge</h2>

              <p className="panel-description">
                Complete the task and write a short
                explanation of what you did.
              </p>

              <div className="challenge-card">
                <div className="challenge-header">
                  <span>
                    <Flame size={18} />
                    DAILY CHALLENGE
                  </span>

                  <span>+{d.xp} XP</span>
                </div>

                <h3>Your Task</h3>
                <p>{d.task}</p>

                {d.deliverable && (
                  <>
                    <h3>Expected Deliverable</h3>
                    <p>{d.deliverable}</p>
                  </>
                )}

                <h3>Your Reflection</h3>

                <textarea
                  className="task-textarea"
                  rows={6}
                  value={task}
                  onChange={(event) =>
                    setTask(event.target.value)
                  }
                  placeholder="Write what you learned and how you completed today's task..."
                />

                <button
                  type="button"
                  className="primary-button complete-button"
                  onClick={complete}
                  disabled={saving || done || !task.trim()}
                >
                  {done ? (
                    <>
                      <Check size={17} />
                      Day completed
                    </>
                  ) : saving ? (
                    "Saving progress..."
                  ) : (
                    <>
                      Complete Day
                      <Check size={17} />
                    </>
                  )}
                </button>

                {saveMessage && (
                  <p className="save-message">
                    {saveMessage}
                  </p>
                )}
              </div>
            </section>
          )}

          <div className="lesson-footer">
            <Link
              href={n > 1 ? `/day/${n - 1}` : "/"}
              className="secondary-button"
            >
              <ArrowLeft size={16} />
              Previous day
            </Link>

            <Link
              href={n < 90 ? `/day/${n + 1}` : "/"}
              className="primary-button"
            >
              {n === 90 ? "Return home" : "Next day"}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
