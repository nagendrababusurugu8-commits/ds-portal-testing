"use client";

import Link from "next/link";
import { useParams } from "next/navigation";`Topic ${selectedTopicIndex + 1} of ${allTopics.length}`
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, Check, Compass, MessageCircle,
  ShieldCheck, Sparkles, Clock3, Zap, BarChart3, Target,
  ClipboardList, Brain, Lightbulb
} from "lucide-react";
import content from "@/data/course.json";
import { lessons } from "@/data/lessons";

type Day = {
  day: number; week: number; world: string; title: string; kind: string;
  concepts: string; hook: string; visual: string; guided: string; task: string;
  mcqFocus: string; watchOut: string; businessBrief: string; steps: string;
  deliverable: string; quizFocus: string; minutes: number; xp: number;
};
type Topic = { heading: string; explanation: string; example: string };
type LessonSlide = { title: string; topics: Topic[] };
type Question = { question: string; options: string[]; answer: number; explanation: string };
type Lesson = {
  title: string; introduction: string; slides: LessonSlide[];
  practice: string[]; task: string; reflection: string; quiz: Question[];
};
const days = content as Day[];

const bossQuestions: Question[] = [
  { question: "What is the correct order of the data analysis cycle?", options: ["Ask, Collect, Clean, Analyse, Visualise, Decide", "Collect, Ask, Visualise, Clean, Decide, Analyse", "Clean, Ask, Decide, Collect, Analyse, Visualise", "Ask, Analyse, Collect, Decide, Clean, Visualise"], answer: 0, explanation: "Start with a question, then collect and prepare data before analysing and communicating." },
  { question: "A column contains values such as 120, 150 and 180. What type of data is this?", options: ["Text", "Numerical", "Boolean", "Image"], answer: 1, explanation: "These values represent quantities and are numerical data." },
  { question: "Which layout follows the tidy-data rule?", options: ["One row per record and one column per variable", "One row per variable", "Several values in one cell", "Merged cells for every category"], answer: 0, explanation: "Tidy data keeps each record in a row and each variable in a column." },
  { question: "What does $A$1 mean in a spreadsheet formula?", options: ["Relative reference", "Absolute reference", "Text value", "Named range"], answer: 1, explanation: "The dollar signs lock both the column and row when copying the formula." },
  { question: "Which formula adds values in B2 through B20?", options: ["=COUNT(B2:B20)", "=SUM(B2:B20)", "=AVERAGE(B2:B20)", "=MAX(B2:B20)"], answer: 1, explanation: "SUM adds the numeric values in a range." },
  { question: "You need to show monthly sales movement over time. Which chart is usually best?", options: ["Line chart", "Pie chart", "Histogram", "Scatter chart"], answer: 0, explanation: "A line chart makes changes and trends over time easy to see." },
  { question: "Which feature displays only rows that meet a condition without changing their order?", options: ["Sort", "Filter", "Merge", "Freeze"], answer: 1, explanation: "A filter temporarily hides rows that do not meet the selected condition." },
  { question: "A formula is copied down, but every row must use the same tax rate in cell F1. Which reference should be used?", options: ["F1", "$F$1", "F$1 only", "$F1 only"], answer: 1, explanation: "$F$1 locks both the column and row." },
  { question: "The manager wants the top 10 salespeople. What should you use?", options: ["Top 10 rule or sort descending", "Remove duplicates", "Text-to-columns", "A histogram"], answer: 0, explanation: "A Top 10 rule or descending sort identifies the highest performers." },
  { question: "A bar chart's vertical axis starts at 95 instead of zero and exaggerates a small difference. What is the issue?", options: ["Tidy data", "Misleading axis", "Absolute reference", "Data validation"], answer: 1, explanation: "A truncated axis can make small differences look much larger." },
  { question: "Which formula counts non-empty cells, including text?", options: ["COUNT", "COUNTA", "SUM", "MIN"], answer: 1, explanation: "COUNTA counts all non-empty cells; COUNT counts numeric cells." },
  { question: "Which is the safest way to sort a table by region and then revenue?", options: ["Sort only the region column", "Use a multi-level sort on the whole table", "Move cells manually", "Filter out half the rows"], answer: 1, explanation: "A multi-level sort keeps each row together while applying both sort keys." },
  { question: "A formula should show 'High' when sales exceed 5000. Which function is appropriate?", options: ["IF", "SUM", "COUNT", "MIN"], answer: 0, explanation: "IF tests a condition and returns one result when true and another when false." },
  { question: "Which chart is designed to show the distribution of a numerical variable in bins?", options: ["Line chart", "Histogram", "Pie chart", "Stacked bar"], answer: 1, explanation: "A histogram groups numerical values into intervals to show their distribution." },
  { question: "A dataset has one row per customer, but the customer's city and state are combined in one cell. What tidy-data improvement is best?", options: ["Merge more cells", "Split city and state into separate columns", "Delete the customer rows", "Turn all values into dates"], answer: 1, explanation: "Each variable should have its own column." }
];

