"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, Check, Compass, Flame, Lightbulb,
  MessageCircle, ShieldCheck, Sparkles, Clock3, Zap, BarChart3,
  Target, ClipboardList, Brain, Image as ImageIcon
} from "lucide-react";
import content from "@/data/course.json";

type Day = {
  day: number; week: number; world: string; title: string; kind: string;
  concepts: string; hook: string; visual: string; guided: string; task: string;
  mcqFocus: string; watchOut: string; businessBrief: string; steps: string;
  deliverable: string; quizFocus: string; minutes: number; xp: number;
};
const days = content as Day[];

const slides = [
  {
    title: "What is Data Analysis?",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    alt: "Business analytics dashboard with charts",
    topics: [
      ["Meaning", "Data analysis means collecting, cleaning and studying data to find useful information.", "Example: Checking monthly sales to understand which product sells best."],
      ["Purpose", "It helps businesses understand problems and make better decisions using facts.", "Example: Finding why customer orders are decreasing."],
      ["Simple Example", "A supermarket studies daily sales to identify popular products and customer patterns.", "Example: Discovering that milk sells more on weekends."]
    ]
  },
  {
    title: "Data, Information and Insights",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    alt: "Laptop showing a data report",
    topics: [
      ["What is Data?", "Data is a collection of raw facts, numbers or details that may not have meaning on their own.", "Example: 120, 150 and 180 are daily order counts."],
      ["What is Information?", "Information is data organised so that it becomes meaningful and easy to understand.", "Example: Orders increased from 120 to 180 during the week."],
      ["What is an Insight?", "An insight is a useful discovery that helps explain what is happening and what action may help.", "Example: Weekend promotions are bringing more customers."]
    ]
  },
  {
    title: "The Data Analysis Process",
    image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=85",
    alt: "Charts and graphs used to analyse information",
    topics: [
      ["Ask a Question", "Start by clearly defining the business problem you want to solve.", "Example: Which product had the biggest sales drop this month?"],
      ["Collect and Clean", "Gather relevant records and fix missing values, duplicates and errors.", "Example: Remove duplicate orders and correct incorrect dates."],
      ["Analyse and Decide", "Compare data, find patterns, communicate results and recommend an action.", "Example: Increase stock for products that sell quickly."]
    ]
  },
  {
    title: "Four Types of Data Analysis",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",
    alt: "Financial charts and business figures",
    topics: [
      ["Descriptive Analysis", "It explains what happened by summarising past data.", "Example: The store sold 500 items last week."],
      ["Diagnostic Analysis", "It investigates why something happened by looking for causes.", "Example: Sales fell because fewer customers visited."],
      ["Predictive and Prescriptive", "Predictive estimates what may happen; prescriptive suggests what action to take.", "Example: Forecast demand and plan a suitable discount."]
    ]
  },
  {
    title: "Data Analyst Skills and Tools",
    image: "https://images.unsplash.com/photo-1518186233392-c232efbf2373?auto=format&fit=crop&w=1200&q=85",
    alt: "Analyst working with data on a computer",
    topics: [
      ["Business Understanding", "An analyst understands the business question and identifies the data needed to answer it.", "Example: Knowing which sales figures help explain low revenue."],
      ["Excel and SQL", "Excel helps organise and analyse spreadsheets. SQL retrieves data from databases.", "Example: Use Excel to calculate totals and SQL to filter orders."],
      ["Python and Power BI", "Python supports data cleaning and automation. Power BI creates interactive reports.", "Example: Build a dashboard to track monthly sales." ]
    ]
  },
  {
    title: "Apply Data Analysis at Zenvo Mart",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    alt: "Retail store checkout and customer shopping",
    topics: [
      ["Understand the Problem", "The manager says sales feel low. Turn that statement into a clear question.", "Example: Which products had the largest sales decrease this month?"],
      ["Investigate with Data", "Collect sales records, check data quality and compare products, dates and stores.", "Example: Compare this month's sales with last month's sales."],
      ["Recommend an Action", "Share one evidence-based finding and suggest a practical next step.", "Example: Promote a product whose sales are falling but whose stock is high."]
    ]
  }
];

