"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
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
type Topic = { heading: string; explanation: string; example: string; sourceSlideTitle?: string };
type LessonSlide = { title: string; topics: Topic[] };
type Question = { question: string; options: string[]; answer: number; explanation: string };
type Lesson = {
  title: string; introduction: string; slides: LessonSlide[];
  practice: string[]; task: string; reflection: string; quiz: Question[];
};
const days = content as Day[];


// Day 1 is written directly from the Daily Playbook concepts so no core topic is skipped.
const dayOneDetailedSlides: LessonSlide[] = [
  { title: "Data, Information and Insight", topics: [
    { heading: "What is Data?", explanation: "Data is a collection of raw facts recorded about something. It may be numbers, words, dates, names or observations. On its own, a value may not explain what is happening; it is the evidence an analyst starts with. In a shop, every order amount, product name, purchase date and quantity is data. Analysts collect relevant data before trying to answer a business question.", example: "Zenvo Mart records Order 101, product Rice, quantity 2, date 12 December and revenue ₹240. These individual recorded values are data." },
    { heading: "What is Information?", explanation: "Information is data that has been organised, grouped or summarised so that it has a clear meaning. Instead of looking at hundreds of separate order rows, an analyst can total the revenue for a day, week, product or store. The organisation gives the raw values context and makes them easier to understand. Information helps a manager see the current situation, but it may not yet explain the reason behind it.", example: "When Zenvo Mart adds all orders and finds that Monday revenue was ₹50,000, the total is information because the raw transactions have been summarised." },
    { heading: "What is an Insight?", explanation: "An insight is a meaningful finding discovered by examining information and looking for patterns, differences or relationships. A useful insight goes beyond repeating a total: it explains something important that can guide a decision. Analysts should support insights with evidence and avoid claiming a cause when the data only shows a relationship. A strong insight tells the business what deserves attention and why.", example: "Zenvo Mart finds that weekend revenue is consistently higher and that cold drinks contribute strongly to the increase. This insight may help the manager plan weekend stock." }
  ]},
  { title: "Understanding Data Analysis", topics: [
    { heading: "What is Data Analysis?", explanation: "Data analysis is the organised process of asking a question, collecting relevant data, checking and cleaning it, examining it for patterns, presenting what was found and using the evidence to make a decision. It turns raw records into information and insights. The goal is not simply to create charts or calculate totals; the goal is to answer a real question accurately. The method and tools should be chosen only after the question is clear.", example: "When the Zenvo Mart CEO says sales feel low, an analyst compares sales by date, product and store to find where the change is happening." },
    { heading: "Why Businesses Analyse Data", explanation: "Businesses analyse data because decisions based only on memory or guesses can be misleading. Evidence can show which products sell well, where costs are increasing, whether customers return and whether a change has improved results. Analysis helps teams notice problems earlier, use resources wisely and measure whether an action worked. The result should be understandable to the people who need to make the decision.", example: "Zenvo Mart can use weekly sales and stock records to decide which products need replenishment before a busy weekend." },
    { heading: "Start with a Clear Business Question", explanation: "A good analysis begins with a specific question that can be answered using available evidence. Vague statements such as 'sales are bad' do not identify what to measure. A useful question defines the measure, the group or product, and the time period. Making the question measurable helps the analyst select the correct data and avoid collecting information that is not needed.", example: "Instead of 'Why are sales low?', Zenvo Mart asks, 'Which product categories had the largest revenue decrease in December compared with November?'" }
  ]},
  { title: "The Analysis Cycle: Ask, Collect and Clean", topics: [
    { heading: "Step 1 — Ask", explanation: "The Ask step defines the business problem and the exact question the analysis must answer. The analyst confirms who needs the answer, what decision may follow, which measure matters and what period should be studied. A clear question keeps the work focused and helps everyone agree on what success means before any tool is opened.", example: "Zenvo Mart defines the question: 'Which store and product category caused the largest fall in weekly revenue?'" },
    { heading: "Step 2 — Collect", explanation: "The Collect step gathers the records needed to answer the question. Sources may include sales systems, spreadsheets, customer feedback, inventory records or databases. The analyst checks that the data covers the correct dates and includes the fields needed for the investigation. Collecting more data is not automatically better; the data must be relevant and trustworthy.", example: "For the sales question, Zenvo Mart collects order date, store, product category, quantity and revenue for the weeks being compared." },
    { heading: "Step 3 — Clean", explanation: "The Clean step checks data quality before calculations are made. Analysts look for missing values, duplicate records, spelling differences, incorrect formats, impossible values and numbers stored as text. They correct issues using documented rules and keep the meaning of the original data intact. Cleaning matters because errors can produce incorrect totals and misleading conclusions.", example: "Zenvo Mart standardises category names, removes confirmed duplicate orders and checks that dates and revenue values use consistent formats." }
  ]},
  { title: "The Analysis Cycle: Analyse, Visualise and Decide", topics: [
    { heading: "Step 4 — Analyse", explanation: "The Analyse step uses calculations, comparisons and methods suited to the question. An analyst may total revenue, compare periods, group results by category, calculate averages or look for unusual changes. The analyst checks whether the result is consistent and whether the data supports the conclusion. Analysis is where patterns are investigated, not where assumptions are treated as facts.", example: "Zenvo Mart compares this week's revenue with last week's revenue for each store and category to identify the largest decrease." },
    { heading: "Step 5 — Visualise", explanation: "The Visualise step communicates findings through a chart, table or dashboard that makes the important pattern easy to see. The visual should match the question: a line chart can show change over time, while a bar chart can compare categories. Clear labels, units and honest scales help the audience interpret the evidence correctly. A visual supports the explanation; it does not replace it.", example: "A bar chart compares revenue by product category, making it easy for the manager to spot which category declined most." },
    { heading: "Step 6 — Decide", explanation: "The Decide step turns the evidence into an action or recommendation. The analyst explains what the results mean, what action could address the finding and how the business can measure the outcome. A decision should reflect the strength and limits of the evidence. After the action is taken, the business can collect new data and repeat the cycle to check whether the result improved.", example: "Zenvo Mart adjusts stock for the affected category, runs a focused promotion and checks next week's sales to see whether the action helped." }
  ]},
  { title: "Four Types of Data Analysis", topics: [
    { heading: "Descriptive Analysis — What Happened?", explanation: "Descriptive analysis summarises historical data to show what has already happened. It uses totals, counts, averages, percentages and charts to describe performance. It answers questions about the past or current state, but by itself it does not explain why the result occurred. It is often the first view a manager checks before asking deeper questions.", example: "Zenvo Mart reports that it sold 500 units last week and generated ₹2,40,000 in revenue." },
    { heading: "Diagnostic Analysis — Why Did It Happen?", explanation: "Diagnostic analysis investigates the reasons or factors connected with a result. Analysts compare groups, time periods and related measures to find where a change may have come from. They look for evidence that helps explain the pattern, while being careful not to confuse correlation with proof of cause. It follows naturally when a descriptive result raises another question.", example: "After seeing lower revenue, Zenvo Mart compares store visits, stock availability and category sales and finds that one popular product was frequently out of stock." },
    { heading: "Predictive and Prescriptive Analysis", explanation: "Predictive analysis uses historical patterns and other relevant information to estimate what may happen in the future. Prescriptive analysis goes a step further by comparing possible actions and recommending what to do. A prediction is an estimate, not a guarantee, and a recommendation depends on goals, costs and constraints. Together, these methods help a business prepare and choose an action.", example: "Zenvo Mart estimates next week's demand for a product (predictive), then recommends how many units to reorder to reduce the chance of running out (prescriptive)." }
  ]},
  { title: "Analyst Roles, Tools and Applying the Learning", topics: [
    { heading: "What Does a Data Analyst Do?", explanation: "A data analyst works with people in a business to understand a question, find the right data, prepare it, analyse the results and communicate useful findings. The role includes checking accuracy, explaining limitations and presenting evidence in a way that helps others act. Analysts may work with sales, finance, operations, marketing, human resources or customer teams. The exact tasks vary, but the purpose is to support better decisions with data.", example: "A Zenvo Mart analyst works with the sales manager to investigate a revenue drop and presents the findings in a short report." },
    { heading: "Excel and SQL", explanation: "Excel is a spreadsheet tool used to enter, organise, calculate, summarise and visualise data, especially in tables and smaller analyses. SQL is a language used to retrieve and work with data stored in relational databases. Excel is useful for quick calculations, tables and charts, while SQL helps analysts select, filter, join and aggregate records from larger structured datasets. Analysts often use both tools in the same project.", example: "The analyst uses SQL to retrieve Zenvo Mart orders for December, then uses Excel to check totals and create a summary chart." },
    { heading: "Python, BI Tools and the Complete Business Example", explanation: "Python is a programming language that helps analysts automate repetitive work, clean data, perform analysis and build reusable workflows. Business intelligence tools such as Power BI turn prepared data into interactive reports and dashboards that teams can explore. Tools have different strengths, so analysts choose them according to the task rather than starting with a favourite tool. The complete process still begins with a clear question and ends with a decision supported by evidence.", example: "For Zenvo Mart's sales investigation, the analyst may use SQL to collect orders, Python to clean a large file, Excel to validate totals and Power BI to share the final dashboard with managers." }
  ]}
];