const projectSlides: LessonSlide[] = [
  { title: "Project brief: track your money", topics: [
    { heading: "Business goal", explanation: "Build a personal finance dashboard using three months of expenses. The dashboard should help explain where money goes and what action to take.", example: "Compare food, travel, rent and shopping expenses across three months." },
    { heading: "Collect 90+ records", explanation: "Use your own transactions or the sample data. Each row should represent one expense and include a date, category, amount, payment mode and note.", example: "2026-10-04 | Food | ₹450 | UPI | Lunch." },
    { heading: "Prepare the data", explanation: "Check dates and amounts, remove accidental duplicates and use consistent category names. Keep an untouched copy of the raw data.", example: "Use one category name such as 'Travel', not 'travel', 'Travelling' and 'Trip'." }
  ]},
  { title: "Summarise and analyse", topics: [
    { heading: "Category summary", explanation: "Use spreadsheet formulas or a pivot table to calculate total spending for each category.", example: "Food ₹8,500; Travel ₹3,200; Rent ₹15,000." },
    { heading: "Monthly summary", explanation: "Group expenses by month to see whether total spending is rising or falling.", example: "October ₹22,000; November ₹24,500; December ₹21,800." },
    { heading: "Use formulas and pivots", explanation: "Create category and month summaries with formulas, then build at least one pivot table to explore the data.", example: "A pivot table can show total amount by category and month." }
  ]},
  { title: "Build your dashboard", topics: [
    { heading: "Trend chart", explanation: "Use a line chart to show how total expenses change month by month.", example: "A line chart highlights a spending increase in November." },
    { heading: "Category share chart", explanation: "Show how spending is divided across categories. Use a clear bar chart or a simple part-to-whole chart.", example: "A bar chart makes rent, food and travel easy to compare." },
    { heading: "Top spends chart", explanation: "Highlight the largest expenses or categories so the biggest drivers are visible.", example: "Show the five highest individual expenses." }
  ]},
  { title: "KPIs and insights", topics: [
    { heading: "Total spend", explanation: "Add all expense amounts for the selected period.", example: "Total spending across three months: ₹68,300." },
    { heading: "Savings rate", explanation: "Calculate the percentage of income left after expenses. Use income data that matches the same period.", example: "(Income − Expenses) ÷ Income × 100." },
    { heading: "Biggest category", explanation: "Identify the category with the highest total spending and make it easy to spot on the dashboard.", example: "Rent is the biggest category at 35% of total expenses." }
  ]},
  { title: "Write the insight note", topics: [
    { heading: "Describe the finding", explanation: "Write what the numbers show using a specific category, month or amount.", example: "Food spending increased by ₹1,200 in November." },
    { heading: "Explain why it matters", explanation: "Connect the finding to a personal finance goal. Avoid claiming a cause unless the data supports it.", example: "Food is now the second-largest spending category." },
    { heading: "Recommend one action", explanation: "End with one realistic action that can be checked next month.", example: "Set a weekly food budget and compare actual spending against it." }
  ]},
  { title: "Submit and self-score", topics: [
    { heading: "Deliverable", explanation: "Submit an Excel or Google Sheets file containing the dashboard and a five-line insight note.", example: "Include the cleaned data, summaries, pivot table, charts and dashboard." },
    { heading: "Stretch goal", explanation: "Add a budget-versus-actual alert using conditional formatting. This is an optional extension worth up to 50 XP.", example: "Highlight a category in red when actual spending exceeds its budget." },
    { heading: "Project rubric", explanation: "Score correctness 30, insight 25, clarity and visuals 20, process 15 and creativity 10, for a total of 100.", example: "Check calculations first, then clarity, documentation and presentation." }
  ]}
];
const projectQuestions: Question[] = [
  { question: "What is the minimum number of expense rows required?", options: ["30", "50", "90", "500"], answer: 2, explanation: "The project asks for at least 90 expense rows." },
  { question: "Which chart best shows monthly spending trends?", options: ["Line chart", "Pie chart", "Histogram", "Scatter chart"], answer: 0, explanation: "A line chart shows change over time." },
  { question: "Which KPI measures the share of income left after expenses?", options: ["Total spend", "Savings rate", "Biggest category", "Average transaction"], answer: 1, explanation: "Savings rate compares the amount saved with income." },
  { question: "What is the required written insight deliverable?", options: ["A 5-line insight note with one action", "A 50-page report", "A list of formulas only", "A screenshot without explanation"], answer: 0, explanation: "The project requires a five-line insight note and one action." },
  { question: "What is the stretch goal?", options: ["Delete the raw data", "Budget-versus-actual alert with conditional formatting", "Create a login page", "Add unrelated charts"], answer: 1, explanation: "The optional stretch goal is a budget-versus-actual alert." }
];

const sectionNames = ["Learn", "Practice", "MCQ Test", "Reflect"];