const questions = [
  { q: "What is the main purpose of data analysis?", options: ["To collect random numbers", "To find useful information and support decisions", "To make data larger", "To avoid business questions"], answer: 1, explain: "Correct. Data analysis turns data into useful information for better decisions." },
  { q: "Which of these is an example of raw data?", options: ["Sales increased by 20%", "A recommendation to add stock", "Daily order counts: 120, 150, 180", "A conclusion about customer behaviour"], answer: 2, explain: "Correct. Individual order counts are raw facts. Analysing them can create information." },
  { q: "Which step should come first in a data analysis task?", options: ["Create a dashboard", "Ask a clear question", "Recommend a discount", "Delete all records"], answer: 1, explain: "Correct. Start with a clear question so you know what data to collect." },
  { q: "Which type of analysis explains why something happened?", options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"], answer: 1, explain: "Correct. Diagnostic analysis investigates the reasons behind an outcome." },
  { q: "Which tool is commonly used to retrieve information from databases?", options: ["SQL", "PowerPoint", "Paint", "Calculator only"], answer: 0, explain: "Correct. SQL is used to query and retrieve data from databases." }
];

const sectionNames = ["Learn", "Practice", "MCQ Test", "Reflect"];

export default function DayPlayer() {
  const params = useParams<{ day: string }>();
  const n = Math.max(1, Math.min(90, Number(params.day) || 1));
  const d = days[n - 1];
  const [section, setSection] = useState("Learn");
  const [slideIndex, setSlideIndex] = useState(0);
  const [task, setTask] = useState("");
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  if (!d) return <div className="shell"><main className="main"><h2>Lesson not found</h2><Link href="/">Return to Learning Space</Link></main></div>;
  const isDayOne = n === 1;
  const current = slides[slideIndex];
  const currentQuestion = questions[questionIndex];

  async function complete() {
    if (saving || done) return;
    setSaving(true); setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ day: n, status: "completed", taskResponse: task, xp: d.xp })
      });
      if (!response.ok) throw new Error("Progress could not be saved.");
      setDone(true); setSaveMessage("Your progress has been saved!");
    } catch {
      setSaveMessage("Unable to save progress. Please try again.");
    } finally { setSaving(false); }
  }

  function submitAnswer() {
    if (selected === null || submitted) return;
    setSubmitted(true);
    if (selected === currentQuestion.answer) setScore((value) => value + 1);
  }
  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((value) => value + 1); setSelected(null); setSubmitted(false);
    } else { setSaveMessage(`Quiz completed! Your score: ${score + (selected === currentQuestion.answer ? 1 : 0)} / 5`); setSection("Reflect"); }
  }

  return (
    <div className="shell day-shell">
      <aside className="sidebar">
        <Link className="brand" href="/"><div className="brand-mark">E</div><div><div className="brand-name">E-Learning Platform</div><div className="brand-sub">LEARN WITHOUT LIMITS</div></div></Link>
        <div className="side-label">TODAY'S MISSION</div>
        <div className="nav-list">
          <Link className="nav-link active" href={`/day/${n}`}><BookOpen size={18} />Day {n}</Link>
          <Link className="nav-link" href="/?tab=journey"><Compass size={18} />Learning path</Link>
          <Link className="nav-link" href="/mentor"><MessageCircle size={18} />Ask your mentor</Link>
        </div>
        <div className="profile-mini"><div className="avatar">E</div><div className="profile-copy"><b>Student account</b><span>Learning profile</span></div></div>
      </aside>

      <main className="main day-main">
        <header className="topbar"><Link href="/" className="crumb"><ArrowLeft size={13} /> Learning space <span>/</span> <b>Day {n}</b></Link><div className="top-actions"><span className="xp-pill"><Zap size={15} /> +{d.xp} XP</span></div></header>
        <div className="day-content">
          <section className="day-hero">
            <div className="day-hero-copy">
              <div className="day-eyebrow">DAY {String(n).padStart(2, "0")} · DATA ANALYST ACADEMY</div>
              <div className="day-xp"><Sparkles size={15} /> +{d.xp} XP</div>
              <h1>{isDayOne ? "What is Data Analysis?" : d.title}</h1>
              <p>60–90 minutes · Learn, Practice, Test and Reflect</p>
              <div className="hero-meta"><span><Clock3 size={15}/> {d.minutes || 75} minutes</span><span><ShieldCheck size={15}/> Beginner friendly</span></div>
            </div>
            <div className="day-hero-art"><div className="hero-art-orbit orbit-a"/><div className="hero-art-orbit orbit-b"/><div className="hero-art-icon"><BarChart3 size={66}/></div><span className="art-spark spark-a">✦</span><span className="art-spark spark-b">✧</span></div>
          </section>

          <section className="journey-section">
            <div className="day-section-heading"><div><span className="day-kicker">YOUR LEARNING PROGRESS</span><h2>Today's learning journey</h2><p>Four steps to build your data analysis foundation.</p></div><div className="journey-xp"><Zap size={14}/> {d.xp} XP available</div></div>
            <div className="journey-steps">
              {sectionNames.map((name, index) => <button key={name} className={`journey-step ${section === name ? "selected" : ""} ${index < sectionNames.indexOf(section) ? "visited" : ""}`} onClick={() => setSection(name)} type="button"><span className="step-number">{index < sectionNames.indexOf(section) ? <Check size={16}/> : `0${index + 1}`}</span><span className="step-copy"><b>{name}</b><small>{["6 interactive slides", "Real-world activity", "5 questions", "Short answers"][index]}</small></span><ArrowRight className="step-arrow" size={16}/></button>)}
            </div>
          </section>

          <section className="lesson-workspace">
            <div className="workspace-heading"><div><span className="day-kicker">{section === "Learn" ? "LEARNING SLIDES" : `STEP 0${sectionNames.indexOf(section) + 1} · ${section.toUpperCase()}`}</span><h2>{section === "Learn" ? `Slide ${slideIndex + 1} of 6` : section === "Practice" ? "Put your learning into action" : section === "MCQ Test" ? "Check your understanding" : "Reflect on what you learned"}</h2></div><span className="mode-pill"><Sparkles size={14}/> {section}</span></div>
            <div className="workspace-progress"><div style={{ width: `${section === "Learn" ? ((slideIndex + 1) / 6) * 100 : section === "MCQ Test" ? ((questionIndex + (submitted ? 1 : 0)) / 5) * 100 : section === "Practice" ? 70 : done ? 100 : 85}%` }}/></div>

            {section === "Learn" && (isDayOne ? <div className="slide-layout">
              <div className="slide-main-card"><div className="slide-title-row"><span className="slide-label">SLIDE {slideIndex + 1} / 6</span><span className="slide-mini-progress">{Math.round(((slideIndex + 1) / 6) * 100)}% complete</span></div><h2>{current.title}</h2><div className="topic-grid">{current.topics.map((topic, index) => <article className="topic-card" key={topic[0]}><div className="topic-top"><span className="topic-number">TOPIC {index + 1}</span><span className="topic-icon">{index === 0 ? <BookOpen size={17}/> : index === 1 ? <Target size={17}/> : <Lightbulb size={17}/>}</span></div><h3>{topic[0]}</h3><p>{topic[1]}</p><div className="example-box"><b>Example</b><span>{topic[2].replace(/^Example:\s*/, "")}</span></div></article>)}</div><div className="slide-controls"><button className="day-secondary-btn" type="button" onClick={() => setSlideIndex((v) => Math.max(0, v - 1))} disabled={slideIndex === 0}><ArrowLeft size={16}/> Previous</button>{slideIndex < 5 ? <button className="day-primary-btn" type="button" onClick={() => setSlideIndex((v) => Math.min(5, v + 1))}>Next <ArrowRight size={16}/></button> : <button className="day-primary-btn" type="button" onClick={() => setSection("Practice")}>Start Practice <ArrowRight size={16}/></button>}</div></div>
              <aside className="slide-visual-card"><div className="visual-image-wrap"><img src={current.image} alt={current.alt}/><span className="image-caption"><ImageIcon size={13}/> VISUAL LEARNING</span></div><div className="visual-caption"><span>DAY 01 · CONCEPT VISUAL</span><h3>Learn with real-world examples</h3><p>Connect each concept to a practical business situation.</p></div><div className="slide-dots">{slides.map((s, i) => <button aria-label={`Go to slide ${i + 1}`} title={s.title} key={s.title} className={i === slideIndex ? "active" : ""} onClick={() => setSlideIndex(i)} type="button"/>)}</div></aside>
            </div> : <div className="generic-learning"><div className="generic-image"><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85" alt="Analytics dashboard"/></div><h2>{d.title}</h2><p>{d.concepts}</p><p>{d.hook}</p><button className="day-primary-btn" onClick={() => setSection("Practice")} type="button">Continue to Practice <ArrowRight size={16}/></button></div>)}

            {section === "Practice" && <div className="practice-layout"><div className="practice-story"><span className="story-label"><Target size={15}/> THE ZENVO MART CASE FILE</span><h2>The business problem</h2><p>Zenvo Mart's manager says sales feel low, but the team does not know why. Your job is to investigate using data.</p><div className="practice-info-grid"><article><div className="info-icon"><Lightbulb size={20}/></div><h3>Guided activity</h3><p>Turn 3 vague CEO statements into specific, measurable questions (who, what, when, how much).</p></article><article><div className="info-icon"><ClipboardList size={20}/></div><h3>Steps to follow</h3><p>Ask a clear question, collect relevant records, clean the data, compare results and share what you discover.</p></article><article><div className="info-icon"><BarChart3 size={20}/></div><h3>What you should produce</h3><p>Write one clear finding and one practical recommendation for the business.</p></article></div><button className="day-primary-btn" type="button" onClick={() => setSection("MCQ Test")}>I'm ready for the quiz <ArrowRight size={16}/></button></div><div className="practice-image"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85" alt="Retail customer shopping"/><div><b>Real-world learning</b><span>Think like a data analyst</span></div></div></div>}

            {section === "MCQ Test" && <div className="quiz-card"><div className="quiz-top"><span>QUESTION {questionIndex + 1} OF 5</span><span className="quiz-score">Score: {score}/5</span></div><div className="quiz-progress"><div style={{width: `${((questionIndex + (submitted ? 1 : 0)) / 5) * 100}%`}}/></div><h2>{currentQuestion.q}</h2><div className="quiz-options">{currentQuestion.options.map((option, index) => <button key={option} type="button" disabled={submitted} onClick={() => setSelected(index)} className={`quiz-option ${selected === index ? "chosen" : ""} ${submitted && index === currentQuestion.answer ? "correct" : ""} ${submitted && selected === index && selected !== currentQuestion.answer ? "incorrect" : ""}`}><span>{String.fromCharCode(65 + index)}</span>{option}{submitted && index === currentQuestion.answer && <Check size={17}/>}</button>)}</div>{submitted && <div className={`answer-feedback ${selected === currentQuestion.answer ? "right" : "try-again"}`}><b>{selected === currentQuestion.answer ? "Correct answer!" : "Not quite. Learn from this:"}</b><p>{currentQuestion.explain}</p></div>}<div className="quiz-controls">{!submitted ? <button className="day-primary-btn" type="button" disabled={selected === null} onClick={submitAnswer}>Submit Answer <Check size={16}/></button> : <button className="day-primary-btn" type="button" onClick={nextQuestion}>{questionIndex === 4 ? "Finish Quiz" : "Next Question"} <ArrowRight size={16}/></button>}</div></div>}

            {section === "Reflect" && <div className="reflect-layout"><div className="reflect-copy"><span className="story-label"><Brain size={15}/> DAILY REFLECTION</span><h2>What did you learn today?</h2><p>Write short answers in your own words. Keep it simple and clear.</p><div className="reflection-prompts"><div><b>01</b><span>What is data analysis?</span></div><div><b>02</b><span>Why do businesses use data analysis?</span></div><div><b>03</b><span>Give one example of a business question you can answer with data.</span></div></div></div><div className="reflect-answer"><label htmlFor="day-reflection">Your short answers</label><textarea id="day-reflection" rows={8} value={task} onChange={(event) => setTask(event.target.value)} placeholder="1. Data analysis means...&#10;2. Businesses use it because...&#10;3. One example is..."/><div className="completion-reward"><span><Zap size={17}/> Day completion reward</span><b>+{d.xp} XP</b></div><button className="day-primary-btn complete-day-btn" type="button" onClick={complete} disabled={saving || done || !task.trim()}>{done ? <><Check size={17}/> Day completed</> : saving ? "Saving progress..." : <>Complete Day <ArrowRight size={16}/></>}</button>{saveMessage && <p className="save-status">{saveMessage}</p>}</div></div>}
          </section>
          <footer className="day-footer"><Link className="day-secondary-btn" href={n > 1 ? `/day/${n - 1}` : "/"}><ArrowLeft size={16}/> Previous day</Link><Link className="day-primary-btn" href={n < 90 ? `/day/${n + 1}` : "/"}>{n === 90 ? "Return home" : "Next day"} <ArrowRight size={16}/></Link></footer>
        </div>
      </main>
      <style jsx global>{`
        .day-shell{--navy:#07152f;--navy2:#0b2147;--blue:#2563eb;--cyan:#38bdf8;--lav:#8b9cff;--day-text:#eaf1ff;--day-muted:#a9bad6;min-height:100vh;background:#071329;color:var(--day-text);grid-template-columns:248px minmax(0,1fr)}
        .day-shell .sidebar{background:#061126;border-right:1px solid #1b3154;color:#eaf1ff}.day-shell .brand-mark{background:linear-gradient(135deg,#38bdf8,#6366f1);color:white}.day-shell .nav-link{color:#a9bad6}.day-shell .nav-link:hover,.day-shell .nav-link.active{background:#10264a;color:#fff}.day-shell .nav-link.active{box-shadow:inset 3px 0 #38bdf8}.day-shell .profile-mini{background:#0d2040;border-color:#203a62}.day-shell .avatar{background:#284f87;color:white}.day-shell .profile-copy span{color:#9eb3d4}.day-main{background:radial-gradient(ellipse at 70% 0%,#102b57 0%,#081832 42%,#071329 75%);min-height:100vh}.day-shell .topbar{background:rgba(6,18,39,.88);border-color:#1b3154;backdrop-filter:blur(16px)}.day-shell .crumb{color:#9eb3d4}.day-shell .crumb b{color:#f3f7ff}.day-shell .xp-pill{background:#10264a;border-color:#29466f;color:#8edcff}
        .day-content{max-width:1450px;margin:auto;padding:34px clamp(18px,4vw,58px) 55px}.day-hero{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;min-height:275px;padding:34px 42px;border:1px solid #244879;border-radius:26px;background:linear-gradient(115deg,#0d2b59 0%,#123d78 48%,#312e81 100%);box-shadow:0 24px 70px #020b1b66}.day-hero:after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 80% 15%,#55bdfb28,transparent 30%),linear-gradient(90deg,transparent,#ffffff05);pointer-events:none}.day-hero-copy{position:relative;z-index:2;max-width:680px}.day-eyebrow,.day-kicker{font-size:10px;font-weight:900;letter-spacing:1.8px;color:#8ddcff}.day-xp{display:inline-flex;align-items:center;gap:6px;margin-top:17px;padding:7px 11px;border-radius:30px;background:#ffffff14;border:1px solid #ffffff25;color:#c7eaff;font-size:11px;font-weight:800}.day-hero h1{font-size:clamp(30px,4vw,48px);letter-spacing:-1.7px;line-height:1.08;margin:13px 0 9px;color:#fff}.day-hero p{margin:0;color:#c2d5f1;font-size:13px}.hero-meta{display:flex;gap:18px;flex-wrap:wrap;margin-top:22px;color:#c5d8f3;font-size:11px}.hero-meta span{display:flex;align-items:center;gap:7px}.day-hero-art{position:relative;width:260px;height:210px;display:grid;place-items:center;flex:none}.hero-art-orbit{position:absolute;border:1px solid #a5d9ff3d;border-radius:50%}.orbit-a{width:190px;height:190px}.orbit-b{width:145px;height:145px;border-style:dashed}.hero-art-icon{width:112px;height:112px;display:grid;place-items:center;border-radius:30px;background:linear-gradient(145deg,#4cc8fa,#6668e9);color:#fff;box-shadow:0 18px 45px #030b245e;transform:rotate(-7deg)}.art-spark{position:absolute;color:#a9e7ff;font-size:27px}.spark-a{top:15px;right:25px}.spark-b{bottom:15px;left:28px}
        .journey-section{margin-top:30px}.day-section-heading,.workspace-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:15px;margin-bottom:15px}.day-section-heading h2,.workspace-heading h2{font-size:21px;letter-spacing:-.5px;margin:6px 0 4px;color:#f3f7ff}.day-section-heading p{margin:0;color:#9eb3d4;font-size:12px}.journey-xp,.mode-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 12px;border-radius:30px;background:#10264a;border:1px solid #29466f;color:#8edcff;font-size:10px;font-weight:800;white-space:nowrap}.journey-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.journey-step{min-width:0;display:flex;align-items:center;gap:11px;padding:15px 13px;text-align:left;border:1px solid #203a62;border-radius:16px;background:linear-gradient(145deg,#0c2040,#0a1a35);color:#eaf1ff;transition:.2s}.journey-step:hover,.journey-step.selected{border-color:#3b82f6;background:linear-gradient(145deg,#123568,#142b5a);box-shadow:0 10px 30px #020a1c55;transform:translateY(-2px)}.step-number{width:34px;height:34px;display:grid;place-items:center;flex:none;border-radius:11px;background:#17345f;color:#8bdcff;font-size:11px;font-weight:900}.journey-step.visited .step-number{background:#0e725e;color:#a9ffe0}.step-copy{min-width:0;display:grid;gap:4px}.step-copy b{font-size:12px}.step-copy small{font-size:9px;color:#9eb3d4}.step-arrow{margin-left:auto;color:#7396c7;flex:none}
        .lesson-workspace{margin-top:31px;padding:23px;border:1px solid #1e3a63;border-radius:23px;background:linear-gradient(145deg,#0b1d39,#09182f);box-shadow:0 20px 55px #020a1c55}.workspace-heading{align-items:center}.workspace-heading h2{font-size:22px}.workspace-progress,.quiz-progress{height:5px;border-radius:20px;background:#1a3154;overflow:hidden;margin:15px 0 20px}.workspace-progress>div,.quiz-progress>div{height:100%;border-radius:20px;background:linear-gradient(90deg,#38bdf8,#6366f1);transition:width .25s}.slide-layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(240px,.72fr);gap:16px}.slide-main-card,.slide-visual-card,.quiz-card,.reflect-answer{border:1px solid #203b64;border-radius:19px;background:#0d2142}.slide-main-card{padding:22px}.slide-title-row{display:flex;justify-content:space-between;align-items:center}.slide-label{font-size:9px;letter-spacing:1.4px;color:#72d5ff;font-weight:900}.slide-mini-progress{font-size:10px;color:#91a9ce}.slide-main-card>h2{font-size:25px;letter-spacing:-.7px;margin:13px 0 18px;color:white}.topic-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.topic-card{min-width:0;padding:15px;border:1px solid #29466f;border-radius:15px;background:linear-gradient(160deg,#102a50,#0c1e3b)}.topic-top{display:flex;align-items:center;justify-content:space-between}.topic-number{font-size:8px;font-weight:900;letter-spacing:1.1px;color:#80d9ff}.topic-icon,.info-icon{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:#183e6c;color:#83ddff}.topic-card h3{font-size:15px;margin:12px 0 8px;color:#f4f8ff}.topic-card>p{font-size:11px;line-height:1.7;color:#b5c7e1;min-height:76px;margin:0}.example-box{margin-top:13px;padding:11px;border-left:2px solid #38bdf8;border-radius:0 10px 10px 0;background:#142e53;display:grid;gap:5px}.example-box b{font-size:9px;color:#8ddcff;text-transform:uppercase;letter-spacing:1px}.example-box span{font-size:10px;line-height:1.55;color:#d3e1f5}.slide-controls,.quiz-controls{display:flex;justify-content:space-between;gap:10px;margin-top:20px}.day-primary-btn,.day-secondary-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 16px;border-radius:11px;font-size:11px;font-weight:800;text-decoration:none;transition:.18s;cursor:pointer}.day-primary-btn{border:1px solid #438ee8;background:linear-gradient(110deg,#1679c9,#5459d8);color:white;box-shadow:0 7px 18px #06132d66}.day-primary-btn:hover{filter:brightness(1.12);transform:translateY(-1px)}.day-primary-btn:disabled{opacity:.45;cursor:not-allowed;transform:none}.day-secondary-btn{border:1px solid #355276;background:#102544;color:#c4d5ed}.day-secondary-btn:hover{border-color:#5a8bc7;background:#15315a}.day-secondary-btn:disabled{opacity:.4;cursor:not-allowed}.slide-visual-card{overflow:hidden;display:flex;flex-direction:column}.visual-image-wrap{height:235px;position:relative;overflow:hidden;background:#142c4d}.visual-image-wrap img,.practice-image img,.generic-image img{width:100%;height:100%;object-fit:cover;display:block}.visual-image-wrap:after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,#07172fbb)}.image-caption{position:absolute;z-index:2;bottom:13px;left:14px;display:flex;align-items:center;gap:6px;font-size:8px;letter-spacing:1.1px;font-weight:900;color:white}.visual-caption{padding:17px}.visual-caption>span{font-size:8px;letter-spacing:1.2px;color:#72d5ff;font-weight:900}.visual-caption h3{font-size:15px;margin:8px 0 5px;color:#f3f7ff}.visual-caption p{font-size:10px;line-height:1.6;color:#9eb3d4;margin:0}.slide-dots{display:flex;gap:7px;padding:0 17px 17px;margin-top:auto}.slide-dots button{width:21px;height:5px;padding:0;border:0;border-radius:20px;background:#365276;cursor:pointer}.slide-dots button.active{width:38px;background:#38bdf8}
        .practice-layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(230px,.65fr);gap:16px}.practice-story{padding:22px;border:1px solid #203b64;border-radius:18px;background:#0d2142}.story-label{display:inline-flex;align-items:center;gap:7px;color:#85dcff;font-size:9px;font-weight:900;letter-spacing:1.2px}.practice-story h2,.reflect-copy h2{font-size:24px;color:#fff;margin:13px 0 8px}.practice-story>p,.reflect-copy>p{font-size:12px;line-height:1.7;color:#b4c6e0;margin:0;max-width:680px}.practice-info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0}.practice-info-grid article{padding:14px;border:1px solid #29466f;border-radius:14px;background:#10284b}.practice-info-grid h3{font-size:12px;color:#f0f6ff;margin:10px 0 6px}.practice-info-grid p{font-size:10px;line-height:1.6;color:#a9bedc;margin:0}.practice-image{min-height:300px;position:relative;overflow:hidden;border:1px solid #29466f;border-radius:18px;background:#122849}.practice-image:after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,#07172f)}.practice-image>div{position:absolute;z-index:2;bottom:17px;left:17px;display:grid;gap:5px}.practice-image b{font-size:14px;color:white}.practice-image span{font-size:10px;color:#c2d8f5}.quiz-card{max-width:820px;margin:0 auto;padding:23px}.quiz-top{display:flex;justify-content:space-between;color:#82d9ff;font-size:9px;font-weight:900;letter-spacing:1.2px}.quiz-score{color:#b4c7e4;letter-spacing:0}.quiz-card h2{font-size:21px;line-height:1.4;color:white;margin:22px 0}.quiz-options{display:grid;gap:9px}.quiz-option{width:100%;display:flex;align-items:center;gap:11px;padding:13px;text-align:left;border:1px solid #2a476e;border-radius:12px;background:#102747;color:#d9e6f8;font-size:11px;cursor:pointer}.quiz-option>span{width:25px;height:25px;display:grid;place-items:center;flex:none;border-radius:8px;background:#1b3b64;color:#8edcff;font-size:10px;font-weight:900}.quiz-option.chosen{border-color:#4da8f5;background:#14365e}.quiz-option.correct{border-color:#26b889;background:#103d3b}.quiz-option.incorrect{border-color:#df777d;background:#422632}.quiz-option svg{margin-left:auto;color:#79f0c6}.answer-feedback{margin-top:15px;padding:13px;border-radius:11px;font-size:11px}.answer-feedback p{margin:5px 0 0;line-height:1.6}.answer-feedback.right{background:#103c37;color:#a8f5dc}.answer-feedback.try-again{background:#3c2c36;color:#ffd2cf}.quiz-controls{justify-content:flex-end}.reflect-layout{display:grid;grid-template-columns:1fr 1fr;gap:16px}.reflect-copy{padding:22px;border:1px solid #203b64;border-radius:18px;background:linear-gradient(145deg,#102a50,#0c1e3b)}.reflection-prompts{display:grid;gap:10px;margin-top:22px}.reflection-prompts>div{display:flex;gap:12px;align-items:center;padding:12px;border-radius:12px;background:#16345b;color:#d8e6f8;font-size:11px}.reflection-prompts b{color:#71d5ff;font-size:10px}.reflect-answer{padding:20px}.reflect-answer label{display:block;margin-bottom:9px;font-size:11px;font-weight:800;color:#dce9fb}.reflect-answer textarea{width:100%;resize:vertical;min-height:170px;border:1px solid #345276;border-radius:12px;background:#081a34;color:#f2f7ff;padding:13px;font:inherit;font-size:11px;line-height:1.7;outline:none}.reflect-answer textarea:focus{border-color:#48a9ef;box-shadow:0 0 0 3px #38bdf822}.reflect-answer textarea::placeholder{color:#7088aa}.completion-reward{display:flex;justify-content:space-between;align-items:center;margin:15px 0;padding:12px;border-radius:11px;background:#142f54;color:#bcd2ee;font-size:10px}.completion-reward span{display:flex;align-items:center;gap:7px}.completion-reward b{color:#8ee0ff;font-size:12px}.complete-day-btn{width:100%}.save-status{font-size:10px;color:#8ee0c4}.day-footer{display:flex;justify-content:space-between;gap:12px;margin-top:20px}.generic-learning{padding:22px;border:1px solid #203b64;border-radius:18px;background:#0d2142}.generic-image{height:190px;overflow:hidden;border-radius:13px;margin-bottom:18px}.generic-learning h2{color:#fff}.generic-learning p{color:#b4c6e0;font-size:12px;line-height:1.7}.day-shell .day-footer a{color:white}
        @media(max-width:1050px){.journey-steps{grid-template-columns:repeat(2,1fr)}.slide-layout{grid-template-columns:1fr}.slide-visual-card{display:grid;grid-template-columns:1fr 1fr}.visual-image-wrap{height:100%;min-height:220px}.visual-caption{align-self:center}.slide-dots{grid-column:1/-1}}
        @media(max-width:760px){.day-shell{display:block}.day-shell .sidebar{position:fixed;z-index:40;top:auto;bottom:0;left:0;right:0;height:66px;min-height:0;padding:6px 8px;background:#061126;display:block}.day-shell .brand,.day-shell .side-label,.day-shell .profile-mini{display:none}.day-shell .nav-list{height:100%;display:flex;align-items:center;justify-content:space-around;gap:1px}.day-shell .nav-link{flex-direction:column;gap:3px;padding:5px 9px;font-size:9px}.day-shell .topbar{height:60px;padding:0 15px}.day-content{padding:20px 13px 90px}.day-hero{padding:24px 20px;min-height:230px}.day-hero-art{width:125px;height:145px;transform:scale(.75);margin-right:-18px}.day-hero h1{font-size:30px}.day-hero p{font-size:11px}.hero-meta{gap:10px;font-size:9px}.journey-steps{grid-template-columns:1fr 1fr;gap:8px}.journey-step{padding:11px 9px;gap:8px}.step-copy b{font-size:10px}.step-copy small{font-size:8px}.day-section-heading{align-items:flex-start}.journey-xp{font-size:8px;padding:7px}.lesson-workspace{padding:13px;margin-top:23px}.workspace-heading h2{font-size:18px}.slide-main-card{padding:14px}.slide-main-card>h2{font-size:21px}.topic-grid{grid-template-columns:1fr}.topic-card>p{min-height:0}.slide-visual-card{display:flex}.visual-image-wrap{height:190px;min-height:0}.practice-layout,.reflect-layout{grid-template-columns:1fr}.practice-info-grid{grid-template-columns:1fr}.practice-image{min-height:210px}.quiz-card{padding:15px}.quiz-card h2{font-size:18px}.day-footer{margin-bottom:8px}}
        @media(prefers-reduced-motion:reduce){.day-shell *{scroll-behavior:auto!important;transition:none!important}}
      `}</style>
    </div>
  );
}