function getTopicImage(topic: Topic) {
  const heading = topic.heading.toLowerCase();
  const body = `${topic.explanation} ${topic.example}`.toLowerCase();
  const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const title = esc(topic.heading);
  const example = esc(topic.example);
  const grid = (kind: "row" | "column" | "cell" | "range") => {
    const cells = Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => {
      const active = kind === "row" ? r === 1 : kind === "column" ? c === 2 : kind === "cell" ? r === 1 && c === 2 : r >= 1 && r <= 2 && c >= 1 && c <= 3;
      return `<rect x="${120 + c * 65}" y="${45 + r * 23}" width="61" height="19" rx="2" fill="${active ? "#b8e0d2" : "#f5f8fc"}" stroke="#a8b8c9"/><text x="${150 + c * 65}" y="${59 + r * 23}" text-anchor="middle" font-size="9" fill="#30445b">${r === 0 && c === 0 ? "A1" : r === 0 ? `Col ${c+1}` : `R${r+1}`}</text>`;
    }).join("")).join("");
    return `<text x="120" y="25" font-size="12" fill="#334b63" font-weight="700">${kind === "row" ? "Horizontal row selected" : kind === "column" ? "Vertical column selected" : kind === "cell" ? "Single cell selected" : "Cell range selected"}</text>${cells}`;
  };
  let drawing = "";
  if (/^rows?$/.test(heading) || heading.includes("one observation per row") || heading.includes("rows area")) drawing = grid("row");
  else if (/^columns?$/.test(heading) || heading.includes("one variable per column") || heading.includes("columns area")) drawing = grid("column");
  else if (heading.includes("cell")) drawing = grid("cell");
  else if (heading.includes("range")) drawing = grid("range");
  else if (heading.includes("structured data")) drawing = `<rect x="105" y="38" width="300" height="90" rx="7" fill="#fff" stroke="#9aadc0"/><path d="M105 60H405M105 82H405M205 38V128M305 38V128" stroke="#9aadc0"/><rect x="106" y="39" width="298" height="20" fill="#b8e0d2"/><text x="255" y="53" text-anchor="middle" font-size="11" fill="#30445b">Consistent rows + columns</text>`;
  else if (heading.includes("unstructured")) drawing = `<g fill="#fff" stroke="#91a6bc"><rect x="105" y="42" width="75" height="65" rx="7"/><rect x="205" y="42" width="75" height="65" rx="7"/><rect x="305" y="42" width="75" height="65" rx="7"/></g><g fill="#40566d" font-size="11" text-anchor="middle"><text x="142" y="78">Review</text><text x="242" y="78">Email</text><text x="342" y="78">Photo</text></g>`;
  else if (heading.includes("text")) drawing = `<rect x="135" y="48" width="250" height="62" rx="8" fill="#fff" stroke="#a8b8c9"/><text x="260" y="73" text-anchor="middle" font-size="13" fill="#30445b">Customer Name</text><text x="260" y="94" text-anchor="middle" font-size="16" font-weight="700" fill="#287b68">Ravi Kumar</text>`;
  else if (heading.includes("number") || heading.includes("discrete") || heading.includes("continuous")) drawing = `<rect x="135" y="48" width="250" height="62" rx="8" fill="#fff" stroke="#a8b8c9"/><text x="260" y="72" text-anchor="middle" font-size="12" fill="#30445b">${heading.includes("continuous") ? "Measured value" : "Numeric value"}</text><text x="260" y="96" text-anchor="middle" font-size="20" font-weight="700" fill="#287b68">${heading.includes("continuous") ? "2.45 kg" : "12 items"}</text>`;
  else if (heading.includes("date") || heading.includes("boolean")) drawing = `<rect x="120" y="48" width="130" height="62" rx="8" fill="#fff" stroke="#a8b8c9"/><rect x="270" y="48" width="130" height="62" rx="8" fill="#fff" stroke="#a8b8c9"/><text x="185" y="72" text-anchor="middle" font-size="11" fill="#30445b">DATE</text><text x="185" y="94" text-anchor="middle" font-size="13" fill="#287b68">17-Dec-2026</text><text x="335" y="72" text-anchor="middle" font-size="11" fill="#30445b">BOOLEAN</text><text x="335" y="94" text-anchor="middle" font-size="15" fill="#287b68">TRUE / FALSE</text>`;
  else if (heading.includes("formula") || heading.includes("sum") || heading.includes("average") || heading.includes("min") || heading.includes("max") || heading.includes("count") || heading.includes("if") || heading.includes("operator")) drawing = `<rect x="105" y="42" width="300" height="74" rx="8" fill="#fff" stroke="#a8b8c9"/><text x="125" y="67" font-size="12" fill="#50657b">${esc(topic.example).slice(0, 48)}</text><path d="M125 82H385" stroke="#c4d0dc"/><text x="125" y="103" font-size="13" font-weight="700" fill="#287b68">Formula → calculated result</text>`;
  else if (heading.includes("bar") || heading.includes("column chart") || heading.includes("chart")) drawing = `<path d="M130 112V42M130 112H390" stroke="#71859b" stroke-width="2"/><rect x="165" y="77" width="38" height="35" fill="#a8d8c9"/><rect x="230" y="58" width="38" height="54" fill="#79bda9"/><rect x="295" y="39" width="38" height="73" fill="#4f9f88"/><text x="260" y="132" text-anchor="middle" font-size="10" fill="#40566d">Category comparison</text>`;
  else if (heading.includes("line chart")) drawing = `<path d="M120 112V40M120 112H395" stroke="#71859b" stroke-width="2"/><polyline points="140,95 205,82 270,90 335,55 385,43" fill="none" stroke="#398c76" stroke-width="4"/><g fill="#398c76"><circle cx="140" cy="95" r="4"/><circle cx="205" cy="82" r="4"/><circle cx="270" cy="90" r="4"/><circle cx="335" cy="55" r="4"/><circle cx="385" cy="43" r="4"/></g>`;
  else if (heading.includes("duplicate")) drawing = `<rect x="125" y="43" width="270" height="25" rx="4" fill="#fff" stroke="#a8b8c9"/><rect x="125" y="74" width="270" height="25" rx="4" fill="#f8dfd8" stroke="#c98e7d"/><text x="145" y="60" font-size="11" fill="#30445b">Order ID 1042 · ₹850</text><text x="145" y="91" font-size="11" fill="#8a493b">Order ID 1042 · ₹850 · repeated</text>`;
  else if (heading.includes("pivot") || heading.includes("summaris") || heading.includes("aggregation")) drawing = `<rect x="110" y="42" width="290" height="78" rx="6" fill="#fff" stroke="#9aadc0"/><rect x="111" y="43" width="288" height="20" fill="#b8e0d2"/><text x="125" y="57" font-size="10" fill="#30445b">Region</text><text x="245" y="57" font-size="10" fill="#30445b">Month</text><text x="335" y="57" font-size="10" fill="#30445b">Sum</text><g font-size="10" fill="#30445b"><text x="125" y="82">North</text><text x="245" y="82">Jan</text><text x="335" y="82">₹5,200</text><text x="125" y="105">South</text><text x="245" y="105">Jan</text><text x="335" y="105">₹4,800</text></g>`;
  else if (heading.includes("lookup") || heading.includes("vlookup") || heading.includes("xlookup") || heading.includes("match")) drawing = `<rect x="105" y="48" width="125" height="60" rx="6" fill="#fff" stroke="#9aadc0"/><rect x="275" y="48" width="125" height="60" rx="6" fill="#fff" stroke="#9aadc0"/><text x="167" y="72" text-anchor="middle" font-size="11" fill="#30445b">Customer_ID</text><text x="167" y="92" text-anchor="middle" font-size="14" fill="#287b68">1042</text><path d="M235 78H267m-7 -6 7 6 -7 6" stroke="#398c76" stroke-width="2" fill="none"/><text x="337" y="72" text-anchor="middle" font-size="11" fill="#30445b">Matched city</text><text x="337" y="92" text-anchor="middle" font-size="14" fill="#287b68">Hyderabad</text>`;
  else drawing = `<rect x="105" y="40" width="300" height="78" rx="8" fill="#fff" stroke="#b4c5d5"/><text x="255" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#30445b">${title}</text><text x="255" y="91" text-anchor="middle" font-size="10" fill="#557087">${example.slice(0, 55)}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="510" height="150" viewBox="0 0 510 150"><rect width="510" height="150" rx="12" fill="#edf4f7"/><text x="20" y="20" font-size="10" fill="#648092">TOPIC EXAMPLE</text>${drawing}</svg>`;
  return { url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`, alt: `Custom visual example for ${topic.heading}` };
}

function topicDiagram(topic: Topic) {
  const text = `${topic.heading} ${topic.explanation}`.toLowerCase();
  if (["what is data?", "what is information?", "what is an insight?"].includes(topic.heading.toLowerCase())) return { nodes: ["Raw facts\nDATA", "Organised totals\nINFORMATION", "Meaningful finding\nINSIGHT"], caption: "How raw records become a useful business finding" };
  if (text.includes("data analysis") || text.includes("why businesses analyse")) return { nodes: ["Business question", "Relevant data", "Analysis & evidence", "Better decision"], caption: "The path from a business question to an evidence-based decision" };
  if (text.includes("ask") || text.includes("collect") || text.includes("clean") || text.includes("analyse") || text.includes("visualise") || text.includes("decide") || text.includes("analysis cycle")) return { nodes: ["Ask", "Collect", "Clean", "Analyse", "Visualise", "Decide"], caption: "The six connected steps of the data analysis cycle" };
  if (text.includes("descriptive") || text.includes("diagnostic") || text.includes("predictive") || text.includes("prescriptive")) return { nodes: ["What happened?\nDescriptive", "Why?\nDiagnostic", "What may happen?\nPredictive", "What should we do?\nPrescriptive"], caption: "Four questions answered by the four analysis types" };
  if (text.includes("excel") || text.includes("sql") || text.includes("python") || text.includes("power bi") || text.includes("tools")) return { nodes: ["Excel\nOrganise & calculate", "SQL\nRetrieve data", "Python\nAutomate & analyse", "Power BI\nShare dashboards"], caption: "How common analyst tools support different parts of the work" };
  if (text.includes("question") || text.includes("business") || text.includes("decision")) return { nodes: ["Business problem", "Specific question", "Evidence to collect", "Decision to make"], caption: "Turning a business concern into an answerable question" };
  if (text.includes("analyst")) return { nodes: ["Understand the need", "Prepare the data", "Find evidence", "Explain & recommend"], caption: "The analyst's work from business need to recommendation" };
  return { nodes: [topic.heading, "Relevant evidence", "Business understanding", "Next action"], caption: "How this concept connects to evidence and a business action" };
}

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
  // Keep the PDF lesson topics in their original order, but display exactly three topics per learning slide.
  const daySlides = useMemo<LessonSlide[]>(() => {
    const sourceSlides = isProject ? projectSlides : n === 1 ? dayOneDetailedSlides : lesson?.slides ?? [];
    const orderedTopics = sourceSlides.flatMap((slide) =>
      slide.topics.map((topic) => ({ ...topic, sourceSlideTitle: slide.title }))
    );
    return Array.from({ length: Math.ceil(orderedTopics.length / 3) }, (_, index) => ({
      title: `Learning Slide ${index + 1}`,
      topics: orderedTopics.slice(index * 3, index * 3 + 3),
    }));
  }, [isProject, lesson]);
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
                    <span className="topic-position">TOPIC {String((selectedTopicIndex ?? 0) + 1).padStart(2, "0")} / {String(allTopics.length).padStart(2, "0")}</span>
                  </div>
                  <div className="full-topic-heading">
                    <span className="topic-eyebrow">{selectedTopic.slideTitle}{selectedTopic.sourceSlideTitle ? ` · ${selectedTopic.sourceSlideTitle}` : ""}</span>
                    <h1>{selectedTopic.heading}</h1>
                  </div>
                  <div className="full-topic-reading">
                    <p>{selectedTopic.explanation} {selectedTopic.example}</p>
                  </div>
                  <figure className="topic-example-visual">
                    <img
                      src={getTopicImage(selectedTopic).url}
                      alt={`${getTopicImage(selectedTopic).alt}. Lesson topic: ${selectedTopic.heading}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                    <figcaption>Example image · {selectedTopic.heading}</figcaption>
                  </figure>
                  <div className="topic-navigation">
                    <button className="day-secondary-btn" type="button" disabled={selectedTopicIndex === 0} onClick={() => { const next = Math.max(0, (selectedTopicIndex ?? 0) - 1); setSelectedTopicIndex(next); setSlideIndex(Math.floor(next / 3)); }}><ArrowLeft size={16}/> Previous Topic</button>
                    {selectedTopicIndex !== null && selectedTopicIndex < allTopics.length - 1 ? <button className="day-primary-btn" type="button" onClick={() => { const next = Math.min(allTopics.length - 1, (selectedTopicIndex ?? 0) + 1); setSelectedTopicIndex(next); setSlideIndex(Math.floor(next / 3)); }}>Next Topic <ArrowRight size={16}/></button> : <button className="day-primary-btn" type="button" onClick={() => { setSelectedTopicIndex(null); setSection("Practice"); }}>Finish Topics · Start Practice <ArrowRight size={16}/></button>}
                  </div>
                </article>
              ) : (
                <div className="topic-list-view">
                  <div className="topic-list-intro"><div><span className="topic-eyebrow">YOUR LEARNING LIBRARY</span><h2>Choose a topic to start learning</h2><p>Open a topic to read its complete explanation, followed by a relevant example image.</p></div><span className="topic-count">{allTopics.length} TOPICS</span></div>
                  {currentSlide && (
                    <section className="topic-group" key={`${currentSlide.title}-${slideIndex}`}>
                      <div className="topic-group-heading"><span>SLIDE {String(slideIndex + 1).padStart(2, "0")} / {String(daySlides.length).padStart(2, "0")}</span><h3>{currentSlide.title}</h3></div>
                      <div className="topic-list">
                        {currentSlide.topics.map((topic, topicNumber) => {
                          const globalIndex = slideIndex * 3 + topicNumber;
                          return <button className="topic-list-card" type="button" key={`${topic.heading}-${topicNumber}`} onClick={() => setSelectedTopicIndex(globalIndex)}>
                            <span className="topic-list-number">{String(globalIndex + 1).padStart(2, "0")}</span>
                            <span className="topic-list-copy"><b>{topic.heading}</b><small>{topic.explanation}</small></span>
                            <span className="topic-open">Explore <ArrowRight size={16}/></span>
                          </button>;
                        })}
                      </div>
                    </section>
                  )}
                  <div className="slide-controls">
                    <button className="day-secondary-btn" type="button" disabled={slideIndex === 0} onClick={() => setSlideIndex((value) => Math.max(0, value - 1))}><ArrowLeft size={16}/> Previous Slide</button>
                    {slideIndex < daySlides.length - 1 ? <button className="day-primary-btn" type="button" onClick={() => setSlideIndex((value) => Math.min(daySlides.length - 1, value + 1))}>Next Slide <ArrowRight size={16}/></button> : <button className="day-primary-btn" type="button" onClick={() => setSection("Practice")}>Continue to Practice <ArrowRight size={16}/></button>}
                  </div>
                  <div className="topic-list-footer"><span>Choose Explore for a full explanation and topic-specific diagram. Back returns to this same slide.</span><span className="topic-count">3 TOPICS PER SLIDE</span></div>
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

        /* Full explanation is a continuous reading paragraph; the diagram is specific to the selected topic. */
        .full-topic-heading{padding:34px 0 16px;border-bottom:0}.full-topic-reading{max-width:980px;padding:8px 0 28px}.full-topic-reading p{margin:0;color:#d4e2f6;font-size:15px;line-height:2.05;letter-spacing:.05px}.topic-specific-diagram{margin:10px 0 8px;padding:22px;border:1px solid #31547e;border-radius:18px;background:linear-gradient(145deg,#10284b,#0b1d39)}.topic-diagram-flow{display:flex;align-items:stretch;justify-content:center;gap:9px;flex-wrap:wrap}.topic-diagram-step{flex:1 1 135px;min-width:110px;min-height:105px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:14px 10px;border:1px solid #38618d;border-radius:13px;background:#17365d;color:#f2f7ff}.topic-diagram-step>span{font-size:9px;font-weight:900;letter-spacing:1px;color:#80dcff;margin-bottom:8px}.topic-diagram-step b{font-size:13px;line-height:1.45;white-space:pre-line}.topic-diagram-step small{font-size:10px;color:#a9c7e8;line-height:1.45;margin-top:5px}.topic-diagram-arrow{display:grid;place-items:center;color:#73d5ff;align-self:center}.topic-specific-diagram>p{margin:15px 0 0;text-align:center;color:#9fb9da;font-size:11px;line-height:1.6}


        .topic-example-visual{width:min(100%,520px);margin:14px auto 10px;padding:6px;border:1px solid #d6e2e8;border-radius:12px;background:#f4f8fa}
        .topic-example-visual img{display:block;width:100%;height:auto;max-height:155px;object-fit:contain;object-position:center;border-radius:8px;background:#edf4f7;image-rendering:auto}
        .topic-example-visual figcaption{margin:5px 0 1px;text-align:center;color:#607789;font-size:10px;line-height:1.5}
        @media(max-width:640px){.topic-example-visual{padding:5px}.topic-example-visual img{max-height:130px}}

        /* Topic learning views styled to match the original dark-blue website design */
        .learning-area{min-height:280px}
        .topic-list-view,.full-topic-card,.topic-empty-state{padding:24px;border:1px solid #203b64;border-radius:20px;background:linear-gradient(145deg,#0d2142,#0a1b35);box-shadow:0 12px 32px #020a1c55}
        .topic-list-intro{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:22px}
        .topic-eyebrow,.topic-section-label{font-size:9px;font-weight:900;letter-spacing:1.5px;color:#8ddcff}
        .topic-list-intro h2,.topic-empty-state h2{font-size:24px;letter-spacing:-.6px;color:#f3f7ff;margin:7px 0}
        .topic-list-intro p,.topic-empty-state p{font-size:12px;line-height:1.7;color:#a9bedc;margin:0}
        .topic-count,.topic-position{padding:8px 11px;border-radius:20px;background:#17345f;color:#8ddcff;font-size:9px;font-weight:900;white-space:nowrap;border:1px solid #29466f}
        .topic-group{margin-top:22px}.topic-group-heading{display:flex;align-items:center;gap:12px;margin-bottom:10px}.topic-group-heading>span{font-size:9px;letter-spacing:1px;font-weight:900;color:#72d5ff}.topic-group-heading h3{margin:0;color:#f3f7ff;font-size:15px}
        .topic-list{display:grid;gap:9px}.topic-list-card{width:100%;display:flex;align-items:center;gap:14px;padding:15px;text-align:left;border:1px solid #29466f;border-radius:14px;background:linear-gradient(145deg,#10284b,#0b1e3b);color:#eaf1ff;cursor:pointer;transition:.18s}.topic-list-card:hover{transform:translateY(-2px);border-color:#4b9de0;background:#14315a;box-shadow:0 9px 22px #020a1c55}
        .topic-list-number{width:38px;height:38px;display:grid;place-items:center;flex:none;border-radius:12px;background:#183e6c;color:#8ddcff;font-size:11px;font-weight:900}.topic-list-copy{min-width:0;display:grid;gap:5px}.topic-list-copy b{font-size:13px;color:#f3f7ff}.topic-list-copy small{font-size:10px;line-height:1.55;color:#a9bedc}.topic-open{margin-left:auto;color:#8ddcff;display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:900;white-space:nowrap}
        .topic-list-footer{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-top:22px;padding-top:18px;border-top:1px solid #29466f}.topic-list-footer>span{font-size:10px;color:#9eb3d4}
        .full-topic-card{padding:clamp(18px,3vw,34px)}.full-topic-top,.topic-navigation{display:flex;justify-content:space-between;align-items:center;gap:12px}.full-topic-heading{padding:34px 0 28px;border-bottom:1px solid #29466f}.full-topic-heading h1{font-size:clamp(27px,4vw,42px);letter-spacing:-1.2px;line-height:1.12;color:#fff;margin:10px 0}.full-topic-heading p{max-width:700px;color:#a9bedc;font-size:13px;line-height:1.7;margin:0}
        .full-topic-section{padding:25px 0;border-bottom:1px solid #29466f}.full-topic-section h2{font-size:19px;color:#f3f7ff;margin:8px 0}.full-topic-section>p{font-size:13px;line-height:1.85;color:#c2d5f1;margin:0;max-width:900px}.example-section{padding:20px;margin:22px 0;border:1px solid #315b80;border-radius:15px;background:#142e53}.example-section h2{color:#eaf6ff}.example-section>p{color:#d3e1f5}
        .learning-diagram{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:stretch;gap:10px;margin-top:16px}.diagram-box{min-width:0;padding:16px;border:1px solid #29466f;border-radius:14px;background:#10284b}.diagram-box span{font-size:8px;letter-spacing:1.2px;font-weight:900;color:#8ddcff}.diagram-box b{display:block;margin:8px 0 6px;font-size:13px;color:#f3f7ff}.diagram-box p{font-size:10px;line-height:1.6;color:#a9bedc;margin:0;overflow-wrap:anywhere}.diagram-result{border-color:#3c5790;background:#142a50}.diagram-result span{color:#a5b4fc}.diagram-arrow{display:grid;place-items:center;color:#72d5ff}
        .topic-navigation{margin-top:24px;padding-top:18px;border-top:1px solid #29466f}.topic-empty-state{text-align:center;padding:45px 24px}.topic-empty-icon{width:58px;height:58px;display:grid;place-items:center;margin:0 auto 14px;border-radius:18px;background:#183e6c;color:#8ddcff}.topic-empty-state .day-primary-btn{margin-top:18px}
        @media(max-width:760px){.topic-list-intro{align-items:flex-start;flex-direction:column}.topic-list-view{padding:15px}.topic-list-card{padding:12px;gap:10px}.topic-list-copy small{font-size:9px}.topic-list-footer{align-items:flex-start;flex-direction:column}.full-topic-top{align-items:flex-start;flex-direction:column}.learning-diagram{grid-template-columns:1fr}.diagram-arrow{transform:rotate(90deg);height:20px}.topic-navigation{align-items:stretch;flex-direction:column}.topic-navigation button{width:100%}}

      `}</style>
    </div>
  );
}