export default function DayPlayer() {
  const params = useParams<{ day: string }>();
  const n = Math.max(1, Math.min(90, Number(params.day) || 1));
  const d = days[n - 1];
  const lesson = (lessons as Record<number, Lesson>)[n];
  const isBoss = n === 6;
  const isProject = n === 7;
  const daySlides = useMemo<LessonSlide[]>(() => isProject ? projectSlides : lesson?.slides ?? [], [isProject, lesson]);
  const quizQuestions = useMemo<Question[]>(() => isBoss ? bossQuestions : isProject ? projectQuestions : lesson?.quiz ?? [], [isBoss, isProject, lesson]);
  const allTopics = useMemo(() => daySlides.flatMap((slide, slideNumber) =>
    slide.topics.map((topic, topicNumber) => ({
      ...topic, slideTitle: slide.title, slideNumber, topicNumber
    }))
  ), [daySlides]);

  const [section, setSection] = useState("Learn");
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number | null>(null);
  const selectedTopic = selectedTopicIndex === null ? null : allTopics[selectedTopicIndex] ?? null;
  const [task, setTask] = useState("");
  const [practiceWork, setPracticeWork] = useState("");
  const [done, setDone] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  const [practiceXp, setPracticeXp] = useState(0);
  const [quizXp, setQuizXp] = useState(0);
  const [practiceAwarded, setPracticeAwarded] = useState(false);
  const [quizAwarded, setQuizAwarded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    setSelectedTopicIndex(null);
    setSlideIndex(0);
    setSection("Learn");
  }, [n]);

  useEffect(() => {
    let active = true;
    async function loadProgress() {
      try {
        const response = await fetch("/api/progress");
        if (!response.ok) return;
        const data = await response.json();
        const saved = (data.progress ?? []).find((item: { day: number }) => Number(item.day) === n);
        if (active && saved) {
          setDone(saved.status === "completed");
          setEarnedXp(Number(saved.xp_earned ?? 0));
          setPracticeXp(Number(saved.practice_xp_earned ?? 0));
          setQuizXp(Number(saved.quiz_xp_earned ?? 0));
          setPracticeAwarded(Number(saved.practice_xp_earned ?? 0) >= 50);
          setQuizAwarded(Boolean(saved.quiz_completed));
        }
      } catch { /* Progress can still be saved later. */ }
    }
    loadProgress();
    return () => { active = false; };
  }, [n]);

  if (!d) return <div className="day-shell"><main className="day-main"><h2>Lesson not found</h2><Link href="/">Return to Learning Space</Link></main></div>;

  const currentSlide = daySlides[slideIndex];
  const currentQuestion = quizQuestions[questionIndex];
  const title = isBoss ? "Boss Quiz + Week 1 Revision" : isProject ? "Personal Finance Tracker Dashboard" : lesson?.title ?? d.title;
  const introduction = isBoss
    ? "Test your Week 1 knowledge. You need at least 70% to pass this revision challenge."
    : isProject
      ? "Build a practical finance dashboard from three months of expense data."
      : lesson?.introduction ?? d.hook;
  const practiceItems = isBoss
    ? ["Review the Week 1 topics: analysis cycle, data types, tidy data, formulas, references, sorting, filtering and charts.", "Use each explanation to revise the concept before moving to the next question.", "After the quiz, revisit every topic you answered incorrectly."]
    : isProject
      ? ["Collect at least 90 expense rows and clean the data types.", "Create category and month summaries with formulas and a pivot table.", "Build three charts, three KPI cards and a five-line insight note."]
      : lesson?.practice ?? [d.guided, d.task];
  const taskText = isBoss
    ? "Complete all 15 questions. Read each explanation and review the topics you missed. A score of 11/15 (about 70%) or higher is the target to pass."
    : isProject
      ? "Submit an Excel or Google Sheets file with 90+ expense rows, cleaned data, category/month summaries, a pivot table, three charts, KPI cards (total spend, savings rate, biggest category) and a five-line insight note with one action. Stretch: add a budget-vs-actual conditional-formatting alert."
      : lesson?.task ?? d.task;
  const reflectionText = isBoss
    ? "Which Week 1 topic was most difficult? What will you revise before continuing?"
    : isProject
      ? "What is the strongest insight in your dashboard? What action would you take based on it?"
      : lesson?.reflection ?? "What concept did you learn today? Give one practical example.";

  async function savePractice() {
    if (saving) return;
    if (practiceAwarded) { setSection("MCQ Test"); return; }
    if (!practiceWork.trim()) { setSaveMessage("Please enter your practice answers before saving."); return; }
    setSaving(true); setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ day: n, action: "practice", taskResponse: practiceWork })
      });
      if (!response.ok) throw new Error("Practice progress could not be saved.");
      const data = await response.json();
      const value = Number(data.progress?.practice_xp_earned ?? 50);
      setPracticeXp(value);
      setEarnedXp(Number(data.progress?.xp_earned ?? value + quizXp));
      setPracticeAwarded(true);
      setSaveMessage(`Practice saved. You earned ${value} XP.`);
      setSection("MCQ Test");
    } catch { setSaveMessage("Unable to save practice. Please try again."); }
    finally { setSaving(false); }
  }

  async function complete() {
    if (saving || done || !task.trim()) return;
    setSaving(true); setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          day: n, action: "complete", status: "completed",
          taskResponse: `PRACTICE ANSWERS:\n${practiceWork}\n\nREFLECTION ANSWERS:\n${task}`
        })
      });
      if (!response.ok) throw new Error("Progress could not be saved.");
      const data = await response.json();
      const total = Number(data.progress?.xp_earned ?? practiceXp + quizXp);
      setEarnedXp(total); setDone(true);
      setSaveMessage(`Your progress has been saved! Total XP earned: ${total}.`);
    } catch { setSaveMessage("Unable to save progress. Please try again."); }
    finally { setSaving(false); }
  }

  function submitAnswer() {
    if (selected === null || submitted || !currentQuestion) return;
    setSubmitted(true);
    setAnswers((old) => [...old, selected]);
    if (selected === currentQuestion.answer) setScore((value) => value + 1);
  }

  async function nextQuestion() {
    if (!currentQuestion || selected === null) return;
    const finalScore = score;
    if (questionIndex < quizQuestions.length - 1) {
      setQuestionIndex((value) => value + 1); setSelected(null); setSubmitted(false); return;
    }
    const percent = Math.round((finalScore / quizQuestions.length) * 100);
    setSaving(true); setSaveMessage("");
    try {
      if (!quizAwarded) {
        const response = await fetch("/api/progress", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ day: n, action: "quiz", score: finalScore })
        });
        if (!response.ok) throw new Error("Quiz score could not be saved.");
        const data = await response.json();
        const value = Number(data.progress?.quiz_xp_earned ?? finalScore * 10);
        setQuizXp(value); setEarnedXp(Number(data.progress?.xp_earned ?? practiceXp + value));
        setQuizAwarded(true);
      }
      setSaveMessage(`Quiz completed: ${finalScore}/${quizQuestions.length} (${percent}%). ${isBoss ? percent >= 70 ? "You passed the Week 1 revision target." : "Review the explanations and retry your revision." : "Your quiz result has been saved."}`);
      setSection("Reflect");
    } catch { setSaveMessage("Your quiz is complete, but the score could not be saved. Please try again."); }
    finally { setSaving(false); }
  }

  return (
    <div className="day-shell">
      <aside className="sidebar">
        <Link className="brand" href="/"><div className="brand-mark">E</div><div><div className="brand-name">E-Learning Platform</div><div className="brand-sub">LEARN WITHOUT LIMITS</div></div></Link>
        <div className="side-label">TODAY'S MISSION</div>
        <nav className="nav-list">
          <Link className="nav-link active" href={`/day/${n}`}><BookOpen size={18}/>Day {n}</Link>
          <Link className="nav-link" href="/?tab=journey"><Compass size={18}/>Learning path</Link>
          <Link className="nav-link" href="/mentor"><MessageCircle size={18}/>Ask your mentor</Link>
        </nav>
        <div className="profile-mini"><div className="avatar">E</div><div className="profile-copy"><b>Student account</b><span>Learning profile</span></div></div>
      </aside>
      <main className="day-main">
        <header className="topbar"><Link href="/" className="crumb"><ArrowLeft size={13}/> Learning space <span>/</span> <b>Day {n}</b></Link><span className="xp-pill"><Zap size={15}/> {earnedXp > 0 ? `${earnedXp} XP earned` : `${d.xp} XP available`}</span></header>
        <div className="day-content">
          <section className="day-hero">
            <div className="day-hero-copy">
              <div className="day-eyebrow">DAY {String(n).padStart(2, "0")} · DATA ANALYST ACADEMY</div>
              <div className="day-xp"><Sparkles size={15}/> {earnedXp > 0 ? `${earnedXp} XP earned` : `+${d.xp} XP available`}</div>
              <h1>{title}</h1><p>{introduction}</p>
              <div className="hero-meta"><span><Clock3 size={15}/> {d.minutes || 75} minutes</span><span><ShieldCheck size={15}/> Beginner friendly</span></div>
            </div>
            <div className="day-hero-art"><div className="hero-art-orbit orbit-a"/><div className="hero-art-orbit orbit-b"/><div className="hero-art-icon"><BarChart3 size={66}/></div><span className="art-spark spark-a">✦</span><span className="art-spark spark-b">✧</span></div>
          </section>
          <section className="journey-section">
            <div className="day-section-heading"><div><span className="day-kicker">YOUR LEARNING PROGRESS</span><h2>Today's learning journey</h2><p>Learn the concepts, practise, test and reflect.</p></div><div className="journey-xp"><Zap size={14}/> {earnedXp > 0 ? `${earnedXp} XP earned` : `${d.xp} XP available`}</div></div>
            <div className="journey-steps">{sectionNames.map((name, index) => <button key={name} className={`journey-step ${section === name ? "selected" : ""} ${index < sectionNames.indexOf(section) ? "visited" : ""}`} onClick={() => setSection(name)} type="button"><span className="step-number">{index < sectionNames.indexOf(section) ? <Check size={16}/> : `0${index + 1}`}</span><span className="step-copy"><b>{name}</b><small>{[`${daySlides.length || 6} learning slides`, "Guided activity and daily task", `${quizQuestions.length} questions`, "Short answers"][index]}</small></span><ArrowRight className="step-arrow" size={16}/></button>)}</div>
          </section>
          <section className="lesson-workspace">
            <div className="workspace-heading"><div><span className="day-kicker">{section === "Learn" ? "LEARNING SLIDES" : `STEP 0${sectionNames.indexOf(section) + 1} · ${section.toUpperCase()}`}</span><h2>{section === "Learn" ? (selectedTopic ? `Topic ${(selectedTopicIndex ?? 0) + 1} of ${allTopics.length}` : "Explore the learning topics") : section === "Practice" ? "Put your learning into action" : section === "MCQ Test" ? "Check your understanding" : "Reflect on what you learned"}</h2></div><span className="mode-pill"><Sparkles size={14}/> {section}</span></div>
            <div className="workspace-progress"><div style={{width: `${section === "Learn" ? ((slideIndex + 1) / Math.max(daySlides.length, 1)) * 100 : section === "MCQ Test" ? ((questionIndex + (submitted ? 1 : 0)) / Math.max(quizQuestions.length, 1)) * 100 : section === "Practice" ? 70 : done ? 100 : 85}%`}}/></div>

            {section === "Learn" && <div className="learning-area">
              {allTopics.length === 0 ? (
                <div className="topic-empty-state">
                  <div className="topic-empty-icon"><BookOpen size={28}/></div>
                  <span className="topic-eyebrow">WEEK 1 REVISION</span>
                  <h2>Today's focus is the revision challenge</h2>
                  <p>Use the Practice section to review the Week 1 topics, then complete the boss quiz.</p>
                  <button className="day-primary-btn" type="button" onClick={() => setSection("Practice")}>Open revision guide <ArrowRight size={16}/></button>
                </div>
              ) : selectedTopic ? (
                <article className="full-topic-card">
                  <div className="full-topic-top">
                    <button className="day-secondary-btn" type="button" onClick={() => setSelectedTopicIndex(null)}><ArrowLeft size={16}/> Back to Topics</button>
                    <span className="topic-position">TOPIC {String(selectedTopicIndex + 1).padStart(2, "0")} / {String(allTopics.length).padStart(2, "0")}</span>
                  </div>
                  <div className="full-topic-heading">
                    <span className="topic-eyebrow">{selectedTopic.slideTitle}</span>
                    <h1>{selectedTopic.heading}</h1>
                    <p>Learn the idea, understand why it matters, and connect it to a real business example.</p>
                  </div>
                  <section className="full-topic-section">
                    <span className="topic-section-label">01 · SIMPLE EXPLANATION</span>
                    <h2>What does it mean?</h2>
                    <p>{selectedTopic.explanation}</p>
                  </section>
                  <section className="full-topic-section example-section">
                    <span className="topic-section-label">02 · PRACTICAL EXAMPLE</span>
                    <h2>See it in action</h2>
                    <p>{selectedTopic.example}</p>
                  </section>
                  <section className="full-topic-section">
                    <span className="topic-section-label">03 · LEARNING DIAGRAM</span>
                    <h2>Connect the concept to a decision</h2>
                    <div className="learning-diagram">
                      <div className="diagram-box"><span>CONCEPT</span><b>{selectedTopic.heading}</b><p>Understand the key idea.</p></div>
                      <div className="diagram-arrow"><ArrowRight size={22}/></div>
                      <div className="diagram-box"><span>EVIDENCE</span><b>Use the example</b><p>{selectedTopic.example}</p></div>
                      <div className="diagram-arrow"><ArrowRight size={22}/></div>
                      <div className="diagram-box diagram-result"><span>APPLY</span><b>Make a better decision</b><p>Use what you learned to answer a business question.</p></div>
                    </div>
                  </section>
                  <div className="topic-navigation">
                    <button className="day-secondary-btn" type="button" disabled={selectedTopicIndex === 0} onClick={() => setSelectedTopicIndex((value) => value === null ? 0 : Math.max(0, value - 1))}><ArrowLeft size={16}/> Previous Topic</button>
                    {selectedTopicIndex < allTopics.length - 1 ? <button className="day-primary-btn" type="button" onClick={() => setSelectedTopicIndex((value) => value === null ? 0 : Math.min(allTopics.length - 1, value + 1))}>Next Topic <ArrowRight size={16}/></button> : <button className="day-primary-btn" type="button" onClick={() => { setSelectedTopicIndex(null); setSection("Practice"); }}>Finish Topics · Start Practice <ArrowRight size={16}/></button>}
                  </div>
                </article>
              ) : (
                <div className="topic-list-view">
                  <div className="topic-list-intro"><div><span className="topic-eyebrow">YOUR LEARNING LIBRARY</span><h2>Choose a topic to start learning</h2><p>Open any topic to see the full explanation, practical example and learning diagram.</p></div><span className="topic-count">{allTopics.length} TOPICS</span></div>
                  {daySlides.map((slide, slideNumber) => (
                    <section className="topic-group" key={`${slide.title}-${slideNumber}`}>
                      <div className="topic-group-heading"><span>SLIDE {String(slideNumber + 1).padStart(2, "0")}</span><h3>{slide.title}</h3></div>
                      <div className="topic-list">
                        {slide.topics.map((topic, topicNumber) => {
                          const globalIndex = allTopics.findIndex((item) => item.slideNumber === slideNumber && item.topicNumber === topicNumber);
                          return <button className="topic-list-card" type="button" key={`${topic.heading}-${topicNumber}`} onClick={() => setSelectedTopicIndex(globalIndex)}>
                            <span className="topic-list-number">{String(globalIndex + 1).padStart(2, "0")}</span>
                            <span className="topic-list-copy"><b>{topic.heading}</b><small>{topic.explanation}</small></span>
                            <span className="topic-open"><ArrowRight size={18}/></span>
                          </button>;
                        })}
                      </div>
                    </section>
                  ))}
                  <div className="topic-list-footer"><span>Take your time. You can move between topics at any time.</span><button className="day-primary-btn" type="button" onClick={() => setSection("Practice")}>Continue to Practice <ArrowRight size={16}/></button></div>
                </div>
              )}
            </div>}

            {section === "Practice" && <div className="practice-layout"><div className="practice-story"><span className="story-label"><Target size={15}/> {isBoss ? "WEEK 1 REVISION" : isProject ? "PROJECT STUDIO" : "THE ZENVO MART CASE FILE"}</span><h2>{isBoss ? "Prepare for the Boss Quiz" : isProject ? "Your project checklist" : "The business problem"}</h2><p>{d.hook || introduction}</p><div className="practice-info-grid">{practiceItems.slice(0, 3).map((item, index) => <article key={index}><div className="info-icon">{index === 0 ? <Lightbulb size={20}/> : index === 1 ? <ClipboardList size={20}/> : <BarChart3 size={20}/>}</div><h3>{["Guided activity", "Steps to follow", "Daily task"][index]}</h3><p>{item}</p></article>)}</div><div className="practice-response"><h3>Your work</h3><p>{isProject ? "Describe what you have completed or paste your project notes. Your actual spreadsheet is submitted as the project deliverable." : isBoss ? "Write down the topics you need to revise and one example for each." : d.guided}</p><textarea value={practiceWork} onChange={(event) => setPracticeWork(event.target.value)} rows={8} placeholder="Write your answers here..."/></div><p className="task-instruction"><b>Daily task:</b> {taskText}</p><button className="day-primary-btn" type="button" onClick={savePractice} disabled={saving || (!practiceAwarded && !practiceWork.trim())}>{saving ? "Saving practice..." : practiceAwarded ? "Continue to quiz" : "Save practice and earn 50 XP"} <ArrowRight size={16}/></button>{saveMessage && <p className="save-status">{saveMessage}</p>}</div><div className="practice-image"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85" alt="Retail customer shopping"/><div><b>Real-world learning</b><span>Think like a data analyst</span></div></div></div>}

            {section === "MCQ Test" && <div className="quiz-card">{currentQuestion ? <><div className="quiz-top"><span>QUESTION {questionIndex + 1} OF {quizQuestions.length}</span><span className="quiz-score">Score: {score}/{quizQuestions.length} · 10 XP per correct answer</span></div><div className="quiz-progress"><div style={{width: `${((questionIndex + (submitted ? 1 : 0)) / quizQuestions.length) * 100}%`}}/></div><h2>{currentQuestion.question}</h2><div className="quiz-options">{currentQuestion.options.map((option, index) => <button key={option} type="button" disabled={submitted} onClick={() => setSelected(index)} className={`quiz-option ${selected === index ? "chosen" : ""} ${submitted && index === currentQuestion.answer ? "correct" : ""} ${submitted && selected === index && selected !== currentQuestion.answer ? "incorrect" : ""}`}><span>{String.fromCharCode(65 + index)}</span>{option}{submitted && index === currentQuestion.answer && <Check size={17}/>}</button>)}</div>{submitted && <div className={`answer-feedback ${selected === currentQuestion.answer ? "right" : "try-again"}`}><b>{selected === currentQuestion.answer ? "Correct answer!" : "Not quite. Learn from this:"}</b><p>{currentQuestion.explanation} {selected === currentQuestion.answer ? "This correct answer is worth 10 XP." : "Use this explanation to revise the concept."}</p></div>}<div className="quiz-controls">{!submitted ? <button className="day-primary-btn" type="button" disabled={selected === null} onClick={submitAnswer}>Submit Answer <Check size={16}/></button> : <button className="day-primary-btn" type="button" onClick={nextQuestion} disabled={saving}>{saving ? "Saving..." : questionIndex === quizQuestions.length - 1 ? "Finish Quiz and save XP" : "Next Question"} <ArrowRight size={16}/></button>}</div></> : <p>Quiz questions are not available for this day.</p>}</div>}

            {section === "Reflect" && <div className="reflect-layout"><div className="reflect-copy"><span className="story-label"><Brain size={15}/> DAILY REFLECTION</span><h2>What did you learn today?</h2><p>Write short answers in your own words. Keep it simple and clear.</p><div className="reflection-prompts"><div><b>01</b><span>{reflectionText}</span></div><div><b>02</b><span>Which example helped you understand the topic?</span></div><div><b>03</b><span>How could you use this skill in a real business situation?</span></div></div></div><div className="reflect-answer"><label htmlFor="day-reflection">Your short answers</label><textarea id="day-reflection" rows={8} value={task} onChange={(event) => setTask(event.target.value)} placeholder={"1. Today I learned...\n2. One example is...\n3. I can use this skill to..."}/><div className="completion-reward"><span><Zap size={17}/> Day completion reward</span><b>{earnedXp > 0 ? `${earnedXp} XP earned` : `+${d.xp} XP available`}</b></div><button className="day-primary-btn complete-day-btn" type="button" onClick={complete} disabled={saving || done || !task.trim()}>{done ? <><Check size={17}/> Day completed</> : saving ? "Saving progress..." : <>Complete Day <ArrowRight size={16}/></>}</button>{saveMessage && <p className="save-status">{saveMessage}</p>}</div></div>}
          </section>
          <footer className="day-footer"><Link className="day-secondary-btn" href={n > 1 ? `/day/${n - 1}` : "/"}><ArrowLeft size={16}/> Previous day</Link><Link className="day-primary-btn" href={n < 90 ? `/day/${n + 1}` : "/"}>{n === 90 ? "Return home" : "Next day"} <ArrowRight size={16}/></Link></footer>
        </div>
      </main>
      <style jsx global>{`
        .day-shell{--navy:#07152f;--navy2:#0b2147;--blue:#2563eb;--cyan:#38bdf8;--day-text:#eaf1ff;--day-muted:#a9bad6;min-height:100vh;background:#071329;color:var(--day-text);display:grid;grid-template-columns:248px minmax(0,1fr)}
        .day-shell .sidebar{background:#061126;border-right:1px solid #1b3154;color:#eaf1ff;padding:22px 15px;display:flex;flex-direction:column;gap:24px}.brand{display:flex;gap:11px;align-items:center;color:white;text-decoration:none}.brand-mark{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#38bdf8,#6366f1);font-weight:900}.brand-name{font-size:13px;font-weight:900}.brand-sub{font-size:8px;letter-spacing:1.4px;color:#9eb3d4;margin-top:4px}.side-label{font-size:9px;letter-spacing:1.5px;color:#718bad;font-weight:900}.nav-list{display:grid;gap:7px}.nav-link{display:flex;align-items:center;gap:10px;padding:12px;border-radius:10px;color:#a9bad6;text-decoration:none;font-size:12px}.nav-link:hover,.nav-link.active{background:#10264a;color:#fff}.nav-link.active{box-shadow:inset 3px 0 #38bdf8}.profile-mini{margin-top:auto;display:flex;align-items:center;gap:10px;padding:12px;background:#0d2040;border:1px solid #203a62;border-radius:12px}.avatar{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:#284f87}.profile-copy{display:grid;gap:4px;font-size:10px}.profile-copy span{color:#9eb3d4}
        .day-main{background:radial-gradient(ellipse at 70% 0%,#102b57 0%,#081832 42%,#071329 75%);min-height:100vh}.topbar{height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 34px;background:rgba(6,18,39,.88);border-bottom:1px solid #1b3154}.crumb{display:flex;align-items:center;gap:8px;color:#9eb3d4;text-decoration:none;font-size:11px}.crumb b{color:#f3f7ff}.xp-pill,.journey-xp,.mode-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 12px;border-radius:30px;background:#10264a;border:1px solid #29466f;color:#8edcff;font-size:10px;font-weight:800;white-space:nowrap}
        .day-content{max-width:1450px;margin:auto;padding:34px clamp(18px,4vw,58px) 55px}.day-hero{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;min-height:275px;padding:34px 42px;border:1px solid #244879;border-radius:26px;background:linear-gradient(115deg,#0d2b59 0%,#123d78 48%,#312e81 100%);box-shadow:0 24px 70px #020b1b66}.day-hero-copy{position:relative;z-index:2;max-width:680px}.day-eyebrow,.day-kicker{font-size:10px;font-weight:900;letter-spacing:1.8px;color:#8ddcff}.day-xp{display:inline-flex;align-items:center;gap:6px;margin-top:17px;padding:7px 11px;border-radius:30px;background:#ffffff14;border:1px solid #ffffff25;color:#c7eaff;font-size:11px;font-weight:800}.day-hero h1{font-size:clamp(30px,4vw,48px);letter-spacing:-1.7px;line-height:1.08;margin:13px 0 9px;color:#fff}.day-hero p{margin:0;color:#c2d5f1;font-size:13px;line-height:1.65}.hero-meta{display:flex;gap:18px;flex-wrap:wrap;margin-top:22px;color:#c5d8f3;font-size:11px}.hero-meta span{display:flex;align-items:center;gap:7px}.day-hero-art{position:relative;width:260px;height:210px;display:grid;place-items:center;flex:none}.hero-art-orbit{position:absolute;border:1px solid #a5d9ff3d;border-radius:50%}.orbit-a{width:190px;height:190px}.orbit-b{width:145px;height:145px;border-style:dashed}.hero-art-icon{width:112px;height:112px;display:grid;place-items:center;border-radius:30px;background:linear-gradient(145deg,#4cc8fa,#6668e9);color:#fff;box-shadow:0 18px 45px #030b245e;transform:rotate(-7deg)}.art-spark{position:absolute;color:#a9e7ff;font-size:27px}.spark-a{top:15px;right:25px}.spark-b{bottom:15px;left:28px}
        .journey-section{margin-top:30px}.day-section-heading,.workspace-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:15px;margin-bottom:15px}.day-section-heading h2,.workspace-heading h2{font-size:21px;letter-spacing:-.5px;margin:6px 0 4px;color:#f3f7ff}.day-section-heading p{margin:0;color:#9eb3d4;font-size:12px}.journey-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.journey-step{min-width:0;display:flex;align-items:center;gap:11px;padding:15px 13px;text-align:left;border:1px solid #203a62;border-radius:16px;background:linear-gradient(145deg,#0c2040,#0a1a35);color:#eaf1ff;cursor:pointer;transition:.2s}.journey-step:hover,.journey-step.selected{border-color:#3b82f6;background:linear-gradient(145deg,#123568,#142b5a);transform:translateY(-2px)}.step-number{width:34px;height:34px;display:grid;place-items:center;flex:none;border-radius:11px;background:#17345f;color:#8bdcff;font-size:11px;font-weight:900}.journey-step.visited .step-number{background:#0e725e;color:#a9ffe0}.step-copy{min-width:0;display:grid;gap:4px}.step-copy b{font-size:12px}.step-copy small{font-size:9px;color:#9eb3d4}.step-arrow{margin-left:auto;color:#7396c7;flex:none}
        .lesson-workspace{margin-top:31px;padding:23px;border:1px solid #1e3a63;border-radius:23px;background:linear-gradient(145deg,#0b1d39,#09182f);box-shadow:0 20px 55px #020a1c55}.workspace-heading{align-items:center}.workspace-heading h2{font-size:22px}.workspace-progress,.quiz-progress{height:5px;border-radius:20px;background:#1a3154;overflow:hidden;margin:15px 0 20px}.workspace-progress>div,.quiz-progress>div{height:100%;border-radius:20px;background:linear-gradient(90deg,#38bdf8,#6366f1);transition:width .25s}.slide-layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(240px,.72fr);gap:16px}.slide-main-card,.slide-visual-card,.quiz-card,.reflect-answer{border:1px solid #203b64;border-radius:19px;background:#0d2142}.slide-main-card{padding:22px}.slide-title-row{display:flex;justify-content:space-between;align-items:center}.slide-label{font-size:9px;letter-spacing:1.4px;color:#72d5ff;font-weight:900}.slide-mini-progress{font-size:10px;color:#91a9ce}.slide-main-card>h2{font-size:25px;letter-spacing:-.7px;margin:13px 0 18px;color:white}.topic-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.topic-card{min-width:0;padding:15px;border:1px solid #29466f;border-radius:15px;background:linear-gradient(160deg,#102a50,#0c1e3b)}.topic-top{display:flex;align-items:center;justify-content:space-between}.topic-number{font-size:8px;font-weight:900;letter-spacing:1.1px;color:#80d9ff}.topic-icon,.info-icon{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:#183e6c;color:#83ddff}.topic-card h3{font-size:15px;margin:12px 0 8px;color:#f4f8ff}.topic-card>p{font-size:11px;line-height:1.7;color:#b5c7e1;min-height:76px;margin:0}.example-box{margin-top:13px;padding:11px;border-left:2px solid #38bdf8;border-radius:0 10px 10px 0;background:#142e53;display:grid;gap:5px}.example-box b{font-size:9px;color:#8ddcff;text-transform:uppercase;letter-spacing:1px}.example-box span{font-size:10px;line-height:1.55;color:#d3e1f5}.slide-controls,.quiz-controls{display:flex;justify-content:space-between;gap:10px;margin-top:20px}.day-primary-btn,.day-secondary-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 16px;border-radius:11px;font-size:11px;font-weight:800;text-decoration:none;transition:.18s;cursor:pointer}.day-primary-btn{border:1px solid #438ee8;background:linear-gradient(110deg,#1679c9,#5459d8);color:white;box-shadow:0 7px 18px #06132d66}.day-primary-btn:hover{filter:brightness(1.12);transform:translateY(-1px)}.day-primary-btn:disabled{opacity:.45;cursor:not-allowed;transform:none}.day-secondary-btn{border:1px solid #355276;background:#102544;color:#c4d5ed}.day-secondary-btn:hover{border-color:#5a8bc7;background:#15315a}.day-secondary-btn:disabled{opacity:.4;cursor:not-allowed}.slide-visual-card{overflow:hidden;display:flex;flex-direction:column}.visual-image-wrap{height:235px;position:relative;overflow:hidden;background:#142c4d}.visual-image-wrap img,.practice-image img{width:100%;height:100%;object-fit:cover;display:block}.visual-caption{padding:17px}.visual-caption>span{font-size:8px;letter-spacing:1.2px;color:#72d5ff;font-weight:900}.visual-caption h3{font-size:15px;margin:8px 0 5px;color:#f3f7ff}.visual-caption p{font-size:10px;line-height:1.6;color:#9eb3d4;margin:0 0 9px}.watch-out{padding:10px;border-radius:9px;background:#142f54}.watch-out b{color:#8ddcff}.slide-dots{display:flex;gap:7px;padding:0 17px 17px;margin-top:auto}.slide-dots button{width:21px;height:5px;padding:0;border:0;border-radius:20px;background:#365276;cursor:pointer}.slide-dots button.active{width:38px;background:#38bdf8}
        .practice-layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(230px,.65fr);gap:16px}.practice-story{padding:22px;border:1px solid #203b64;border-radius:18px;background:#0d2142}.story-label{display:inline-flex;align-items:center;gap:7px;color:#85dcff;font-size:9px;font-weight:900;letter-spacing:1.2px}.practice-story h2,.reflect-copy h2{font-size:24px;color:#fff;margin:13px 0 8px}.practice-story>p,.reflect-copy>p{font-size:12px;line-height:1.7;color:#b4c6e0;margin:0;max-width:680px}.practice-info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0}.practice-info-grid article{padding:14px;border:1px solid #29466f;border-radius:14px;background:#10284b}.practice-info-grid h3{font-size:12px;color:#f0f6ff;margin:10px 0 6px}.practice-info-grid p{font-size:10px;line-height:1.6;color:#a9bedc;margin:0}.practice-response{margin:18px 0;padding:16px;border:1px solid #29466f;border-radius:14px;background:#10284b}.practice-response h3{margin:0 0 7px;color:#f0f6ff;font-size:14px}.practice-response p,.task-instruction{margin:0 0 12px;color:#a9bedc;font-size:10px;line-height:1.7}.practice-response textarea,.reflect-answer textarea{width:100%;resize:vertical;min-height:150px;border:1px solid #345276;border-radius:12px;background:#081a34;color:#f2f7ff;padding:13px;font:inherit;font-size:11px;line-height:1.7;outline:none}.practice-response textarea:focus,.reflect-answer textarea:focus{border-color:#48a9ef;box-shadow:0 0 0 3px #38bdf822}.practice-response textarea::placeholder,.reflect-answer textarea::placeholder{color:#7088aa}.practice-image{min-height:300px;position:relative;overflow:hidden;border:1px solid #29466f;border-radius:18px;background:#122849}.practice-image>div{position:absolute;bottom:17px;left:17px;display:grid;gap:5px}.practice-image b{font-size:14px;color:white}.practice-image span{font-size:10px;color:#c2d8f5}.quiz-card{max-width:820px;margin:0 auto;padding:23px}.quiz-top{display:flex;justify-content:space-between;color:#82d9ff;font-size:9px;font-weight:900;letter-spacing:1.2px}.quiz-score{color:#b4c7e4;letter-spacing:0}.quiz-card h2{font-size:21px;line-height:1.4;color:white;margin:22px 0}.quiz-options{display:grid;gap:9px}.quiz-option{width:100%;display:flex;align-items:center;gap:11px;padding:13px;text-align:left;border:1px solid #2a476e;border-radius:12px;background:#102747;color:#d9e6f8;font-size:11px;cursor:pointer}.quiz-option>span{width:25px;height:25px;display:grid;place-items:center;flex:none;border-radius:8px;background:#1b3b64;color:#8edcff;font-size:10px;font-weight:900}.quiz-option.chosen{border-color:#4da8f5;background:#14365e}.quiz-option.correct{border-color:#26b889;background:#103d3b}.quiz-option.incorrect{border-color:#df777d;background:#422632}.quiz-option svg{margin-left:auto;color:#79f0c6}.answer-feedback{margin-top:15px;padding:13px;border-radius:11px;font-size:11px}.answer-feedback p{margin:5px 0 0;line-height:1.6}.answer-feedback.right{background:#103c37;color:#a8f5dc}.answer-feedback.try-again{background:#3c2c36;color:#ffd2cf}.quiz-controls{justify-content:flex-end}.reflect-layout{display:grid;grid-template-columns:1fr 1fr;gap:16px}.reflect-copy{padding:22px;border:1px solid #203b64;border-radius:18px;background:linear-gradient(145deg,#102a50,#0c1e3b)}.reflection-prompts{display:grid;gap:10px;margin-top:22px}.reflection-prompts>div{display:flex;gap:12px;align-items:center;padding:12px;border-radius:12px;background:#16345b;color:#d8e6f8;font-size:11px}.reflection-prompts b{color:#71d5ff;font-size:10px}.reflect-answer{padding:20px}.reflect-answer label{display:block;margin-bottom:9px;font-size:11px;font-weight:800;color:#dce9fb}.completion-reward{display:flex;justify-content:space-between;align-items:center;margin:15px 0;padding:12px;border-radius:11px;background:#142f54;color:#bcd2ee;font-size:10px}.completion-reward span{display:flex;align-items:center;gap:7px}.completion-reward b{color:#8ee0ff;font-size:12px}.complete-day-btn{width:100%}.save-status{font-size:10px;color:#8ee0c4}.day-footer{display:flex;justify-content:space-between;gap:12px;margin-top:20px}.day-shell .day-footer a{color:white}
        @media(max-width:1050px){.journey-steps{grid-template-columns:repeat(2,1fr)}.slide-layout{grid-template-columns:1fr}.slide-visual-card{display:grid;grid-template-columns:1fr 1fr}.visual-image-wrap{height:100%;min-height:220px}.slide-dots{grid-column:1/-1}}
        @media(max-width:760px){.day-shell{display:block}.day-shell .sidebar{position:fixed;z-index:40;top:auto;bottom:0;left:0;right:0;height:66px;padding:6px 8px;background:#061126;display:block}.day-shell .brand,.day-shell .side-label,.day-shell .profile-mini{display:none}.day-shell .nav-list{height:100%;display:flex;align-items:center;justify-content:space-around;gap:1px}.day-shell .nav-link{flex-direction:column;gap:3px;padding:5px 9px;font-size:9px}.topbar{height:60px;padding:0 15px}.day-content{padding:20px 13px 90px}.day-hero{padding:24px 20px;min-height:230px}.day-hero-art{width:125px;height:145px;transform:scale(.75);margin-right:-18px}.day-hero h1{font-size:30px}.day-hero p{font-size:11px}.hero-meta{gap:10px;font-size:9px}.journey-steps{grid-template-columns:1fr 1fr;gap:8px}.journey-step{padding:11px 9px;gap:8px}.step-copy b{font-size:10px}.step-copy small{font-size:8px}.day-section-heading{align-items:flex-start}.lesson-workspace{padding:13px;margin-top:23px}.workspace-heading h2{font-size:18px}.slide-main-card{padding:14px}.slide-main-card>h2{font-size:21px}.topic-grid{grid-template-columns:1fr}.topic-card>p{min-height:0}.slide-visual-card{display:flex}.visual-image-wrap{height:190px;min-height:0}.practice-layout,.reflect-layout{grid-template-columns:1fr}.practice-info-grid{grid-template-columns:1fr}.practice-image{min-height:210px}.quiz-card{padding:15px}.quiz-card h2{font-size:18px}.day-footer{margin-bottom:8px}}
        @media(prefers-reduced-motion:reduce){.day-shell *{scroll-behavior:auto!important;transition:none!important}}

        /* Updated learning theme: clean light surfaces with teal and indigo accents */
        .day-shell{--day-text:#17243b;--day-muted:#64748b;background:#f3f7fb;color:#17243b}
        .day-shell .sidebar{background:#10243a;border-right-color:#203a54;color:#f8fbff}
        .day-shell .brand-mark{background:linear-gradient(135deg,#14b8a6,#2563eb)}
        .day-shell .nav-link{color:#c0d1e2}.day-shell .nav-link:hover,.day-shell .nav-link.active{background:#1c3a53;color:#fff}.day-shell .nav-link.active{box-shadow:inset 3px 0 #2dd4bf}
        .day-shell .profile-mini{background:#18334d;border-color:#31516b}.day-shell .profile-copy span{color:#a9c0d4}
        .day-main{background:radial-gradient(ellipse at 75% 0%,#d8f4f0 0%,#eef5fb 42%,#f5f7fb 78%)}
        .day-shell .topbar{background:rgba(255,255,255,.88);border-color:#dce6ef}.day-shell .crumb{color:#64748b}.day-shell .crumb b{color:#17243b}
        .day-shell .xp-pill,.journey-xp,.mode-pill{background:#e5f7f4;border-color:#b7e7df;color:#087f72}
        .day-hero{border-color:#b9e5df;background:linear-gradient(115deg,#0f766e 0%,#0d9488 48%,#3157a4 100%);box-shadow:0 22px 55px #174b5b20}
        .day-eyebrow,.day-kicker{color:#d1faf4}.day-hero p,.hero-meta{color:#e0f2fe}.day-xp{background:#ffffff20;border-color:#ffffff35;color:#e6fffb}
        .journey-xp{background:#e5f7f4;border-color:#b7e7df;color:#087f72}
        .journey-step{border-color:#dce6ef;background:linear-gradient(145deg,#fff,#f7fafc);color:#1e293b;box-shadow:0 5px 16px #18324a0a}.journey-step:hover,.journey-step.selected{border-color:#54b8aa;background:linear-gradient(145deg,#e7f8f5,#eef4ff);box-shadow:0 10px 24px #0f766e14}.step-number{background:#e2f4f1;color:#087f72}.journey-step.visited .step-number{background:#d8f5e8;color:#087f55}.step-copy small{color:#64748b}.step-arrow{color:#64849b}
        .lesson-workspace{border-color:#dce6ef;background:rgba(255,255,255,.88);box-shadow:0 18px 45px #203c550d}.day-section-heading h2,.workspace-heading h2{color:#17243b}.day-section-heading p{color:#64748b}.workspace-progress,.quiz-progress{background:#e5edf4}.workspace-progress>div,.quiz-progress>div{background:linear-gradient(90deg,#14b8a6,#2563eb)}
        .day-primary-btn{border-color:#0f9488;background:linear-gradient(110deg,#0f9488,#2563eb);box-shadow:0 7px 18px #0f766e20}.day-secondary-btn{border-color:#cbd8e3;background:#fff;color:#334155}.day-secondary-btn:hover{border-color:#74c7bb;background:#f0fbf9}
        .learning-area{min-height:280px}.topic-list-view,.full-topic-card,.topic-empty-state{padding:24px;border:1px solid #dce6ef;border-radius:20px;background:#fff;box-shadow:0 12px 32px #1e3a4a0a}.topic-list-intro{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:22px}.topic-eyebrow,.topic-section-label{font-size:9px;font-weight:900;letter-spacing:1.5px;color:#0f9488}.topic-list-intro h2,.topic-empty-state h2{font-size:24px;letter-spacing:-.6px;color:#17243b;margin:7px 0}.topic-list-intro p,.topic-empty-state p{font-size:12px;line-height:1.7;color:#64748b;margin:0}.topic-count,.topic-position{padding:8px 11px;border-radius:20px;background:#e5f7f4;color:#087f72;font-size:9px;font-weight:900;white-space:nowrap}
        .topic-group{margin-top:22px}.topic-group-heading{display:flex;align-items:center;gap:12px;margin-bottom:10px}.topic-group-heading>span{font-size:9px;letter-spacing:1px;font-weight:900;color:#0f9488}.topic-group-heading h3{margin:0;color:#26364a;font-size:15px}.topic-list{display:grid;gap:9px}.topic-list-card{width:100%;display:flex;align-items:center;gap:14px;padding:15px;text-align:left;border:1px solid #e1e9f0;border-radius:14px;background:#fbfdff;color:#17243b;cursor:pointer;transition:.18s}.topic-list-card:hover{transform:translateY(-2px);border-color:#76cfc2;background:#f0fbf9;box-shadow:0 9px 22px #0f766e12}.topic-list-number{width:38px;height:38px;display:grid;place-items:center;flex:none;border-radius:12px;background:#e3f5f1;color:#0f9488;font-size:11px;font-weight:900}.topic-list-copy{min-width:0;display:grid;gap:5px}.topic-list-copy b{font-size:13px;color:#1e293b}.topic-list-copy small{font-size:10px;line-height:1.55;color:#64748b}.topic-open{margin-left:auto;color:#0f9488}.topic-list-footer{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-top:22px;padding-top:18px;border-top:1px solid #e6edf3}.topic-list-footer>span{font-size:10px;color:#64748b}
        .full-topic-card{padding:clamp(18px,3vw,34px)}.full-topic-top,.topic-navigation{display:flex;justify-content:space-between;align-items:center;gap:12px}.full-topic-heading{padding:34px 0 28px;border-bottom:1px solid #e6edf3}.full-topic-heading h1{font-size:clamp(27px,4vw,42px);letter-spacing:-1.2px;line-height:1.12;color:#17243b;margin:10px 0}.full-topic-heading p{max-width:700px;color:#64748b;font-size:13px;line-height:1.7;margin:0}.full-topic-section{padding:25px 0;border-bottom:1px solid #e6edf3}.full-topic-section h2{font-size:19px;color:#1e293b;margin:8px 0}.full-topic-section>p{font-size:13px;line-height:1.85;color:#475569;margin:0;max-width:900px}.example-section{padding:20px;margin:22px 0;border:1px solid #bde8e0;border-radius:15px;background:#effaf7}.example-section h2{color:#075e57}.example-section>p{color:#315b59}.learning-diagram{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:stretch;gap:10px;margin-top:16px}.diagram-box{min-width:0;padding:16px;border:1px solid #dce8ee;border-radius:14px;background:#f8fbfd}.diagram-box span{font-size:8px;letter-spacing:1.2px;font-weight:900;color:#0f9488}.diagram-box b{display:block;margin:8px 0 6px;font-size:13px;color:#203247}.diagram-box p{font-size:10px;line-height:1.6;color:#64748b;margin:0;overflow-wrap:anywhere}.diagram-result{border-color:#b8d5f8;background:#f0f6ff}.diagram-result span{color:#315bb4}.diagram-arrow{display:grid;place-items:center;color:#0f9488}.topic-navigation{margin-top:24px;padding-top:18px;border-top:1px solid #e6edf3}.topic-empty-state{text-align:center;padding:45px 24px}.topic-empty-icon{width:58px;height:58px;display:grid;place-items:center;margin:0 auto 14px;border-radius:18px;background:#e5f7f4;color:#0f9488}.topic-empty-state .day-primary-btn{margin-top:18px}
        .slide-main-card,.slide-visual-card,.quiz-card,.reflect-answer,.practice-story,.reflect-copy{border-color:#dce6ef;background:#fff}.topic-card,.practice-info-grid article,.practice-response{border-color:#e1e9f0;background:#f8fbfd}.topic-card h3,.practice-story h2,.reflect-copy h2,.quiz-card h2{color:#17243b}.topic-card>p,.practice-story>p,.reflect-copy>p,.practice-info-grid p,.practice-response p{color:#526579}.topic-number,.slide-label,.story-label,.visual-caption>span{color:#0f9488}.topic-icon,.info-icon{background:#e2f5f1;color:#0f9488}.example-box{background:#effaf7;border-left-color:#0f9488}.example-box b{color:#0f766e}.example-box span{color:#355b5a}.practice-response textarea,.reflect-answer textarea{background:#fbfdff;border-color:#cbd8e3;color:#17243b}.practice-response textarea::placeholder,.reflect-answer textarea::placeholder{color:#94a3b8}.practice-image{border-color:#dce6ef}.quiz-option{border-color:#dce6ef;background:#f8fbfd;color:#334155}.quiz-option>span{background:#e5f7f4;color:#087f72}.quiz-option.chosen{border-color:#60bdb1;background:#effaf7}.quiz-option.correct{border-color:#32b88c;background:#e8f8f0}.quiz-option.incorrect{border-color:#e58b91;background:#fff0f0}.answer-feedback.right{background:#e8f8f0;color:#176b4d}.answer-feedback.try-again{background:#fff0f0;color:#9b343d}.reflection-prompts>div{background:#eff6fb;color:#334155}.reflection-prompts b{color:#0f9488}.completion-reward{background:#e5f7f4;color:#315b59}.completion-reward b{color:#087f72}.day-shell .day-footer a{color:#fff}.save-status{color:#087f72}
        @media(max-width:760px){.topic-list-intro{align-items:flex-start;flex-direction:column}.topic-list-view{padding:15px}.topic-list-card{padding:12px;gap:10px}.topic-list-copy small{font-size:9px}.topic-list-footer{align-items:flex-start;flex-direction:column}.full-topic-top{align-items:flex-start;flex-direction:column}.learning-diagram{grid-template-columns:1fr}.diagram-arrow{transform:rotate(90deg);height:20px}.topic-navigation{align-items:stretch;flex-direction:column}.topic-navigation button{width:100%}}
      `}</style>
    </div>
  );
}
