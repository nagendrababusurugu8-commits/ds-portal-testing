
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, Check, Compass, Flame, Lightbulb,
  MessageCircle, ShieldCheck, Sparkles, Clock3, Zap, Brain, Target,
  Trophy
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
    subtitle: "Understand the building blocks of every analysis.",
    items: [
      { q: "What is Data?", a: "Data is a collection of raw facts, numbers, or details. Example: individual product prices and daily sales amounts." },
      { q: "What is Information?", a: "Information is data organised in a way that gives meaning. Example: Zenvo Mart made ₹50,000 in sales today." },
      { q: "What is an Insight?", a: "An insight is a useful finding discovered by studying information. Example: Weekend sales are higher because more customers visit the store." }
    ]
  },
  {
    title: "Understanding Data Analysis",
    subtitle: "Learn how raw data becomes useful answers.",
    items: [
      { q: "What is Data Analysis?", a: "Data Analysis is the process of collecting, cleaning, studying, and understanding data to find useful answers. Example: comparing this month's sales with last month's sales." },
      { q: "Why is Data Analysis important?", a: "It helps people find problems, understand patterns, and make better decisions using facts instead of guesses. Example: finding the reason sales decreased." },
      { q: "Where is Data Analysis used?", a: "It is used in shops, banks, hospitals, schools, and many businesses. Example: a hospital studies appointment data to reduce waiting time." }
    ]
  },
  {
    title: "The Six Steps of Data Analysis",
    subtitle: "Follow a clear process to solve a business question.",
    items: [
      { q: "What are the six steps?", a: "Ask, Collect, Clean, Analyse, Visualise, and Decide. Example: start by asking why product sales have fallen." },
      { q: "Why do we collect and clean data?", a: "Collect the information needed to answer a question. Clean it by correcting errors, duplicates, and missing values. Example: remove duplicate sales records." },
      { q: "Why do we analyse and visualise data?", a: "Analysis finds patterns and reasons. Visuals such as charts make findings easier to understand. Example: a bar chart compares sales by product." }
    ]
  },
  {
    title: "Four Types of Data Analysis",
    subtitle: "Know the four questions analysts answer.",
    items: [
      { q: "What is Descriptive Analysis?", a: "It explains what happened. Example: Zenvo Mart sold 500 products last week." },
      { q: "What is Diagnostic Analysis?", a: "It explains why something happened. Example: sales decreased because fewer customers visited the store." },
      { q: "What are Predictive and Prescriptive Analysis?", a: "Predictive estimates what may happen next. Prescriptive suggests what action to take. Example: predict lower demand and recommend a promotion." }
    ]
  },
  {
    title: "Data Analyst Roles and Tools",
    subtitle: "Explore the work and tools used by analysts.",
    items: [
      { q: "What does a Data Analyst do?", a: "A Data Analyst collects, organises, cleans, and studies data, then shares findings to help a business make decisions. Example: prepare a monthly sales report." },
      { q: "What are Excel and SQL used for?", a: "Excel organises and analyses spreadsheet data. SQL finds and retrieves information from databases. Example: use SQL to list all orders from Hyderabad." },
      { q: "What are Python and Power BI used for?", a: "Python helps automate data cleaning and analysis. Power BI creates charts and interactive dashboards. Example: build a dashboard showing monthly revenue." }
    ]
  },
  {
    title: "Apply What You Learned",
    subtitle: "Use the analysis process to solve a real business problem.",
    items: [
      { q: "What should an analyst ask when sales feel low?", a: "Ask a measurable question, such as: Which products had the biggest sales decrease this month compared with last month?" },
      { q: "How can the analyst investigate low sales?", a: "Collect sales records, check and clean the data, compare products and dates, and use charts to show results. Example: compare weekly product sales." },
      { q: "What can the business do with the findings?", a: "The manager can decide which products to promote, when to offer discounts, or where to improve stock. Example: restock a popular product before weekends." }
    ]
  }
];

