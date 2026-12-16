"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, Clock3, Compass, Flame, Lightbulb, MessageCircle, ShieldCheck, Sparkles, Zap } from "lucide-react";
import content from "@/data/course.json";

type Day={day:number;week:number;world:string;title:string;kind:string;concepts:string;hook:string;visual:string;guided:string;task:string;mcqFocus:string;watchOut:string;businessBrief:string;steps:string;deliverable:string;quizFocus:string;minutes:number;xp:number};

const days=content as Day[];

const dayOneSlides=[
  {title:"Introduction to Data",items:[
    {q:"What is Data?",a:"Data is a collection of raw facts, numbers, or details. Example: individual product prices and daily sales amounts."},
    {q:"What is Information?",a:"Information is data organised in a way that gives meaning. Example: Zenvo Mart made ₹50,000 in sales today."},
    {q:"What is an Insight?",a:"An insight is a useful finding discovered by studying information. Example: Weekend sales are higher because more customers visit the store."}
  ]},
  {title:"Understanding Data Analysis",items:[
    {q:"What is Data Analysis?",a:"Data Analysis is the process of collecting, cleaning, studying, and understanding data to find useful answers."},
    {q:"Why is Data Analysis important?",a:"It helps people find problems, understand patterns, and make better decisions using facts instead of guesses."},
    {q:"Where is Data Analysis used?",a:"It is used in shops, banks, hospitals, schools, and many other businesses to understand performance and improve results."}
  ]},
  {title:"The Six Steps of Data Analysis",items:[
    {q:"What are the six steps?",a:"Ask, Collect, Clean, Analyse, Visualise, and Decide. These steps help an analyst solve a problem in an organised way."},
    {q:"Why do we collect and clean data?",a:"We collect the information needed to answer a question. We clean it by correcting errors, duplicates, and missing or incorrect values."},
    {q:"Why do we analyse and visualise data?",a:"Analysis helps find patterns and reasons. Visuals such as charts make the findings easier to understand before making a decision."}
  ]},
  {title:"Four Types of Data Analysis",items:[
    {q:"What is Descriptive Analysis?",a:"It explains what happened. Example: Zenvo Mart sold 500 products last week."},
    {q:"What is Diagnostic Analysis?",a:"It explains why something happened. Example: Sales decreased because fewer customers visited the store."},
    {q:"What are Predictive and Prescriptive Analysis?",a:"Predictive analysis estimates what may happen next. Prescriptive analysis suggests what action to take, such as offering a discount to improve sales."}
  ]},
  {title:"Data Analyst Roles and Tools",items:[
    {q:"What does a Data Analyst do?",a:"A Data Analyst collects, organises, cleans, and studies data, then shares findings to help a business make decisions."},
    {q:"What are Excel and SQL used for?",a:"Excel is used to organise and analyse spreadsheet data. SQL is used to find and retrieve information from databases."},
    {q:"What are Python and Power BI used for?",a:"Python helps automate data cleaning and analysis. Power BI helps create charts and interactive dashboards."}
  ]},
  {title:"Apply What You Learned",items:[
    {q:"Zenvo Mart says sales feel low. What should the analyst ask?",a:"Ask a measurable question, such as: Which products had the biggest sales decrease this month compared with last month?"},
    {q:"How can the analyst investigate low sales?",a:"Collect sales records, check and clean the data, compare products and dates, and use charts to show the results."},
    {q:"What can the business do with the findings?",a:"The manager can use the findings to decide which products to promote, when to offer discounts, or where to improve stock."}
  ]}
];
const bank:Record<number,{q:string;o:string[];a:number;e:string}[]>={1:[{q:"The CEO says “sales feel low.” What should you do first?",o:["Build a chart immediately","Turn it into a measurable question","Open a spreadsheet and sort","Predict next quarter"],a:1,e:"Start with a clear, measurable question before choosing a tool."},{q:"Which analysis type describes what happened?",o:["Descriptive","Diagnostic","Predictive","Prescriptive"],a:0,e:"Descriptive analysis summarizes what has already happened."},{q:"A table of order totals is…",o:["An insight","Information","Raw data","A recommendation"],a:2,e:"Data is the recorded values; analysis can turn it into information and insight."},{q:"What comes after collecting data in the six-step cycle?",o:["Decide","Visualise","Clean","Ask"],a:2,e:"Clean the collected data before analysing it."},{q:"Which statement is most useful to an analyst?",o:["Customers seem unhappy","Why are things slow?","Did delivery time rise in Hyderabad in May?","Sales s
const focusChoices=(d:Day)=>{const arr=(d.mcqFocus||d.quizFocus||d.concepts).split(/[;,]/).map(x=>x.trim()).filter(Boolean);return arr.length?arr:[d.title]};


function questionsFor(d:Day){
  if(bank[d.day]) return bank[d.day];
  const topics=focusChoices(d);
  const count=d.day===90?50:d.kind==="boss"?15:5;
  const otherTopics=days.flatMap(x=>focusChoices(x)).filter(x=>!topics.includes(x));
  return Array.from({length:count},(_,i)=>{
    const target=topics[i%topics.length];
    const distractors=Array.from({length:3},(_,j)=>otherTopics[(d.day*11+i*7+j*13)%otherTopics.length]);
    const answer=(d.day+i)%4;
    const options=[...distractors];options.splice(answer,0,target);
    return {q:`Recall check ${i+1}: which topic was included in today's learning goals?`,o:options,a:answer,e:`${target} is one of today's learning targets. Revisit that lesson card if you want to strengthen this idea.`};
  });
}

export default function DayPlayer(){const params=useParams<{day:string}>();const n=Math.max(1,Math.min(90,Number(params.day)||1));const d=days[n-1];const [section,setSection]=useState("Learn");const [slideIndex,setSlideIndex]=useState(0);const [task,setTask]=useState("");const [selected,setSelected]=useState<number|null>(null);const [checked,setChecked]=useState(false);const [done,setDone]=useState(false);const [order,setOrder]=useState(["Collect","Clean","Ask","Visualise","Decide","Analyse"]);const [hint,setHint]=useState(0);const [queryStep,setQueryStep]=useState(0);const [conceptReveal,setConceptReveal]=useState<number|null>(null);const [quizIndex,setQuizIndex]=useState(0);const [quizScore,setQuizScore]=useState(0);const quiz=questionsFor(d);const q=quiz[quizIndex]??quiz[quiz.length-1];function complete(){setDone(true);fetch("/api/progress",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({day:n,status:"completed",taskResponse:task,xp:d.xp})}).catch(()=
return <div className="shell"><aside className="sidebar"><Link className="brand" href="/"><div className="brand-mark">E</div><div><div className="brand-name">E-Learning Platform</div><div className="brand-sub">LEARN WITHOUT LIMITS</div></div></Link><div className="side-label">TODAY'S MISSION</div><div className="nav-link active"><BookOpen/>{d.kind==="project"?"Project Studio":d.kind==="boss"?"Boss Battle":"Day "+n}</div><Link className="nav-link" href="/?tab=journey"><Compass/>Learning path</Link><Link className="nav-link" href="/mentor"><MessageCircle/>Ask your mentor</Link><div className="profile-mini"><div className="avatar">E</div><div className="profile-copy"><b>Student account</b><span>Learning profile</span></div></div></aside><main className="main"><header className="topbar"><Link href="/" className="crumb"><ArrowLeft size={13} style={{verticalAlign:"-2px",marginRight:7}}/>Learning space <span style={{padding:"0 7px",color:"#c1c7d1"}}>/</span><b>Day {n}</b></Link><div className