const questions = [
  { q: "What is the main purpose of data analysis?", options: ["To decorate reports", "To find useful answers from data", "To collect random numbers", "To delete business records"], answer: 1, explain: "Data analysis turns raw data into useful information for better decisions." },
  { q: "Which step usually comes first in data analysis?", options: ["Create a chart", "Make a decision", "Ask a clear question", "Delete duplicates"], answer: 2, explain: "An analyst first defines the question or problem to investigate." },
  { q: "Which tool is commonly used to retrieve data from a database?", options: ["SQL", "Paint", "PowerPoint", "Calculator"], answer: 0, explain: "SQL is used to query and retrieve information from databases." },
  { q: "Which type of analysis explains why something happened?", options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"], answer: 1, explain: "Diagnostic analysis investigates causes behind an outcome." },
  { q: "What is an insight?", options: ["An unrelated guess", "A raw number", "A useful finding from data", "A file name"], answer: 2, explain: "An insight is a meaningful finding that can guide a decision." }
];

const sections = [
  { id: "Learn", label: "Learn", icon: BookOpen, detail: "6 interactive slides" },
  { id: "Practice", label: "Practice", icon: Target, detail: "Business activity" },
  { id: "MCQ", label: "MCQ Test", icon: Brain, detail: "5 quick questions" },
  { id: "Reflect", label: "Reflect", icon: Trophy, detail: "Daily challenge" }
];

export default function DayPlayer() {
  const params = useParams<{ day: string }>();
  const n = Math.max(1, Math.min(90, Number(params.day) || 1));
  const d = days[n - 1];

  const [section, setSection] = useState("Learn");
  const [slideIndex, setSlideIndex] = useState(0);
  const [task, setTask] = useState("");
  const [practiceWork, setPracticeWork] = useState("");
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<number[]>([]);
  const [practiceXp, setPracticeXp] = useState(0);
  const [quizXp, setQuizXp] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [practiceSaved, setPracticeSaved] = useState(false);
  const [quizSaved, setQuizSaved] = useState(false);

  useEffect(() => {
    async function loadProgress() {
      try {
        const response = await fetch("/api/progress");
        if (!response.ok) return;

        const data = await response.json();
        const saved = data.progress?.find((item: any) => Number(item.day) === n);

        if (saved) {
          setDone(saved.status === "completed");
          setTask(saved.task_response || "");
          setEarnedXp(Number(saved.xp_earned || 0));
          setPracticeXp(Number(saved.practice_xp_earned || 0));
          setQuizXp(Number(saved.quiz_xp_earned || 0));
          setPracticeSaved(Number(saved.practice_xp_earned || 0) > 0);
          setQuizSaved(Boolean(saved.quiz_completed));
        }
      } catch {
        console.error("Could not load progress.");
      }
    }

    loadProgress();
  }, [n]);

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
  const currentSlide = dayOneSlides[slideIndex];
  const currentQuestion = questions[questionIndex];
  const progress =
    section === "Learn"
      ? ((slideIndex + 1) / 6) * 100
      : section === "MCQ"
        ? (answered.length / questions.length) * 100
        : section === "Practice"
          ? 70
          : done ? 100 : 85;

  async function savePractice() {
    if (saving || practiceSaved || !practiceWork.trim()) return;

    setSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ day: n, action: "practice" })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save practice.");
      }

      const saved = data.progress;
      setPracticeXp(Number(saved.practice_xp_earned || 0));
      setQuizXp(Number(saved.quiz_xp_earned || 0));
      setEarnedXp(Number(saved.xp_earned || 0));
      setPracticeSaved(true);
      setSaveMessage("Practice saved! You earned 50 XP.");
      setSection("MCQ");
    } catch {
      setSaveMessage("Could not save practice. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function submitAnswer() {
    if (selected === null || submitted) return;

    setSubmitted(true);
    setAnswered((old) =>
      old.includes(questionIndex) ? old : [...old, questionIndex]
    );

    if (selected === currentQuestion.answer) {
      setScore((old) => old + 1);
    }
  }

  function nextQuestion() {
    setSelected(null);
    setSubmitted(false);
    setQuestionIndex((old) => old + 1);
  }

  async function saveQuiz() {
    if (saving || quizSaved || answered.length !== questions.length) return;

    setSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ day: n, action: "quiz", score })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save quiz.");
      }

      const saved = data.progress;
      setPracticeXp(Number(saved.practice_xp_earned || 0));
      setQuizXp(Number(saved.quiz_xp_earned || 0));
      setEarnedXp(Number(saved.xp_earned || 0));
      setQuizSaved(true);
      setSaveMessage(`Quiz saved! You earned ${score * 10} XP.`);
      setSection("Reflect");
    } catch {
      setSaveMessage("Could not save quiz. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function complete() {
    if (saving || done || !task.trim()) return;

    setSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          day: n,
          action: "complete",
          taskResponse: task
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Progress could not be saved.");
      }

      setDone(true);
      setEarnedXp(Number(data.progress?.xp_earned || earnedXp));
      setSaveMessage("Your reflection has been saved!");
    } catch {
      setSaveMessage("Unable to save progress. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link className="brand" href="/">
          <div className="brand-mark">E</div>
          <div>
            <div className="brand-name">E-Learning Platform</div>
            <div className="brand-sub">LEARN WITHOUT LIMITS</div>
          </div>
        </Link>

        <div className="side-label">TODAY&apos;S MISSION</div>
        <div className="nav-link active">
          <BookOpen size={18} />
          {d.kind === "project" ? "Project Studio" : d.kind === "boss" ? "Boss Battle" : `Day ${n}`}
        </div>
        <Link className="nav-link" href="/?tab=journey">
          <Compass size={18} />Learning path
        </Link>
        <Link className="nav-link" href="/mentor">
          <MessageCircle size={18} />Ask your mentor
        </Link>
        <div className="profile-mini">
          <div className="avatar">E</div>
          <div className="profile-copy">
            <b>Student account</b>
            <span>Learning profile</span>
          </div>
        </div>
      </aside>

      <main className="main day-one-main">
        <header className="topbar">
          <Link href="/" className="crumb">
            <ArrowLeft size={13} style={{ verticalAlign: "-2px", marginRight: 7 }} />
            Learning space
            <span style={{ padding: "0 7px", color: "#c1c7d1" }}>/</span>
            <b>Day {n}</b>
          </Link>
          <div className="day-top-pills">
            <span><Flame size={15} /> Learning mode</span>
            <span><Zap size={15} /> +{d.xp} XP</span>
          </div>
        </header>

        <div className="page-content day-one-content">
          <section className="day-hero">
            <div className="day-hero-copy">
              <div className="day-hero-kicker">
                <Sparkles size={15} /> {d.world} · WEEK {d.week}
              </div>
              <h1>Day {n}: {d.title}</h1>
              <p>Learn step by step, practise with a real business story, test your knowledge and complete today&apos;s challenge.</p>
              <div className="day-hero-meta">
                <span><Clock3 size={15} />{d.minutes} minutes</span>
                <span><Zap size={15} />+{d.xp} XP available</span>
                <span><ShieldCheck size={15} />Beginner friendly</span>
              </div>
            </div>
            <div className="day-hero-art">
              <div className="day-orbit orbit-a"></div>
              <div className="day-orbit orbit-b"></div>
              <div className="day-hero-icon"><BookOpen size={45} /></div>
              <span className="hero-star star-a">✦</span>
              <span className="hero-star star-b">✧</span>
            </div>
          </section>

          <section className="day-overview">
            <div>
              <span className="overview-label">YOUR LEARNING JOURNEY</span>
              <h2>Today&apos;s learning loop</h2>
              <p>Four steps to build your data analysis foundation.</p>
            </div>
            <div className="overview-xp"><Zap size={17} /> {d.xp} XP available</div>
          </section>

          <div className="day-xp-summary">
            <span>Practice: {practiceXp}/50 XP</span>
            <span>Quiz: {quizXp}/50 XP</span>
            <strong>Total: {earnedXp}/100 XP</strong>
          </div>

          <nav className="day-section-nav" aria-label="Lesson sections">
            {sections.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`day-section-button ${section === item.id ? "active" : ""}`}
                  onClick={() => setSection(item.id)}
                >
                  <span className="section-step">{String(index + 1).padStart(2, "0")}</span>
                  <span className="section-icon"><Icon size={18} /></span>
                  <span className="section-button-copy">
                    <b>{item.label}</b>
                    <small>{item.detail}</small>
                  </span>
                  <ArrowRight className="section-arrow" size={16} />
                </button>
              );
            })}
          </nav>

          <div className="day-progress-line">
            <div className="day-progress-top">
              <span>{section.toUpperCase()} · YOUR PROGRESS</span>
              <b>{Math.round(progress)}%</b>
            </div>
            <div className="day-progress-track">
              <div className="day-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {section === "Learn" && (
            <section className="day-section-panel">
              <div className="day-panel-heading">
                <div>
                  <span className="day-kicker">STEP 01 · LEARN</span>
                  <h2>Build your foundation</h2>
                  <p>Six short slides. Three important topics on every slide.</p>
                </div>
                <div className="slide-counter"><b>{slideIndex + 1}</b><span>/ 06</span></div>
              </div>

              {isDayOne ? (
                <>
                  <div className="slide-selector">
                    {dayOneSlides.map((slide, i) => (
                      <button
                        key={slide.title}
                        type="button"
                        onClick={() => setSlideIndex(i)}
                        className={slideIndex === i ? "selected" : ""}
                      >
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        {slide.title}
                      </button>
                    ))}
                  </div>

                  <article className={`interactive-slide slide-colour-${slideIndex % 6}`}>
                    <div className="interactive-slide-top">
                      <span>DAY 01 · LEARNING SLIDE {slideIndex + 1}</span>
                      <span><Sparkles size={14} /> CORE CONCEPTS</span>
                    </div>
                    <h2>{currentSlide.title}</h2>
                    <p className="slide-subtitle">{currentSlide.subtitle}</p>
                    <div className="slide-topic-grid">
                      {currentSlide.items.map((item, i) => (
                        <article className={`slide-topic topic-${i + 1}`} key={item.q}>
                          <div className="topic-top">
                            <span className="topic-number">0{i + 1}</span>
                            <span className="topic-tag">KEY IDEA</span>
                          </div>
                          <h3>{item.q}</h3>
                          <p>{item.a}</p>
                        </article>
                      ))}
                    </div>
                    <div className="slide-bottom-note">
                      <Lightbulb size={17} />
                      <span>Remember: understand the concept first, then connect it to a real business example.</span>
                    </div>
                  </article>

                  <div className="slide-navigation">
                    <button
                      type="button"
                      className="day-secondary-button"
                      onClick={() => setSlideIndex((v) => Math.max(0, v - 1))}
                      disabled={slideIndex === 0}
                    >
                      <ArrowLeft size={16} /> Previous slide
                    </button>
                    <div className="slide-dots">
                      {dayOneSlides.map((slide, i) => (
                        <button
                          aria-label={`Go to slide ${i + 1}`}
                          key={slide.title}
                          onClick={() => setSlideIndex(i)}
                          className={slideIndex === i ? "active" : ""}
                        />
                      ))}
                    </div>
                    {slideIndex < 5 ? (
                      <button
                        type="button"
                        className="day-primary-button"
                        onClick={() => setSlideIndex((v) => Math.min(5, v + 1))}
                      >
                        Next slide <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button type="button" className="day-primary-button" onClick={() => setSection("Practice")}>
                        Start practice <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="non-day-one-learning">
                  <div className="non-day-card"><Lightbulb size={24} /><h3>Today&apos;s Concepts</h3><p>{d.concepts}</p></div>
                  <div className="non-day-card"><BookOpen size={24} /><h3>The Business Story</h3><p>{d.hook}</p></div>
                  <div className="non-day-card"><Sparkles size={24} /><h3>Visual Learning</h3><p>{d.visual}</p></div>
                  <button className="day-primary-button" onClick={() => setSection("Practice")}>
                    Continue to practice <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </section>
          )}

          {section === "Practice" && (
            <section className="day-section-panel">
              <div className="day-panel-heading">
                <div>
                  <span className="day-kicker">STEP 02 · PRACTICE</span>
                  <h2>Put your learning into action</h2>
                  <p>Work through a simple business situation.</p>
                </div>
                <div className="practice-bubble"><Target size={25} /></div>
              </div>

              <div className="practice-feature">
                <span className="practice-label">THE ZENVO MART CASE FILE</span>
                <h2>The business problem</h2>
                <p>{d.businessBrief || "Zenvo Mart's manager says sales feel low, but the team does not know why. Your job is to investigate using data."}</p>
              </div>

              <div className="practice-cards">
                <article>
                  <span className="practice-card-icon mint"><Lightbulb size={21} /></span>
                  <h3>Guided activity</h3>
                  <p>{d.guided}</p>
                </article>
                <article>
                  <span className="practice-card-icon peach"><BookOpen size={21} /></span>
                  <h3>Steps to follow</h3>
                  <p>{d.steps || "Ask a clear question, collect relevant records, clean the data, compare results and share what you discover."}</p>
                </article>
                <article>
                  <span className="practice-card-icon lilac"><Target size={21} /></span>
                  <h3>What you should produce</h3>
                  <p>{d.deliverable || "Write one clear finding and one practical recommendation for the business."}</p>
                </article>
              </div>

              <label htmlFor="practice-work">Your practice answer</label>
              <textarea
                id="practice-work"
                className="day-reflection-input"
                rows={5}
                value={practiceWork}
                onChange={(event) => setPracticeWork(event.target.value)}
                placeholder="Write what you found and what you recommend..."
              />

              <button
                type="button"
                className="day-primary-button"
                onClick={savePractice}
                disabled={saving || practiceSaved || !practiceWork.trim()}
              >
                {practiceSaved ? "Practice completed — 50 XP" : saving ? "Saving practice..." : "Save practice and take the quiz"}
                <ArrowRight size={16} />
              </button>

              {saveMessage && <p className="save-message">{saveMessage}</p>}
            </section>
          )}

          {section === "MCQ" && (
            <section className="day-section-panel">
              <div className="day-panel-heading">
                <div>
                  <span className="day-kicker">STEP 03 · KNOWLEDGE CHECK</span>
                  <h2>Quick knowledge check</h2>
                  <p>Choose one answer for each question and check your understanding.</p>
                </div>
                <div className="quiz-score">
                  <Trophy size={20} />
                  <b>{score}/{questions.length}</b>
                  <small>Score</small>
                </div>
              </div>

              <div className="quiz-progress-row">
                <span>QUESTION {questionIndex + 1} OF {questions.length}</span>
                <span>{answered.length} answered</span>
              </div>

              {quizSaved ? (
                <div className="quiz-question-card">
                  <h3>Quiz completed!</h3>
                  <p>You earned {quizXp} XP from your quiz.</p>
                  <button type="button" className="day-primary-button" onClick={() => setSection("Reflect")}>
                    Continue to reflection <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                <div className="quiz-question-card">
                  <div className="quiz-question-number">QUESTION {String(questionIndex + 1).padStart(2, "0")}</div>
                  <h3>{currentQuestion.q}</h3>
                  <div className="quiz-options">
                    {currentQuestion.options.map((option, i) => (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        className={`quiz-option ${selected === i ? "chosen" : ""} ${submitted && i === currentQuestion.answer ? "right" : ""} ${submitted && selected === i && selected !== currentQuestion.answer ? "incorrect" : ""}`}
                        onClick={() => setSelected(i)}
                      >
                        <span>{String.fromCharCode(65 + i)}</span>
                        {option}
                        {submitted && i === currentQuestion.answer && <Check size={17} />}
                      </button>
                    ))}
                  </div>

                  {submitted && (
                    <div className={`quiz-feedback ${selected === currentQuestion.answer ? "good" : "try-again"}`}>
                      <b>{selected === currentQuestion.answer ? "Correct answer!" : "Not quite. Keep learning!"}</b>
                      <p>{currentQuestion.explain}</p>
                      {selected === currentQuestion.answer && <p>10 XP earned for this correct answer.</p>}
                    </div>
                  )}

                  <div className="quiz-actions">
                    {!submitted ? (
                      <button
                        type="button"
                        className="day-primary-button"
                        disabled={selected === null}
                        onClick={submitAnswer}
                      >
                        Check answer <Check size={16} />
                      </button>
                    ) : questionIndex < questions.length - 1 ? (
                      <button type="button" className="day-primary-button" onClick={nextQuestion}>
                        Next question <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button type="button" className="day-primary-button" onClick={saveQuiz} disabled={saving}>
                        {saving ? "Saving quiz..." : "Save quiz and continue"}
                        <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                </div>
              )}

              <p className="quiz-tip">
                <Lightbulb size={15} /> Tip: Read the explanation after each answer. It helps you remember the concept.
              </p>
              <button className="day-text-button" type="button" onClick={() => setSection("Reflect")}>
                Continue to reflection <ArrowRight size={15} />
              </button>
              {saveMessage && <p className="save-message">{saveMessage}</p>}
            </section>
          )}

          {section === "Reflect" && (
            <section className="day-section-panel">
              <div className="day-panel-heading">
                <div>
                  <span className="day-kicker">STEP 04 · REFLECT & COMPLETE</span>
                  <h2>Finish today&apos;s challenge</h2>
                  <p>Write a short response to show what you understood.</p>
                </div>
                <div className="xp-reward">
                  <Zap size={22} />
                  <b>+100</b>
                  <small>Maximum XP</small>
                </div>
              </div>

              <div className="reflection-challenge">
                <div className="reflection-challenge-top">
                  <span><Flame size={17} /> DAILY CHALLENGE</span>
                  <span>DAY {n}</span>
                </div>
                <h3>Your task</h3>
                <p>{d.task}</p>
                {d.deliverable && (
                  <>
                    <h3>Expected result</h3>
                    <p>{d.deliverable}</p>
                  </>
                )}
                <label htmlFor="day-reflection">Your reflection</label>
                <textarea
                  id="day-reflection"
                  className="day-reflection-input"
                  rows={6}
                  value={task}
                  onChange={(event) => setTask(event.target.value)}
                  placeholder="Write what you learned and how you completed today's task..."
                />
                <div className="reflection-footer">
                  <span>{task.trim().length} characters</span>
                  <button
                    type="button"
                    className="day-primary-button"
                    onClick={complete}
                    disabled={saving || done || !task.trim()}
                  >
                    {done ? <><Check size={17} /> Day completed</> : saving ? "Saving progress..." : <>Complete Day <Check size={17} /></>}
                  </button>
                </div>
                {saveMessage && <p className={`save-message ${done ? "saved" : "error"}`}>{saveMessage}</p>}
              </div>

              <div className="completion-note">
                <ShieldCheck size={19} />
                <span>Your reflection is saved to your learning progress when you complete the day.</span>
              </div>
            </section>
          )}

          <footer className="day-footer">
            <Link href={n > 1 ? `/day/${n - 1}` : "/"} className="day-secondary-button">
              <ArrowLeft size={16} /> Previous day
            </Link>
            <Link href={n < 90 ? `/day/${n + 1}` : "/"} className="day-primary-button">
              {n === 90 ? "Return home" : "Next day"} <ArrowRight size={16} />
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
