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
type Topic = { heading: string; explanation: string; example: string; sourceSlideTitle?: string; sourceDay?: number };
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
  const all = `${topic.heading} ${topic.explanation} ${topic.example}`.toLowerCase();
  const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const short = (value: string, max = 112) => value.length > max ? `${value.slice(0, max - 1)}…` : value;
  const palette = { ink: "#23364a", muted: "#607487", line: "#cbd5df", pale: "#f5f8fa", mint: "#d9eee5", green: "#287b61", gold: "#fff0c2", orange: "#e8a900", blue: "#e3edf8", red: "#f9e2dc" };
  const label = esc(topic.heading.toUpperCase());
  const description = esc(short(topic.explanation, 105));
  const example = esc(short(topic.example, 125));
  const text = (x: number, y: number, value: string, size = 18, color = palette.ink, weight = 400, anchor = "start") => `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${color}">${esc(value)}</text>`;
  const box = (x: number, y: number, w: number, h: number, fill = "#ffffff", stroke = palette.line, rx = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const grid = (mode: "row" | "column" | "cell" | "range") => {
    const x0 = 95, y0 = 270, rowH = 47, colW = 190;
    const headers = ["Order ID", "Customer", "Product", "Order Date", "Sales (₹)"];
    const rows = [["1001", "Ravi Kumar", "Notebook", "17-Dec-2026", "2,500"], ["1002", "Priya Sharma", "Pen Set", "17-Dec-2026", "180"], ["1003", "Amit Verma", "Backpack", "18-Dec-2026", "1,200"], ["1004", "Sneha Iyer", "Water Bottle", "18-Dec-2026", "350"]];
    let out = `<rect x="${x0}" y="${y0}" width="${colW*5}" height="${rowH*5}" rx="7" fill="#fff" stroke="${palette.line}" stroke-width="2"/>`;
    out += `<rect x="${x0}" y="${y0}" width="${colW*5}" height="${rowH}" fill="${palette.mint}"/>`;
    for (let c=0;c<5;c++) {
      const active = mode === "column" && c === 2;
      if (active) out += `<rect x="${x0+c*colW}" y="${y0}" width="${colW}" height="${rowH*5}" fill="${palette.gold}" stroke="${palette.orange}" stroke-width="3"/>`;
      out += text(x0+c*colW+colW/2, y0+30, headers[c], 16, palette.ink, 700, "middle");
    }
    rows.forEach((row,r)=>{
      const y=y0+(r+1)*rowH;
      const activeRow = mode === "row" && r === 0;
      const activeRange = mode === "range" && r <= 1;
      if (activeRow) out += `<rect x="${x0}" y="${y}" width="${colW*5}" height="${rowH}" fill="${palette.gold}" stroke="${palette.orange}" stroke-width="3"/>`;
      row.forEach((value,c)=>{
        const activeCell = mode === "cell" && r === 0 && c === 2;
        const activeRangeCell = mode === "range" && r <= 1 && c >= 0 && c <= 2;
        if (activeCell || activeRangeCell) out += `<rect x="${x0+c*colW}" y="${y}" width="${colW}" height="${rowH}" fill="${palette.gold}" stroke="${palette.orange}" stroke-width="${activeCell?4:2}"/>`;
        out += text(x0+c*colW+colW/2,y+29,value,16,activeCell||activeRow||activeRangeCell?"#6d4b00":palette.ink,activeCell||activeRow?700:400,"middle");
      });
    });
    for(let c=1;c<5;c++) out += `<path d="M${x0+c*colW} ${y0}V${y0+rowH*5}" stroke="${palette.line}"/>`;
    for(let r=1;r<5;r++) out += `<path d="M${x0} ${y0+r*rowH}H${x0+colW*5}" stroke="${palette.line}"/>`;
    const note = mode === "row" ? "ROW 2 = ONE COMPLETE ORDER RECORD" : mode === "column" ? "PRODUCT COLUMN = ONE FIELD FOR EVERY ORDER" : mode === "cell" ? "CELL C2 = ONE SINGLE VALUE" : "RANGE A2:C3 = A GROUP OF SELECTED CELLS";
    out += text(95, 535, note, 17, palette.green, 700);
    return out;
  };
  let drawing = "";
  if (/^rows?$/.test(heading) || heading.includes("one observation per row") || heading.includes("sort complete records")) drawing = grid("row");
  else if (/^columns?$/.test(heading) || heading.includes("one variable per column")) drawing = grid("column");
  else if (heading.includes("cells and ranges")) drawing = grid("range") + text(1090, 315, "C2", 19, palette.green, 700) + text(1090, 350, "ONE CELL", 14, palette.muted, 700);
  else if (heading.includes("cell")) drawing = grid("cell");
  else if (heading.includes("range")) drawing = grid("range");
  else if (heading.includes("structured") || heading.includes("tidy data") || heading.includes("consistent values") || heading.includes("consistent labels") || heading.includes("structure matters") || heading.includes("choosing the right treatment") || heading.includes("difference matters")) {
    const heads=["Order ID","Date","Product","Sales"];
    const vals=[["1001","17-Dec","Notebook","2500"],["1002","17-Dec","Pen Set","180"],["1003","18-Dec","Bag","1200"]];
    drawing=box(100,265,1000,235)+`<rect x="101" y="266" width="998" height="54" fill="${palette.mint}"/>`;
    heads.forEach((h,c)=>drawing+=text(225+c*245,300,h,18,palette.ink,700,"middle"));
    vals.forEach((row,r)=>row.forEach((v,c)=>drawing+=text(225+c*245,365+r*48,v,18,palette.ink,400,"middle")));
    for(let c=1;c<4;c++) drawing+=`<path d="M${102+c*245} 265V500" stroke="${palette.line}"/>`;
    for(let r=1;r<4;r++) drawing+=`<path d="M100 ${320+r*45}H1100" stroke="${palette.line}"/>`;
    drawing+=text(100,535,"ONE ROW PER ORDER · ONE COLUMN PER FIELD · SAME FORMAT",17,palette.green,700);
  }
  else if (heading.includes("unstructured") || heading.includes("review") || heading.includes("email") || heading.includes("photograph")) {
    drawing = ["CUSTOMER REVIEW","EMAIL MESSAGE","PRODUCT PHOTO"].map((v,i)=>box(100+i*340,285,300,165,"#fff",palette.line,14)+text(250+i*340,330,v,17,palette.green,700,"middle")+text(250+i*340,380,["“Delivery was late…”","Subject: Order issue","[Image file] "][i],16,palette.ink,400,"middle")+text(250+i*340,425,["Free text","Message content","Visual pixels"][i],14,palette.muted,400,"middle")).join("");
    drawing+=text(600,510,"CONTENT DOES NOT FOLLOW ONE FIXED TABLE STRUCTURE",17,palette.green,700,"middle");
  }
  else if (heading.includes("nominal") || heading.includes("ordinal")) {
    const nominal=heading.includes("nominal");
    drawing=box(105,270,470,220,"#fff",palette.line,14)+box(625,270,470,220,"#fff",palette.line,14);
    drawing+=text(340,315,"NOMINAL · LABELS",19,palette.green,700,"middle")+text(860,315,"ORDINAL · ORDERED",19,palette.green,700,"middle");
    ["North","South","West"].forEach((v,i)=>drawing+=box(145,340+i*43,390,34,i===0?palette.mint:"#f5f8fa",palette.line,6)+text(340,363+i*43,v,16,palette.ink,500,"middle"));
    ["Low","Medium","High"].forEach((v,i)=>drawing+=box(665,340+i*43,390,34,i===2?palette.gold:"#f5f8fa",palette.line,6)+text(860,363+i*43,v,16,palette.ink,500,"middle"));
    drawing+=text(600,535,nominal?"CATEGORIES HAVE NO NATURAL RANKING":"CATEGORIES HAVE A MEANINGFUL ORDER",16,palette.muted,700,"middle");
  }
  else if (heading.includes("date") || heading.includes("boolean")) {
    drawing=box(100,275,455,190,"#fff",palette.line,14)+box(645,275,455,190,"#fff",palette.line,14);
    drawing+=text(327,320,"DATE FIELD",19,palette.green,700,"middle")+text(327,380,"17-Dec-2026",30,palette.ink,700,"middle")+text(872,320,"BOOLEAN FIELD",19,palette.green,700,"middle")+box(710,350,145,64,palette.mint,palette.line,9)+box(890,350,145,64,palette.red,palette.line,9)+text(782,390,"TRUE",22,palette.green,700,"middle")+text(962,390,"FALSE",22,"#a14e3f",700,"middle");
    drawing+=text(600,535,"DATES SUPPORT TIME ANALYSIS · BOOLEAN VALUES STORE YES / NO STATES",16,palette.muted,700,"middle");
  }
  else if (heading.includes("text") || heading.includes("customer name")) {
    drawing=box(100,275,1000,215,"#fff",palette.line,12)+`<rect x="101" y="276" width="998" height="52" fill="${palette.mint}"/>`+text(145,310,"Customer Name",18,palette.ink,700)+text(530,310,"Product",18,palette.ink,700)+text(850,310,"Customer Note",18,palette.ink,700)+text(145,380,"Ravi Kumar",21,palette.green,700)+text(530,380,"Notebook",21,palette.ink,500)+text(850,380,"“Need gift wrap”",19,palette.ink,400)+text(145,445,"TEXT VALUES DESCRIBE PEOPLE, ITEMS OR CATEGORIES",17,palette.muted,700);
  }
  else if (heading.includes("number") || heading.includes("discrete") || heading.includes("continuous")) {
    const discrete=heading.includes("discrete");
    drawing=box(110,275,450,195,"#fff",palette.line,14)+box(640,275,450,195,"#fff",palette.line,14);
    drawing+=text(335,320,"DISCRETE · COUNTED",18,palette.green,700,"middle")+text(335,385,"12 items",30,palette.ink,700,"middle")+text(865,320,"CONTINUOUS · MEASURED",18,palette.green,700,"middle")+text(865,385,"2.45 kg",30,palette.ink,700,"middle")+text(600,535,discrete?"COUNTS USE WHOLE VALUES · MEASUREMENTS CAN INCLUDE DECIMALS":"NUMERIC DATA CAN BE COUNTED OR MEASURED",16,palette.muted,700,"middle");
  }
  else if (heading.includes("formula") || heading.includes("equals sign") || heading.includes("operator") || heading.includes("reference") || heading.includes("sum") || heading.includes("average") || heading.includes("min") || heading.includes("max") || heading.includes("count") || heading === "if" || heading.includes("and and or") || heading.includes("sumif") || heading.includes("countif") || heading.includes("criteria") || heading.includes("calculation order") || heading.includes("brackets") || heading.includes("decision-making") || heading.includes("check your results")) {
    const formula=heading.includes("average")?"=AVERAGE(E2:E5)":heading.includes("min")?"=MIN(E2:E5)":heading.includes("max")?"=MAX(E2:E5)":heading.includes("countif")?"=COUNTIF(C2:C20,\"North\")":heading.includes("sumif")?"=SUMIF(C2:C20,\"North\",E2:E20)":heading === "if"?"=IF(E2>1000,\"High\",\"Low\")":heading.includes("count")?"=COUNTA(B2:B20)":heading.includes("absolute")?"=$F$1*E2":heading.includes("relative")?"=E2*F2":heading.includes("mixed")?"=$A2*B$1": "=SUM(E2:E5)";
    drawing=box(100,275,1000,205,"#fff",palette.line,14)+text(145,320,"SPREADSHEET FORMULA BAR",17,palette.muted,700)+box(135,345,930,72,palette.blue,palette.line,8)+text(165,390,formula,27,palette.green,700)+text(145,455,"INPUT CELLS  →  FUNCTION / OPERATOR  →  CALCULATED RESULT",17,palette.ink,700);
    drawing+=text(600,535,"CHECK THE CELL REFERENCES, CONDITIONS AND RESULT BEFORE COPYING",16,palette.muted,700,"middle");
  }
  else if (heading.includes("sort") || heading.includes("ascending") || heading.includes("descending") || heading.includes("filter") || heading.includes("top and bottom") || heading.includes("highlight") || heading.includes("data bars") || heading.includes("colour scale") || heading.includes("icon set") || heading.includes("validation") || heading.includes("dropdown") || heading.includes("duplicate") || heading.includes("headers") || heading.includes("selected range") || heading.includes("multiple conditions") || heading.includes("business use") || heading.includes("format as a table")) {
    const filter=heading.includes("filter")||heading.includes("condition");
    const dup=heading.includes("duplicate");
    drawing=box(100,260,1000,245,"#fff",palette.line,12)+`<rect x="101" y="261" width="998" height="48" fill="${palette.mint}"/>`;
    ["Order ID","Region","Product","Sales"].forEach((v,i)=>drawing+=text(220+i*245,292,v,17,palette.ink,700,"middle"));
    const vals=[["1001","North","Notebook","2500"],["1002","South","Pen Set","180"],["1003","North","Backpack","1200"],["1003","North","Backpack","1200"]];
    vals.forEach((row,r)=>{const highlight=dup&&r===3; const show=filter&&r===1; if(highlight||show) drawing+=`<rect x="102" y="${309+r*47}" width="996" height="46" fill="${highlight?palette.red:palette.gold}"/>`; row.forEach((v,c)=>drawing+=text(220+c*245,339+r*47,v,16,highlight?"#984b3e":palette.ink,highlight?700:400,"middle"));});
    drawing+=text(600,535,dup?"REPEATED RECORDS MUST BE CHECKED BEFORE REMOVAL":filter?"FILTER SHOWS MATCHING ROWS · OTHER RECORDS ARE HIDDEN, NOT DELETED":"SORT THE ENTIRE TABLE SO EACH RECORD STAYS TOGETHER",16,palette.green,700,"middle");
  }
  else if (heading.includes("chart") || heading.includes("visual") || heading.includes("compare categories") || heading.includes("horizontal bars") || heading.includes("histogram") || heading.includes("scatter") || heading.includes("part-to-whole") || heading.includes("axes") || heading.includes("legend") || heading.includes("clutter") || heading.includes("colour carefully") || heading.includes("insight") || heading.includes("interpret carefully") || all.includes("chart")) {
    const line=heading.includes("line chart"), scatter=heading.includes("scatter"), hist=heading.includes("histogram"), part=heading.includes("part-to-whole");
    drawing=box(100,250,1000,260,"#fff",palette.line,12)+text(135,285,"ZENVO MART SALES VISUAL",17,palette.muted,700);
    drawing+=`<path d="M170 460V315M170 460H1030" stroke="#66798b" stroke-width="2"/>`;
    if(line){drawing+=`<polyline points="230,420 390,390 550,405 710,345 870,365 990,315" fill="none" stroke="#31836a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;["230,420","390,390","550,405","710,345","870,365","990,315"].forEach(pt=>{const [x,y]=pt.split(',');drawing+=`<circle cx="${x}" cy="${y}" r="8" fill="#31836a"/>`;});}
    else if(scatter){[[250,420],[330,390],[420,410],[500,355],[610,365],[700,330],[820,345],[950,295]].forEach(([x,y])=>drawing+=`<circle cx="${x}" cy="${y}" r="9" fill="#4b9b82"/>`);drawing+=`<path d="M230 435L970 300" stroke="#d39a22" stroke-width="3" stroke-dasharray="9 7"/>`;}
    else if(hist){[55,95,145,105,65,35].forEach((h,i)=>drawing+=`<rect x="235" y="${460-h}" width="85" height="${h}" fill="#79bca6" stroke="#fff"/>`);}
    else if(part){[220,390,560,730].forEach((x,i)=>drawing+=`<rect x="${x}" y="${460-[125,95,70,45][i]}" width="105" height="${[125,95,70,45][i]}" fill="${["#3c8b70","#79bca6","#a9d9c9","#d8eee5"][i]}"/>`);}
    else {[85,140,190,115].forEach((h,i)=>drawing+=`<rect x="${235+i*180}" y="${460-h}" width="95" height="${h}" fill="${i===2?"#3c8b70":"#8ccbb6"}"/>`);}
    drawing+=text(600,535,line?"LINE CHART · CHANGE OVER TIME":scatter?"SCATTER CHART · RELATIONSHIP BETWEEN TWO NUMERIC VALUES":hist?"HISTOGRAM · DISTRIBUTION ACROSS VALUE BINS":part?"CATEGORY CONTRIBUTION TO A TOTAL":"BAR CHART · COMPARE CATEGORY VALUES",16,palette.green,700,"middle");
  }
  else if (heading.includes("lookup") || heading.includes("vlookup") || heading.includes("xlookup") || heading.includes("match") || heading.includes("index") || heading.includes("missing match") || heading.includes("unmatched") || heading.includes("separate datasets") || heading.includes("unique identifiers") || heading.includes("combine them") || heading.includes("choose carefully") || heading.includes("iferror") || all.includes("lookup")) {
    drawing=box(95,260,420,225,"#fff",palette.line,12)+box(685,260,420,225,"#fff",palette.line,12)+text(305,300,"CUSTOMERS TABLE",18,palette.green,700,"middle")+text(895,300,"ORDERS TABLE",18,palette.green,700,"middle");
    [["Customer ID","1042"],["Name","Ravi Kumar"],["City","Hyderabad"]].forEach((r,i)=>drawing+=text(135,350+i*42,`${r[0]}:`,16,palette.muted,600)+text(330,350+i*42,r[1],17,palette.ink,700,"middle"));
    [["Order ID","5001"],["Customer ID","1042"],["Sales","₹2,500"]].forEach((r,i)=>drawing+=text(725,350+i*42,`${r[0]}:`,16,palette.muted,600)+text(920,350+i*42,r[1],17,palette.ink,700,"middle"));
    drawing+=`<path d="M515 375H675m-12 -10 12 10 -12 10" fill="none" stroke="${palette.green}" stroke-width="4"/>`+text(600,535,"MATCH THE SAME UNIQUE KEY TO BRING RELATED FIELDS TOGETHER",16,palette.green,700,"middle");
  }
  else if (heading.includes("pivot") || heading.includes("rows area") || heading.includes("columns area") || heading.includes("values area") || heading.includes("filters area") || heading.includes("cross-tab") || heading.includes("slicer") || heading.includes("refresh") || heading.includes("summaris") || heading.includes("group dates") || heading.includes("explore different views") || heading.includes("interactive reporting") || heading.includes("explain the result")) {
    drawing=box(95,250,430,260,"#fff",palette.line,12)+box(620,250,485,260,"#fff",palette.line,12)+text(310,290,"SOURCE DATA",18,palette.green,700,"middle")+text(860,290,"PIVOT SUMMARY",18,palette.green,700,"middle");
    ["North · Jan · ₹5,200","South · Jan · ₹4,800","North · Feb · ₹6,100","South · Feb · ₹4,400"].forEach((v,i)=>drawing+=text(135,345+i*39,v,16,palette.ink,500));
    drawing+=text(570,390,"→",44,palette.green,700,"middle");
    ["Region       Jan       Feb","North       5,200     6,100","South       4,800     4,400","Grand total 10,000   10,500"].forEach((v,i)=>drawing+=text(665,345+i*43,v,16,palette.ink,i===0?700:500));
    drawing+=text(600,535,"DRAG FIELDS INTO ROWS, COLUMNS, VALUES OR FILTERS TO CHANGE THE SUMMARY",15,palette.green,700,"middle");
  }
  else if (heading.includes("quality") || heading.includes("garbage") || heading.includes("clean") || heading.includes("trim") || heading.includes("blank") || heading.includes("missing") || heading.includes("accuracy") || heading.includes("completeness") || heading.includes("validity") || heading.includes("profile") || heading.includes("preserve") || heading.includes("document") || heading.includes("identify before removing") || heading.includes("find and replace") || heading.includes("prepare the data")) {
    drawing=box(95,255,455,235,"#fff",palette.line,12)+box(650,255,455,235,"#fff",palette.line,12)+text(320,295,"RAW DATA",18,"#a14e3f",700,"middle")+text(875,295,"CLEANED DATA",18,palette.green,700,"middle");
    const raw=[["Ravi  ","17/12/26","2500"],["ravi","17-Dec-26","2,500"],["Priya","","180"]];
    const clean=[["Ravi","17-Dec-2026","2500"],["Priya","17-Dec-2026","180"],["Amit","18-Dec-2026","1200"]];
    raw.forEach((r,i)=>r.forEach((v,c)=>drawing+=text(145+c*130,355+i*42,v||"(blank)",16,"#a14e3f",500)));
    clean.forEach((r,i)=>r.forEach((v,c)=>drawing+=text(700+c*130,355+i*42,v,16,palette.green,500)));
    drawing+=`<path d="M555 370H640m-12 -9 12 9 -12 9" fill="none" stroke="${palette.green}" stroke-width="4"/>`+text(600,535,"STANDARDISE FORMATS · INVESTIGATE BLANKS · CHECK DUPLICATES · VALIDATE",15,palette.green,700,"middle");
  }
  else if (heading.includes("what is data") || heading.includes("what is information") || heading.includes("what is an insight")) {
    const stages=[["RAW DATA","Order 1001 · ₹2,500","Individual facts"],["INFORMATION","Daily sales · ₹50,000","Organised summary"],["INSIGHT","Weekend sales rise","Meaning + business action"]];
    stages.forEach((c,i)=>{const x=85+i*365; drawing+=box(x,285,320,185,i===0?palette.blue:i===2?palette.mint:"#fff",palette.line,14)+text(x+160,330,c[0],19,palette.green,700,"middle")+text(x+160,385,c[1],19,palette.ink,700,"middle")+text(x+160,430,c[2],15,palette.muted,500,"middle");if(i<2)drawing+=text(x+340,385,"→",30,palette.green,700,"middle");});
    drawing+=text(600,535,"RAW FACTS BECOME USEFUL WHEN THEY ARE ORGANISED AND INTERPRETED",16,palette.green,700,"middle");
  }
  else if (heading.includes("business goal")) {
    [["GOAL","Understand spending"],["MEASURE","Track income + expenses"],["OUTPUT","Dashboard + action"]].forEach((c,i)=>{const x=105+i*360; drawing+=box(x,290,300,165,i===2?palette.mint:"#fff",palette.line,14)+text(x+150,335,c[0],18,palette.green,700,"middle")+text(x+150,390,c[1],18,palette.ink,600,"middle");if(i<2)drawing+=text(x+325,380,"→",30,palette.green,700,"middle");});
    drawing+=text(600,535,"A PROJECT STARTS WITH A CLEAR GOAL AND A MEASURABLE RESULT",16,palette.green,700,"middle");
  }
  else if (heading.includes("total spend") || heading.includes("savings rate") || heading.includes("biggest category")) {
    drawing=box(100,270,300,195,palette.mint,palette.line,14)+box(450,270,300,195,"#fff",palette.line,14)+box(800,270,300,195,"#fff",palette.line,14);
    drawing+=text(250,315,"TOTAL SPEND",18,palette.green,700,"middle")+text(250,380,"₹68,300",31,palette.ink,700,"middle")+text(600,315,"SAVINGS RATE",18,palette.green,700,"middle")+text(600,380,"24%",31,palette.ink,700,"middle")+text(950,315,"TOP CATEGORY",18,palette.green,700,"middle")+text(950,380,"Rent · 35%",26,palette.ink,700,"middle")+text(600,535,"KPIs TURN MANY TRANSACTIONS INTO A FEW USEFUL PERFORMANCE MEASURES",15,palette.green,700,"middle");
  }
  else if (heading.includes("describe the finding") || heading.includes("explain why it matters") || heading.includes("recommend one action")) {
    const steps=[["FINDING","Food spending rose ₹1,200"],["MEANING","Food is now the 2nd-largest category"],["ACTION","Set a weekly food budget"]];
    steps.forEach((c,i)=>{const x=95+i*365; drawing+=box(x,285,320,185,i===2?palette.mint:"#fff",palette.line,14)+text(x+160,330,c[0],18,palette.green,700,"middle")+text(x+160,385,c[1],17,palette.ink,600,"middle");if(i<2)drawing+=text(x+340,380,"→",30,palette.green,700,"middle");});
    drawing+=text(600,535,"A GOOD INSIGHT NOTE CONNECTS EVIDENCE TO ONE PRACTICAL ACTION",16,palette.green,700,"middle");
  }
  else if (heading.includes("stretch goal")) {
    drawing=box(110,270,980,210,"#fff",palette.line,14)+text(150,315,"CATEGORY",17,palette.muted,700)+text(500,315,"BUDGET",17,palette.muted,700)+text(770,315,"ACTUAL",17,palette.muted,700)+text(150,375,"Food",20,palette.ink,600)+text(500,375,"₹8,000",20,palette.ink,600)+box(700,340,300,50,palette.red,"#d99b8f",8)+text(850,373,"₹9,200 · OVER",18,"#984b3e",700,"middle")+text(150,435,"Conditional formatting highlights the category that exceeds its budget.",17,palette.green,600);
  }
  else if (heading.includes("project rubric")) {
    const scores: Array<[string, number]> = [["Correctness",30],["Insight",25],["Clarity + visuals",20],["Process",15],["Creativity",10]];
    scores.forEach((r,i)=>{const y=285+i*45; drawing+=text(140,y+19,r[0],17,palette.ink,600)+`<rect x="420" y="${y}" width="520" height="25" rx="7" fill="#edf1f4"/><rect x="420" y="${y}" width="${520*r[1]/30}" height="25" rx="7" fill="#79bca6"/>`+text(985,y+19,`${r[1]} pts`,16,palette.green,700,"end");});
    drawing+=text(600,535,"TOTAL SCORE = 100 POINTS",17,palette.green,700,"middle");
  }
  else if (heading.includes("descriptive") || heading.includes("diagnostic") || heading.includes("predictive") || heading.includes("prescriptive") || heading.includes("analysis type")) {
    const cards=[["DESCRIPTIVE","What happened?","Last week: ₹2.4 lakh"],["DIAGNOSTIC","Why did it happen?","Stock-out in one category"],["PREDICTIVE","What may happen?","Demand may rise"],["PRESCRIPTIVE","What should we do?","Reorder before weekend"]];
    cards.forEach((c,i)=>{const x=85+i*270; drawing+=box(x,280,240,180,i===0?palette.mint:"#fff",palette.line,12)+text(x+120,320,c[0],15,palette.green,700,"middle")+text(x+120,365,c[1],16,palette.ink,700,"middle")+text(x+120,415,c[2],14,palette.muted,500,"middle");});
    drawing+=text(600,535,"FOUR DIFFERENT QUESTIONS · FOUR DIFFERENT PURPOSES",16,palette.green,700,"middle");
  }
  else if (heading.includes("ask") || heading.includes("collect") || heading.includes("analyse") || heading.includes("visualise") || heading.includes("decide") || heading.includes("business question") || heading.includes("data analysis") || heading.includes("analyst") || heading.includes("excel") || heading.includes("sql") || heading.includes("python") || heading.includes("power bi") || heading.includes("insight")) {
    const stages=["ASK","COLLECT","CLEAN","ANALYSE","VISUALISE","DECIDE"];
    stages.forEach((v,i)=>{const x=75+i*180; drawing+=box(x,320,155,100,i===0?palette.mint:"#fff",palette.line,12)+text(x+77,360,v,16,palette.green,700,"middle")+text(x+77,392,["Question","Records","Quality","Patterns","Chart","Action"][i],14,palette.muted,500,"middle"); if(i<5)drawing+=text(x+166,380,"→",25,palette.green,700,"middle");});
    drawing+=text(600,535,"FOLLOW THE EVIDENCE FROM A CLEAR QUESTION TO A BUSINESS ACTION",16,palette.green,700,"middle");
  }
  else {
    // Every remaining concept receives a worked-example diagram, never a title-only placeholder.
    drawing=box(95,255,1010,245,"#fff",palette.line,12)+text(140,300,"CONCEPT",16,palette.muted,700)+text(140,350,topic.heading,24,palette.green,700)+text(140,405,"BUSINESS EXAMPLE",16,palette.muted,700)+text(140,450,short(topic.example,90),18,palette.ink,500)+text(600,535,"READ THE EXAMPLE AS A REAL ZENVO MART DATA TASK",16,palette.green,700,"middle");
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 1200 600"><rect width="1200" height="600" rx="22" fill="#fbfcfd" stroke="#dce5e8" stroke-width="3"/><rect x="28" y="25" width="270" height="40" rx="10" fill="#e8f3ed"/><text x="48" y="52" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#287b61">TOPIC EXAMPLE</text><text x="45" y="115" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#23364a">${label}</text><text x="45" y="158" font-family="Arial,sans-serif" font-size="19" fill="#3c4c5c">${description}</text>${drawing}<rect x="45" y="555" width="1110" height="32" rx="8" fill="#fff5dc" stroke="#f2e5bf"/><text x="65" y="578" font-family="Arial,sans-serif" font-size="14" font-weight="600" fill="#4d4a3c">EXAMPLE: ${example}</text></svg>`;
  return { url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`, alt: `Worked teaching example showing ${topic.heading} with Zenvo Mart data` };
}

function getTopicLearningSections(topic: Topic) {
  const h = topic.heading.toLowerCase();
  let how = "Start by identifying the field or result involved. Look at the example, check what each value represents, and follow the same rule consistently across the dataset. Then verify the result against the original records before using it in a report.";
  let why = "This matters because analysts need consistent, trustworthy evidence. A clear method makes the work easier to explain, repeat and check, and helps managers make decisions based on the same understanding of the data.";
  if (/row|column|cell|range|variable per|observation per/.test(h)) {
    how = "Find the field names in the header row first. Read across a row to understand one complete record, then read down a column to compare the same field across many records. A cell is the intersection of one row and one column, while a range is a selected block of cells. Always keep the values that belong to one record together when sorting or filtering.";
    why = "A well-organised spreadsheet prevents values from becoming separated from the records they describe. It also makes formulas, filters, pivot tables and charts work more reliably.";
  } else if (/text|number|date|boolean|structured|unstructured|structure|nominal|ordinal|discrete|continuous|tidy data/.test(h)) {
    how = "Identify what each value represents before choosing how to store or analyse it. Text is used for names and labels, numbers for quantities, dates for time, and Boolean values for true/false states. Categorical values may be nominal or ordinal, while numeric values may be counted or measured. Keep one variable in each column and use a consistent format so the spreadsheet or analysis tool interprets each field correctly.";
    why = "The data type controls which operations make sense. A date can be grouped by month, a number can be summed or averaged, and a category can be counted or compared. If a value is stored in the wrong form, formulas, filters and charts may produce incorrect results.";
  } else if (/formula|sum|average|min|max|count|\bif\b|\band\b|\bor\b|operator|criteria|calculation|bracket|reference|equals/.test(h)) {
    how = "Begin every spreadsheet formula with an equals sign. Select the input cells or ranges, choose the correct function or operator, and check whether the cell references should move when the formula is copied. Use parentheses to make calculation order clear. After entering the formula, test it with a small example and compare the result with a manual calculation.";
    why = "Formulas make calculations repeatable and reduce manual work. Correct references and criteria are essential: a formula can look valid but still return the wrong answer if it points to the wrong cells or tests the wrong condition.";
  } else if (/sort|filter|duplicate|highlight|data bar|colour scale|icon set|top and bottom|validation|dropdown|header|selected range/.test(h)) {
    how = "Select the complete dataset, including all related columns and the header row. Apply the rule to the intended range, preview which records are affected, and confirm that every row stays intact. For filters, remember that unmatched rows are hidden rather than deleted. For duplicate checks, inspect the matching key and confirm whether the records are truly repeated before removing anything.";
    why = "These tools help analysts find records, compare values and prevent invalid entries without changing the meaning of the dataset. Applying them to the wrong range can misalign records or hide important evidence.";
  } else if (/chart|visual|bar|line|scatter|histogram|part-to-whole|axis|legend|clutter|colour|insight/.test(h)) {
    how = "Write the question the chart must answer before choosing a visual. Identify the measure, categories or time period, then select a chart that matches the task. Add a clear title, readable labels and units. Check the axis scale and legend, remove decoration that does not add meaning, and write one sentence describing the main pattern.";
    why = "A chart is useful only when the audience can read it correctly. The right visual makes comparisons and trends easier to notice, while poor scales, missing labels or unnecessary effects can create a misleading message.";
  } else if (/lookup|vlookup|xlookup|match|index|unmatched|missing match|unique identifier|key/.test(h)) {
    how = "Choose a field that identifies the same entity in both datasets, such as Customer ID. Check that the key is consistent and, where required, unique. Search for that key in the lookup table and return the requested field. Decide whether an exact match is required, handle missing matches visibly, and review unmatched IDs instead of silently ignoring them.";
    why = "Lookups connect information stored in separate tables. A wrong or duplicated key can attach a sale to the wrong customer, so key quality and match behaviour must be checked before reporting.";
  } else if (/pivot|summaris|cross-tab|rows area|columns area|values area|filters area|slicer|refresh|group dates/.test(h)) {
    how = "Start with a tidy source table where each column has one field and each row is one record. Place grouping fields in Rows or Columns, numeric measures in Values, and optional restrictions in Filters or Slicers. Choose the correct summary such as Sum, Count or Average, group dates consistently, and refresh the pivot after the source data changes.";
    why = "Pivot tables summarise large datasets quickly and let managers explore the same data from different angles. Checking the source range and aggregation method prevents incomplete or misleading summaries.";
  } else if (/quality|garbage|clean|trim|blank|missing|accuracy|completeness|validity|profile|preserve|document|duplicate/.test(h)) {
    how = "Keep an untouched copy of the raw data. Profile the fields, identify blanks, inconsistent labels, extra spaces, invalid formats and possible duplicates. Apply a documented cleaning rule, keep a record of what changed, and validate the cleaned result by checking row counts, totals and sample records against the original.";
    why = "Poor-quality input creates poor-quality analysis. Documented cleaning protects the original evidence, makes the process repeatable and gives the team confidence that changes were made carefully rather than guessed.";
  } else if (/total spend|savings rate|biggest category|kpi|business goal|project rubric|stretch goal|describe the finding|explain why|recommend one action/.test(h)) {
    how = "Choose a measure that directly supports the project goal, define the time period, and calculate it from the cleaned records. Check that the numerator and denominator use the same period and that totals reconcile to the source data. Present the result with a clear label, unit and short explanation, then connect it to a practical action the business or project owner can take.";
    why = "A useful KPI or insight makes a large dataset easier to act on. Clear definitions prevent teams from comparing different measures, while an evidence-based recommendation shows how the analysis supports a real decision.";
  } else if (/descriptive|diagnostic|predictive|prescriptive|data analysis|business question|why businesses|ask|collect|analyse|visualise|decide|analyst|excel|sql|python|power bi|insight|information|data\?/.test(h)) {
    how = "Translate the business concern into a measurable question, collect only the records needed, and check their quality before analysis. Summarise or compare the data, look for patterns that answer the question, and explain the evidence in plain language. Finish with a practical action and a way to measure whether that action worked.";
    why = "This connects technical work to a business outcome. The manager does not need calculations alone; they need a trustworthy explanation of what happened, what it may mean and what should be checked or changed next.";
  }
  return [
    { title: "Understand the concept", body: topic.explanation },
    { title: "How it works in practice", body: how },
    { title: "Zenvo Mart example", body: topic.example },
    { title: "Why this matters to a Data Analyst", body: why }
  ];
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

/** Create short, topic-specific MCQs. Practice and Reflect use separate topic groups and question styles. */
function buildTopicQuestions(topics: Topic[], section: "practice" | "reflect", dayNumber: number): Question[] {
  if (topics.length < 4) return [];
  const pool = topics.filter((_, index) => section === "practice" ? index % 2 === 0 : index % 2 === 1);
  if (!pool.length) return [];
  // Spread questions across the available course history so early topics do not
  // crowd out later learning as the learner progresses through the 90 days.
  const questionCount = Math.min(section === "practice" ? 8 : 5, pool.length);
  const selectedTopics = questionCount === pool.length
    ? pool
    : Array.from({ length: questionCount }, (_, index) => pool[Math.floor(index * pool.length / questionCount)]);

  return selectedTopics.map((topic, index) => {
    const otherHeadings = topics
      .filter((candidate) => candidate.heading !== topic.heading)
      .map((candidate) => candidate.heading);
    const start = (index * 3 + (section === "reflect" ? 1 : 0)) % otherHeadings.length;
    const wrong = Array.from({ length: 3 }, (_, offset) => otherHeadings[(start + offset) % otherHeadings.length]);
    const options = [topic.heading, ...wrong];
    const answer = (index + (section === "practice" ? 1 : 3)) % 4;
    const shuffled = [...options];
    const [correct] = shuffled.splice(0, 1);
    shuffled.splice(answer, 0, correct);

    const example = topic.example.trim();
    const explanation = topic.explanation.trim();
    const firstSentence = explanation.split(/(?<=[.!?])\s+/)[0] || explanation;
    const sourceDay = topic.sourceDay ?? dayNumber;
    const question = section === "practice"
      ? `Day ${dayNumber} Practice · Review from Day ${sourceDay}: The lesson gives this example — “${example}” Which topic does it demonstrate?`
      : `Day ${dayNumber} Reflect: You are explaining this idea to a business manager — “${firstSentence}” Which lesson topic are you reflecting on?`;

    return {
      question,
      options: shuffled,
      answer,
      explanation: `${topic.heading}: ${explanation} Example: ${example}`
    };
  });
}

function SectionKnowledgeCheck({ title, questions, onComplete }: { title: string; questions: Question[]; onComplete?: (score: number) => void }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const currentQuestion = questions[questionIndex];

  function submit() {
    if (selected === null || submitted || !currentQuestion) return;
    setSubmitted(true);
    if (selected === currentQuestion.answer) setScore((value) => value + 1);
  }
  function next() {
    if (!submitted) return;
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((value) => value + 1);
      setSelected(null);
      setSubmitted(false);
    } else { setFinished(true); onComplete?.(score); }
  }
  function restart() {
    setQuestionIndex(0); setSelected(null); setSubmitted(false); setScore(0); setFinished(false);
  }

  return (
    <section className="section-knowledge-check">
      <div className="section-quiz-heading">
        <div>
          <span className="story-label"><Brain size={15}/> {title}</span>
          <h2>{finished ? "Knowledge check completed" : "Check what you learned"}</h2>
          {!finished && <p>Every question is based on the topics covered so far in your course.</p>}
        </div>
        {!finished && questions.length > 0 && <span className="section-quiz-count">QUESTION {questionIndex + 1} / {questions.length}</span>}
      </div>
      {!questions.length ? (
        <div className="section-quiz-empty"><p>There are no additional questions in this knowledge check for this day.</p><button className="day-primary-btn" type="button" onClick={() => onComplete?.(0)}>Continue <ArrowRight size={16}/></button></div>
      ) : finished ? (
        <div className="section-quiz-result">
          <strong>{score} / {questions.length}</strong>
          <span>correct answers</span>
          <p>{score === questions.length ? "Excellent work. You answered every question correctly." : "Review the explanations and try again to strengthen your understanding."}</p>
          <button className="day-primary-btn" type="button" onClick={restart}>Retake MCQs <ArrowRight size={16}/></button>
        </div>
      ) : (
        <>
          <div className="section-quiz-progress"><div style={{ width: `${((questionIndex + (submitted ? 1 : 0)) / questions.length) * 100}%` }}/></div>
          <h3 className="section-quiz-question">{currentQuestion.question}</h3>
          <div className="quiz-options">
            {currentQuestion.options.map((option, index) => (
              <button key={`${questionIndex}-${index}`} type="button" disabled={submitted} onClick={() => setSelected(index)}
                className={`quiz-option ${selected === index ? "chosen" : ""} ${submitted && index === currentQuestion.answer ? "correct" : ""} ${submitted && selected === index && selected !== currentQuestion.answer ? "incorrect" : ""}`}>
                <span>{String.fromCharCode(65 + index)}</span><strong className="quiz-option-label">{option}</strong>
                {submitted && index === currentQuestion.answer && <Check size={17}/>}
              </button>
            ))}
          </div>
          {submitted && (
            <div className={`answer-feedback ${selected === currentQuestion.answer ? "right" : "try-again"}`}>
              <b>{selected === currentQuestion.answer ? "Correct!" : "Wrong answer"}</b>
              <p>{selected === currentQuestion.answer ? "You selected the correct option. " : `The correct answer is: ${currentQuestion.options[currentQuestion.answer]}. `}{currentQuestion.explanation}</p>
            </div>
          )}
          <div className="section-quiz-controls">
            <span>Score: {score} / {questions.length}</span>
            {!submitted
              ? <button className="day-primary-btn" type="button" disabled={selected === null} onClick={submit}>Submit Answer <Check size={16}/></button>
              : <button className="day-primary-btn" type="button" onClick={next}>{questionIndex === questions.length - 1 ? "View Result" : "Next Question"} <ArrowRight size={16}/></button>}
          </div>
        </>
      )}
    </section>
  );
}

type SQLExercise = { day: number; title: string; prompt: string; starter: string; answer: string; explanation: string };

const sqlPracticeBank: SQLExercise[] = [
  { day: 1, title: "Select customer names", prompt: "Zenvo Mart wants a list of customer names. Write a query that returns only the customer_name column from the customers table.", starter: "SELECT customer_name\nFROM customers;", answer: "SELECT customer_name FROM customers;", explanation: "SELECT chooses the column and FROM identifies the table. Start by requesting only the field needed." },
  { day: 2, title: "Filter orders by city", prompt: "Show all orders placed by customers in Hyderabad. The orders table contains order_id, customer_id, city and total_amount. Return every column for matching rows.", starter: "SELECT *\nFROM orders\nWHERE ...;", answer: "SELECT * FROM orders WHERE city = 'Hyderabad';", explanation: "WHERE filters rows. Text values such as Hyderabad must be enclosed in single quotes." },
  { day: 3, title: "Use two conditions", prompt: "Find orders from Hyderabad with a total amount greater than 5000. Both conditions must be true.", starter: "SELECT *\nFROM orders\nWHERE ...;", answer: "SELECT * FROM orders WHERE city = 'Hyderabad' AND total_amount > 5000;", explanation: "AND keeps only rows that satisfy both the city and amount conditions." },
  { day: 4, title: "Filter a list of cities", prompt: "Return orders from either Hyderabad or Pune using the IN operator.", starter: "SELECT *\nFROM orders\nWHERE ...;", answer: "SELECT * FROM orders WHERE city IN ('Hyderabad', 'Pune');", explanation: "IN checks a column against a list of allowed values." },
  { day: 5, title: "Find undelivered orders", prompt: "Find orders that do not yet have a delivery date. The delivery_date column is NULL for these orders.", starter: "SELECT *\nFROM orders\nWHERE ...;", answer: "SELECT * FROM orders WHERE delivery_date IS NULL;", explanation: "Use IS NULL to find missing values. Do not use = NULL." },
  { day: 6, title: "Sort the largest orders", prompt: "Show the five highest-value orders first. Return order_id and total_amount only.", starter: "SELECT order_id, total_amount\nFROM orders\n...;", answer: "SELECT order_id, total_amount FROM orders ORDER BY total_amount DESC LIMIT 5;", explanation: "ORDER BY total_amount DESC sorts from highest to lowest. LIMIT 5 returns only five rows." },
  { day: 7, title: "Give a column an alias", prompt: "Return order_id and total_amount, but display total_amount with the result heading order_value.", starter: "SELECT order_id, ...\nFROM orders;", answer: "SELECT order_id, total_amount AS order_value FROM orders;", explanation: "AS assigns a readable temporary name to a result column." },
  { day: 8, title: "Calculate total revenue", prompt: "Calculate the total revenue from all orders. Name the result total_revenue.", starter: "SELECT ...\nFROM orders;", answer: "SELECT SUM(total_amount) AS total_revenue FROM orders;", explanation: "SUM adds the values in a numeric column. The alias makes the output easier to understand." },
  { day: 9, title: "Revenue by city", prompt: "Calculate total order revenue for each city. Return city and total_revenue, with one row per city.", starter: "SELECT city, ...\nFROM orders\n...;", answer: "SELECT city, SUM(total_amount) AS total_revenue FROM orders GROUP BY city;", explanation: "GROUP BY creates one group for each city, and SUM calculates revenue within each group." },
  { day: 10, title: "Filter grouped results", prompt: "Show only cities whose total order revenue is greater than 100000.", starter: "SELECT city, SUM(total_amount) AS total_revenue\nFROM orders\nGROUP BY city\n...;", answer: "SELECT city, SUM(total_amount) AS total_revenue FROM orders GROUP BY city HAVING SUM(total_amount) > 100000;", explanation: "HAVING filters groups after aggregation. WHERE is used to filter individual rows before grouping." },
  { day: 11, title: "Count unique customers", prompt: "Count how many different customers have placed orders. Name the result unique_customers.", starter: "SELECT ...\nFROM orders;", answer: "SELECT COUNT(DISTINCT customer_id) AS unique_customers FROM orders;", explanation: "COUNT(DISTINCT customer_id) counts each non-NULL customer ID once." },
  { day: 12, title: "Count orders by status", prompt: "Count the number of orders for each status. Return status and order_count.", starter: "SELECT status, ...\nFROM orders\n...;", answer: "SELECT status, COUNT(*) AS order_count FROM orders GROUP BY status;", explanation: "COUNT(*) counts rows in each status group, including rows where other columns are NULL." },
  { day: 13, title: "Join orders to customers", prompt: "Show each order ID with the customer's name. Match orders.customer_id with customers.customer_id.", starter: "SELECT o.order_id, c.customer_name\nFROM orders o\n...;", answer: "SELECT o.order_id, c.customer_name FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id;", explanation: "INNER JOIN returns orders that have a matching customer record. The ON clause defines the matching keys." },
  { day: 14, title: "Keep customers with no orders", prompt: "List every customer and any matching order ID. Customers who have never placed an order must still appear.", starter: "SELECT c.customer_id, c.customer_name, o.order_id\nFROM customers c\n...;", answer: "SELECT c.customer_id, c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;", explanation: "LEFT JOIN keeps every row from customers and fills order columns with NULL when no order matches." },
  { day: 15, title: "Find customers with more than two orders", prompt: "Return customer IDs and their order counts, but only include customers with more than two orders.", starter: "SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nGROUP BY customer_id\n...;", answer: "SELECT customer_id, COUNT(*) AS order_count FROM orders GROUP BY customer_id HAVING COUNT(*) > 2;", explanation: "Group orders by customer, count each group, then use HAVING to keep groups with more than two rows." },
  { day: 16, title: "Find orders above average", prompt: "Return orders whose total_amount is greater than the average order amount. Use a subquery to calculate the average.", starter: "SELECT *\nFROM orders\nWHERE ...;", answer: "SELECT * FROM orders WHERE total_amount > (SELECT AVG(total_amount) FROM orders);", explanation: "The inner query calculates the average order amount. The outer query returns orders above that value." },
  { day: 17, title: "Find customers who have ordered", prompt: "Return customer IDs and names for customers who have at least one order. Use EXISTS.", starter: "SELECT c.customer_id, c.customer_name\nFROM customers c\nWHERE ...;", answer: "SELECT c.customer_id, c.customer_name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);", explanation: "EXISTS checks whether the subquery finds at least one matching order for each customer." },
  { day: 18, title: "Build a revenue CTE", prompt: "Use a CTE named city_sales to calculate total revenue by city, then return cities with revenue above 100000.", starter: "WITH city_sales AS (\n  ...\n)\nSELECT *\nFROM city_sales\n...;", answer: "WITH city_sales AS (SELECT city, SUM(total_amount) AS total_revenue FROM orders GROUP BY city) SELECT * FROM city_sales WHERE total_revenue > 100000;", explanation: "A CTE names an intermediate result. The outer query can filter the grouped city revenue without repeating the aggregation." },
  { day: 21, title: "Investigate revenue by category", prompt: "Join orders to order_items and products, then calculate revenue by product category. Assume order_items has order_id, product_id and quantity; products has product_id, category and price.", starter: "SELECT p.category, ...\nFROM orders o\nJOIN order_items oi ON ...\nJOIN products p ON ...\nGROUP BY ...;", answer: "SELECT p.category, SUM(oi.quantity * p.price) AS revenue FROM orders o JOIN order_items oi ON o.order_id = oi.order_id JOIN products p ON oi.product_id = p.product_id GROUP BY p.category;", explanation: "Join each order item to its product, calculate item revenue as quantity multiplied by price, and group the result by category." },
  { day: 22, title: "Segment orders with CASE", prompt: "Label each order as 'Large' when total_amount is at least 5000 and 'Standard' otherwise. Return order_id and the label as order_size.", starter: "SELECT order_id,\n  CASE ...\nEND AS order_size\nFROM orders;", answer: "SELECT order_id, CASE WHEN total_amount >= 5000 THEN 'Large' ELSE 'Standard' END AS order_size FROM orders;", explanation: "CASE WHEN creates a value based on a condition. Put the threshold in the WHEN condition and provide an ELSE fallback." },
  { day: 23, title: "Use a multi-step CTE", prompt: "Create a CTE named customer_sales that calculates total spend per customer, then return customers whose spend is above 20000.", starter: "WITH customer_sales AS (\n  ...\n)\nSELECT * FROM customer_sales\n...;", answer: "WITH customer_sales AS (SELECT customer_id, SUM(total_amount) AS total_spend FROM orders GROUP BY customer_id) SELECT * FROM customer_sales WHERE total_spend > 20000;", explanation: "The CTE first calculates customer-level spend. The outer query filters the named result." },
  { day: 24, title: "Rank products within categories", prompt: "Rank products by price within each category, with the most expensive product ranked first. Return product_id, category, price and product_rank.", starter: "SELECT product_id, category, price,\n  ... AS product_rank\nFROM products;", answer: "SELECT product_id, category, price, RANK() OVER (PARTITION BY category ORDER BY price DESC) AS product_rank FROM products;", explanation: "PARTITION BY restarts ranking for each category. ORDER BY price DESC puts the highest-priced product first." },
  { day: 25, title: "Compare monthly revenue", prompt: "Assume a monthly_sales table with month_start and revenue. Return each month, revenue and the previous month's revenue using LAG.", starter: "SELECT month_start, revenue,\n  ... AS previous_revenue\nFROM monthly_sales\n...;", answer: "SELECT month_start, revenue, LAG(revenue) OVER (ORDER BY month_start) AS previous_revenue FROM monthly_sales ORDER BY month_start;", explanation: "LAG reads a value from the previous row in the ordered window. Ordering by month_start makes the comparison chronological." },
  { day: 26, title: "Read only required columns", prompt: "Write an efficient query that returns order_id and total_amount for orders above 5000. Do not use SELECT *.", starter: "SELECT ...\nFROM orders\nWHERE ...;", answer: "SELECT order_id, total_amount FROM orders WHERE total_amount > 5000;", explanation: "Selecting only required columns reduces unnecessary data transfer and makes the result easier to inspect." },
  { day: 28, title: "Calculate customer first-order dates", prompt: "Return each customer ID and their first order date. Use MIN and GROUP BY.", starter: "SELECT customer_id, ...\nFROM orders\n...;", answer: "SELECT customer_id, MIN(order_date) AS first_order_date FROM orders GROUP BY customer_id;", explanation: "MIN finds the earliest order date within each customer group. This is a useful first step for cohort analysis." },

  { day: 19, title: "Find each customer's latest order", prompt: "Return each customer_id and their latest order_date using MAX. Show one row per customer.", starter: "SELECT customer_id, ...\nFROM orders\n...;", answer: "SELECT customer_id, MAX(order_date) AS latest_order_date FROM orders GROUP BY customer_id;", explanation: "MAX returns the latest date within each customer group. GROUP BY creates one result row per customer." },
  { day: 20, title: "Find customers with repeat purchases", prompt: "Return customer IDs with at least three distinct order dates. Group by customer and filter the grouped results.", starter: "SELECT customer_id, ...\nFROM orders\nGROUP BY customer_id\n...;", answer: "SELECT customer_id, COUNT(DISTINCT order_date) AS purchase_days FROM orders GROUP BY customer_id HAVING COUNT(DISTINCT order_date) >= 3;", explanation: "COUNT(DISTINCT order_date) counts unique purchase dates. HAVING filters the customer groups after aggregation." },
  { day: 27, title: "Find products never ordered", prompt: "List product_id and product_name for products that do not appear in order_items. Use a LEFT JOIN.", starter: "SELECT p.product_id, p.product_name\nFROM products p\n...;", answer: "SELECT p.product_id, p.product_name FROM products p LEFT JOIN order_items oi ON p.product_id = oi.product_id WHERE oi.product_id IS NULL;", explanation: "LEFT JOIN preserves every product. The IS NULL filter keeps only products without a matching order item." },
  { day: 29, title: "Calculate average basket value by customer", prompt: "Return each customer_id and their average order amount, rounded to two decimal places.", starter: "SELECT customer_id, ...\nFROM orders\n...;", answer: "SELECT customer_id, ROUND(AVG(total_amount), 2) AS average_order_value FROM orders GROUP BY customer_id;", explanation: "AVG calculates the mean order value per customer, and ROUND formats it to two decimal places." },
  { day: 30, title: "Find orders placed in a date range", prompt: "Return order_id, order_date and total_amount for orders placed during January 2026, including both boundary dates.", starter: "SELECT order_id, order_date, total_amount\nFROM orders\nWHERE ...;", answer: "SELECT order_id, order_date, total_amount FROM orders WHERE order_date >= DATE '2026-01-01' AND order_date < DATE '2026-02-01';", explanation: "A half-open date range includes all times on January 31 when order_date is a timestamp." },
  { day: 31, title: "Create daily order totals", prompt: "Return one row per order date with the number of orders and total revenue for that date.", starter: "SELECT order_date, ...\nFROM orders\n...;", answer: "SELECT order_date, COUNT(*) AS order_count, SUM(total_amount) AS daily_revenue FROM orders GROUP BY order_date ORDER BY order_date;", explanation: "GROUP BY date creates daily groups. COUNT and SUM calculate volume and revenue for each day." },
  { day: 32, title: "Calculate each order's share of revenue", prompt: "Return order_id, total_amount and its percentage of all order revenue, rounded to two decimals.", starter: "SELECT order_id, total_amount, ...\nFROM orders;", answer: "SELECT order_id, total_amount, ROUND(100.0 * total_amount / NULLIF(SUM(total_amount) OVER (), 0), 2) AS revenue_percentage FROM orders;", explanation: "SUM OVER () calculates the overall revenue without collapsing rows. NULLIF protects against division by zero." },
  { day: 33, title: "Identify high-value customers", prompt: "Return customers whose lifetime spend is at least 50000. Show customer_id and lifetime_spend.", starter: "SELECT customer_id, ...\nFROM orders\n...;", answer: "SELECT customer_id, SUM(total_amount) AS lifetime_spend FROM orders GROUP BY customer_id HAVING SUM(total_amount) >= 50000;", explanation: "SUM calculates lifetime spend per customer. HAVING applies the threshold to the aggregated total." },
  { day: 34, title: "Find the first purchase for each customer", prompt: "Return customer_id, order_id and order_date for each customer's earliest order using ROW_NUMBER.", starter: "WITH ranked_orders AS (...)\nSELECT ...\nFROM ranked_orders\n...;", answer: "WITH ranked_orders AS (SELECT customer_id, order_id, order_date, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS rn FROM orders) SELECT customer_id, order_id, order_date FROM ranked_orders WHERE rn = 1;", explanation: "ROW_NUMBER orders each customer's purchases from earliest to latest. Filtering rn = 1 keeps the first purchase." },
  { day: 35, title: "Compare each order with the customer average", prompt: "Return orders whose amount is greater than that customer's average order amount. Use a window function.", starter: "SELECT order_id, customer_id, total_amount, ...\nFROM orders\n...;", answer: "SELECT order_id, customer_id, total_amount FROM (SELECT order_id, customer_id, total_amount, AVG(total_amount) OVER (PARTITION BY customer_id) AS customer_average FROM orders) customer_orders WHERE total_amount > customer_average;", explanation: "The window average is calculated separately for each customer while retaining individual order rows." },
  { day: 36, title: "Find monthly revenue", prompt: "Return each calendar month and its total revenue, sorted from earliest to latest month.", starter: "SELECT DATE_TRUNC('month', order_date), ...\nFROM orders\n...;", answer: "SELECT DATE_TRUNC('month', order_date) AS sales_month, SUM(total_amount) AS monthly_revenue FROM orders GROUP BY DATE_TRUNC('month', order_date) ORDER BY sales_month;", explanation: "DATE_TRUNC groups dates into calendar months. SUM then calculates revenue for each month." },
  { day: 37, title: "Calculate month-over-month revenue change", prompt: "Use monthly totals to return each month, revenue, previous-month revenue and the absolute change.", starter: "WITH monthly AS (...)\nSELECT ...\nFROM monthly;", answer: "WITH monthly AS (SELECT DATE_TRUNC('month', order_date) AS sales_month, SUM(total_amount) AS revenue FROM orders GROUP BY DATE_TRUNC('month', order_date)) SELECT sales_month, revenue, LAG(revenue) OVER (ORDER BY sales_month) AS previous_revenue, revenue - LAG(revenue) OVER (ORDER BY sales_month) AS revenue_change FROM monthly ORDER BY sales_month;", explanation: "The CTE calculates monthly revenue once. LAG retrieves the previous month so the difference can be calculated." },
  { day: 38, title: "Classify customers by spend", prompt: "Show each customer_id and label their total spend as 'VIP' for 50000 or more, 'Regular' for 10000 or more, otherwise 'New'.", starter: "WITH spend AS (...)\nSELECT customer_id, CASE ...\nFROM spend;", answer: "WITH spend AS (SELECT customer_id, SUM(total_amount) AS total_spend FROM orders GROUP BY customer_id) SELECT customer_id, CASE WHEN total_spend >= 50000 THEN 'VIP' WHEN total_spend >= 10000 THEN 'Regular' ELSE 'New' END AS customer_segment FROM spend;", explanation: "Aggregate spend first, then use ordered CASE conditions to assign each customer to one segment." },
  { day: 39, title: "Find the top three orders per city", prompt: "Return the three highest-value orders in each city, including city, order_id and total_amount.", starter: "WITH ranked AS (...)\nSELECT ...\nFROM ranked\n...;", answer: "WITH ranked AS (SELECT city, order_id, total_amount, ROW_NUMBER() OVER (PARTITION BY city ORDER BY total_amount DESC, order_id) AS rn FROM orders) SELECT city, order_id, total_amount FROM ranked WHERE rn <= 3 ORDER BY city, total_amount DESC;", explanation: "ROW_NUMBER ranks orders separately inside each city. Filtering to ranks 1 through 3 returns each city's top orders." },
  { day: 40, title: "Measure cancelled order rate", prompt: "Return the percentage of all orders whose status is 'Cancelled', rounded to two decimals.", starter: "SELECT ...\nFROM orders;", answer: "SELECT ROUND(100.0 * COUNT(*) FILTER (WHERE status = 'Cancelled') / NULLIF(COUNT(*), 0), 2) AS cancelled_order_percentage FROM orders;", explanation: "The FILTER clause counts cancelled orders while COUNT(*) supplies the total denominator." },
  { day: 41, title: "Find customers with no completed orders", prompt: "Return customer IDs and names for customers who have no order with status 'Completed'. Use NOT EXISTS.", starter: "SELECT c.customer_id, c.customer_name\nFROM customers c\nWHERE ...;", answer: "SELECT c.customer_id, c.customer_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = 'Completed');", explanation: "NOT EXISTS keeps customers for whom the correlated subquery finds no completed order." },
  { day: 42, title: "Remove duplicate customer records from results", prompt: "Return one row per email address from customers, showing the alphabetically first customer_name for each email.", starter: "SELECT DISTINCT ON (...) ...\nFROM customers\n...;", answer: "SELECT DISTINCT ON (email) email, customer_name FROM customers ORDER BY email, customer_name;", explanation: "DISTINCT ON keeps the first row for each email. ORDER BY makes the selected name deterministic." },
  { day: 43, title: "Check missing values in customer data", prompt: "Count customers with a missing email address and return the count as missing_email_count.", starter: "SELECT ...\nFROM customers\n...;", answer: "SELECT COUNT(*) AS missing_email_count FROM customers WHERE email IS NULL;", explanation: "IS NULL identifies missing email values, and COUNT(*) counts the matching customer rows." },
  { day: 44, title: "Standardise city names in output", prompt: "Return customer_id and city with leading and trailing spaces removed and the city displayed in uppercase.", starter: "SELECT customer_id, ...\nFROM customers;", answer: "SELECT customer_id, UPPER(TRIM(city)) AS clean_city FROM customers;", explanation: "TRIM removes surrounding spaces and UPPER standardises the displayed city values." },
  { day: 45, title: "Find products with below-average prices", prompt: "Return product_id, product_name and price for products priced below the overall product average.", starter: "SELECT ...\nFROM products\nWHERE ...;", answer: "SELECT product_id, product_name, price FROM products WHERE price < (SELECT AVG(price) FROM products);", explanation: "The subquery calculates the overall average price. The outer query selects products below it." },
  { day: 46, title: "Calculate product units sold", prompt: "Return each product_id and total units sold by summing quantity in order_items. Include only products with recorded order items.", starter: "SELECT product_id, ...\nFROM order_items\n...;", answer: "SELECT product_id, SUM(quantity) AS units_sold FROM order_items GROUP BY product_id ORDER BY units_sold DESC;", explanation: "SUM(quantity) adds units across all order lines for each product." },
  { day: 47, title: "Calculate revenue per product", prompt: "Return product_id and revenue using quantity multiplied by the product price. Join order_items to products.", starter: "SELECT p.product_id, ...\nFROM order_items oi\nJOIN products p ON ...\n...;", answer: "SELECT p.product_id, SUM(oi.quantity * p.price) AS product_revenue FROM order_items oi JOIN products p ON oi.product_id = p.product_id GROUP BY p.product_id;", explanation: "The join supplies the product price for each order line. Multiplying by quantity and summing gives product revenue." },
  { day: 48, title: "Find each category's best-selling product", prompt: "Return the highest-unit-selling product in each category using a window rank. Include category, product_id and units_sold.", starter: "WITH product_units AS (...), ranked AS (...)\nSELECT ...;", answer: "WITH product_units AS (SELECT p.category, p.product_id, SUM(oi.quantity) AS units_sold FROM products p JOIN order_items oi ON p.product_id = oi.product_id GROUP BY p.category, p.product_id), ranked AS (SELECT category, product_id, units_sold, ROW_NUMBER() OVER (PARTITION BY category ORDER BY units_sold DESC, product_id) AS rn FROM product_units) SELECT category, product_id, units_sold FROM ranked WHERE rn = 1;", explanation: "First aggregate units by product and category, then rank products within each category." },
  { day: 49, title: "Compare product revenue with category revenue", prompt: "Return product_id, category, product revenue and category revenue using a window SUM.", starter: "WITH product_revenue AS (...)\nSELECT ..., SUM(...) OVER (...)\nFROM product_revenue;", answer: "WITH product_revenue AS (SELECT p.product_id, p.category, SUM(oi.quantity * p.price) AS revenue FROM products p JOIN order_items oi ON p.product_id = oi.product_id GROUP BY p.product_id, p.category) SELECT product_id, category, revenue, SUM(revenue) OVER (PARTITION BY category) AS category_revenue FROM product_revenue;", explanation: "The CTE calculates revenue per product. The window SUM adds those product totals within each category." },
  { day: 50, title: "Find orders with unusually high values", prompt: "Return orders whose total_amount is greater than twice the average order amount.", starter: "SELECT *\nFROM orders\nWHERE ...;", answer: "SELECT * FROM orders WHERE total_amount > 2 * (SELECT AVG(total_amount) FROM orders);", explanation: "The scalar subquery calculates the average, and the outer filter finds orders above twice that benchmark." },
  { day: 51, title: "Calculate median order value", prompt: "Return the median total_amount across all orders as median_order_value.", starter: "SELECT ...\nFROM orders;", answer: "SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY total_amount) AS median_order_value FROM orders;", explanation: "PERCENTILE_CONT(0.5) calculates the continuous 50th percentile, the median." },
  { day: 52, title: "Summarise revenue by payment method", prompt: "Assume orders has payment_method. Return payment_method, order_count and total_revenue, sorted by revenue descending.", starter: "SELECT payment_method, ...\nFROM orders\n...;", answer: "SELECT payment_method, COUNT(*) AS order_count, SUM(total_amount) AS total_revenue FROM orders GROUP BY payment_method ORDER BY total_revenue DESC;", explanation: "Grouping by payment method gives a separate summary for each method." },
  { day: 53, title: "Calculate the percentage of orders by status", prompt: "Return each status, its order count and its percentage of all orders, rounded to two decimals.", starter: "SELECT status, COUNT(*) AS order_count, ...\nFROM orders\nGROUP BY status;", answer: "SELECT status, COUNT(*) AS order_count, ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) AS order_percentage FROM orders GROUP BY status;", explanation: "The grouped count gives orders per status. The window sum of those counts supplies the overall order total." },
  { day: 54, title: "Find consecutive purchase gaps", prompt: "For each customer, return each order date and the previous order date using LAG, ordered by date.", starter: "SELECT customer_id, order_date, ...\nFROM orders\n...;", answer: "SELECT customer_id, order_date, LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date) AS previous_order_date FROM orders ORDER BY customer_id, order_date;", explanation: "LAG retrieves the prior order date within each customer history." },
  { day: 55, title: "Count customers by purchase frequency", prompt: "First count orders per customer, then return how many customers fall into each order_count group.", starter: "WITH customer_orders AS (...)\nSELECT order_count, ...\nFROM customer_orders\n...;", answer: "WITH customer_orders AS (SELECT customer_id, COUNT(*) AS order_count FROM orders GROUP BY customer_id) SELECT order_count, COUNT(*) AS customer_count FROM customer_orders GROUP BY order_count ORDER BY order_count;", explanation: "The first aggregation calculates each customer's frequency. The second aggregation counts customers at each frequency." },
  { day: 56, title: "Join survey responses to customer segments", prompt: "Assume survey_responses has customer_id and rating, and customers has segment. Return each segment and its average rating.", starter: "SELECT c.segment, ...\nFROM survey_responses s\nJOIN customers c ON ...\n...;", answer: "SELECT c.segment, ROUND(AVG(s.rating), 2) AS average_rating FROM survey_responses s JOIN customers c ON s.customer_id = c.customer_id GROUP BY c.segment;", explanation: "Join each response to the customer's segment, then average ratings within each segment." },
  { day: 57, title: "Compare survey response counts by segment", prompt: "Using survey_responses and customers, count responses for each customer segment. Keep segments with at least 20 responses.", starter: "SELECT c.segment, COUNT(*) AS response_count\nFROM survey_responses s\nJOIN customers c ON ...\nGROUP BY c.segment\n...;", answer: "SELECT c.segment, COUNT(*) AS response_count FROM survey_responses s JOIN customers c ON s.customer_id = c.customer_id GROUP BY c.segment HAVING COUNT(*) >= 20;", explanation: "The join attaches segment information to each response. HAVING filters segments by response volume." },
  { day: 58, title: "Find products with low stock", prompt: "Assume products has stock_quantity. Return product_id, product_name and stock_quantity for products with fewer than 10 units.", starter: "SELECT ...\nFROM products\nWHERE ...;", answer: "SELECT product_id, product_name, stock_quantity FROM products WHERE stock_quantity < 10 ORDER BY stock_quantity;", explanation: "WHERE selects products below the stock threshold, and ORDER BY places the lowest stock first." },
  { day: 59, title: "Calculate stock value by category", prompt: "Assume products has stock_quantity. Return category and total inventory value, calculated as stock_quantity multiplied by price.", starter: "SELECT category, ...\nFROM products\n...;", answer: "SELECT category, SUM(stock_quantity * price) AS inventory_value FROM products GROUP BY category ORDER BY inventory_value DESC;", explanation: "Multiplying stock by unit price gives each product's stock value. SUM adds values by category." },
  { day: 60, title: "Find customers active in the last 90 days", prompt: "Return distinct customer IDs with orders in the 90 days before the current date.", starter: "SELECT ...\nFROM orders\nWHERE ...;", answer: "SELECT DISTINCT customer_id FROM orders WHERE order_date >= CURRENT_DATE - INTERVAL '90 days' AND order_date < CURRENT_DATE + INTERVAL '1 day';", explanation: "The date interval defines the recent activity window. DISTINCT returns each active customer once." },
  { day: 61, title: "Create a reusable customer summary", prompt: "Create a CTE that returns each customer's order count and spend, then show only customers with at least five orders.", starter: "WITH customer_summary AS (...)\nSELECT * FROM customer_summary\n...;", answer: "WITH customer_summary AS (SELECT customer_id, COUNT(*) AS order_count, SUM(total_amount) AS total_spend FROM orders GROUP BY customer_id) SELECT * FROM customer_summary WHERE order_count >= 5;", explanation: "The CTE centralises customer-level metrics. The outer query filters the reusable summary." },
  { day: 62, title: "Find each city's highest revenue day", prompt: "Calculate daily revenue by city, then return the top-revenue date for each city.", starter: "WITH daily_city_sales AS (...), ranked AS (...)\nSELECT ...;", answer: "WITH daily_city_sales AS (SELECT city, order_date, SUM(total_amount) AS daily_revenue FROM orders GROUP BY city, order_date), ranked AS (SELECT city, order_date, daily_revenue, ROW_NUMBER() OVER (PARTITION BY city ORDER BY daily_revenue DESC, order_date) AS rn FROM daily_city_sales) SELECT city, order_date, daily_revenue FROM ranked WHERE rn = 1;", explanation: "Aggregate revenue by city and date, then rank dates within each city to select its highest-revenue day." },
  { day: 63, title: "Detect duplicate order IDs", prompt: "Return order_id values that occur more than once and show the number of occurrences.", starter: "SELECT order_id, COUNT(*) AS occurrences\nFROM orders\n...;", answer: "SELECT order_id, COUNT(*) AS occurrences FROM orders GROUP BY order_id HAVING COUNT(*) > 1;", explanation: "Grouping by order_id exposes repeated keys. HAVING keeps IDs with multiple records." },
  { day: 64, title: "Build a dashboard KPI summary", prompt: "Return total orders, total revenue and average order value in one row.", starter: "SELECT ...\nFROM orders;", answer: "SELECT COUNT(*) AS total_orders, SUM(total_amount) AS total_revenue, AVG(total_amount) AS average_order_value FROM orders;", explanation: "Aggregate functions produce the three headline KPIs in one summary row." },
  { day: 65, title: "Prepare monthly KPI data", prompt: "Return month, order count, revenue and average order value for each month.", starter: "SELECT DATE_TRUNC('month', order_date) AS month, ...\nFROM orders\n...;", answer: "SELECT DATE_TRUNC('month', order_date) AS month, COUNT(*) AS order_count, SUM(total_amount) AS revenue, AVG(total_amount) AS average_order_value FROM orders GROUP BY DATE_TRUNC('month', order_date) ORDER BY month;", explanation: "Monthly grouping creates a dashboard-ready time series with volume, revenue and average value." },
  { day: 66, title: "Compare city performance", prompt: "Return city, order count, revenue and average order amount, sorted by total revenue from highest to lowest.", starter: "SELECT city, ...\nFROM orders\n...;", answer: "SELECT city, COUNT(*) AS order_count, SUM(total_amount) AS revenue, AVG(total_amount) AS average_order_amount FROM orders GROUP BY city ORDER BY revenue DESC;", explanation: "The grouped metrics allow cities to be compared on volume, revenue and average order size." },
  { day: 67, title: "Create a date spine for sales reporting", prompt: "Assume a calendar table with calendar_date. Return every calendar date and its order count, including dates with zero orders.", starter: "SELECT c.calendar_date, ...\nFROM calendar c\nLEFT JOIN orders o ON ...\nGROUP BY ...;", answer: "SELECT c.calendar_date, COUNT(o.order_id) AS order_count FROM calendar c LEFT JOIN orders o ON o.order_date = c.calendar_date GROUP BY c.calendar_date ORDER BY c.calendar_date;", explanation: "Starting from the calendar and LEFT JOINing orders preserves dates with no matching orders. COUNT(order_id) returns zero for those dates." },
  { day: 68, title: "Calculate a seven-day rolling revenue", prompt: "Return each order date, daily revenue and a seven-row rolling revenue total from daily totals.", starter: "WITH daily AS (...)\nSELECT order_date, daily_revenue, SUM(...) OVER (...)\nFROM daily;", answer: "WITH daily AS (SELECT order_date, SUM(total_amount) AS daily_revenue FROM orders GROUP BY order_date) SELECT order_date, daily_revenue, SUM(daily_revenue) OVER (ORDER BY order_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7_day_revenue FROM daily ORDER BY order_date;", explanation: "The window frame includes the current date and six preceding daily rows to calculate the rolling total." },
  { day: 69, title: "Find the share of revenue from top customers", prompt: "Calculate each customer's spend and their percentage of total revenue, rounded to two decimals.", starter: "WITH spend AS (...)\nSELECT customer_id, total_spend, ...\nFROM spend;", answer: "WITH spend AS (SELECT customer_id, SUM(total_amount) AS total_spend FROM orders GROUP BY customer_id) SELECT customer_id, total_spend, ROUND(100.0 * total_spend / NULLIF(SUM(total_spend) OVER (), 0), 2) AS revenue_share_percentage FROM spend ORDER BY total_spend DESC;", explanation: "The CTE calculates customer spend. The window total provides the denominator for each customer's revenue share." },
  { day: 70, title: "Create an executive sales snapshot", prompt: "Return total revenue, distinct customers, total orders and the number of completed orders in one row.", starter: "SELECT ...\nFROM orders;", answer: "SELECT SUM(total_amount) AS total_revenue, COUNT(DISTINCT customer_id) AS distinct_customers, COUNT(*) AS total_orders, COUNT(*) FILTER (WHERE status = 'Completed') AS completed_orders FROM orders;", explanation: "This single-row query combines revenue, customer reach and order-status KPIs for an executive snapshot." },
  { day: 71, title: "Compare current and previous quarter revenue", prompt: "Return quarterly revenue and the previous quarter's revenue using LAG.", starter: "WITH quarterly AS (...)\nSELECT ..., LAG(...) OVER (...)\nFROM quarterly;", answer: "WITH quarterly AS (SELECT DATE_TRUNC('quarter', order_date) AS sales_quarter, SUM(total_amount) AS revenue FROM orders GROUP BY DATE_TRUNC('quarter', order_date)) SELECT sales_quarter, revenue, LAG(revenue) OVER (ORDER BY sales_quarter) AS previous_quarter_revenue FROM quarterly ORDER BY sales_quarter;", explanation: "DATE_TRUNC creates quarter-level totals and LAG adds the prior quarter's revenue for comparison." },
  { day: 72, title: "Identify customers at risk of inactivity", prompt: "Return customers whose most recent order was more than 60 days ago. Show their latest order date.", starter: "SELECT customer_id, MAX(order_date) AS latest_order_date\nFROM orders\nGROUP BY customer_id\nHAVING ...;", answer: "SELECT customer_id, MAX(order_date) AS latest_order_date FROM orders GROUP BY customer_id HAVING MAX(order_date) < CURRENT_DATE - INTERVAL '60 days';", explanation: "MAX finds each customer's latest order. HAVING keeps customers whose last purchase is older than 60 days." },
  { day: 73, title: "Compare new and returning customers", prompt: "Use each customer's first order date to count first-time customers by month.", starter: "WITH first_orders AS (...)\nSELECT DATE_TRUNC('month', first_order_date), ...\nFROM first_orders\n...;", answer: "WITH first_orders AS (SELECT customer_id, MIN(order_date) AS first_order_date FROM orders GROUP BY customer_id) SELECT DATE_TRUNC('month', first_order_date) AS acquisition_month, COUNT(*) AS new_customers FROM first_orders GROUP BY DATE_TRUNC('month', first_order_date) ORDER BY acquisition_month;", explanation: "The first CTE identifies each customer's first purchase. Grouping those dates by month counts acquired customers." },
  { day: 74, title: "Build a customer cohort revenue table", prompt: "Return each customer's first-order month and their total spend, grouped by cohort month.", starter: "WITH customer_cohorts AS (...), customer_spend AS (...)\nSELECT ...;", answer: "WITH customer_cohorts AS (SELECT customer_id, DATE_TRUNC('month', MIN(order_date)) AS cohort_month FROM orders GROUP BY customer_id), customer_spend AS (SELECT customer_id, SUM(total_amount) AS total_spend FROM orders GROUP BY customer_id) SELECT c.cohort_month, SUM(s.total_spend) AS cohort_revenue FROM customer_cohorts c JOIN customer_spend s ON c.customer_id = s.customer_id GROUP BY c.cohort_month ORDER BY c.cohort_month;", explanation: "Assign each customer to their first-order month, calculate their spend, then aggregate spend by cohort." },
  { day: 75, title: "Find the median rating by customer segment", prompt: "Assume survey_responses has customer_id and rating. Join customers and return the median rating for each segment.", starter: "SELECT c.segment, PERCENTILE_CONT(...) ...\nFROM survey_responses s\nJOIN customers c ON ...\nGROUP BY ...;", answer: "SELECT c.segment, PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY s.rating) AS median_rating FROM survey_responses s JOIN customers c ON s.customer_id = c.customer_id GROUP BY c.segment;", explanation: "The join adds segment information, and PERCENTILE_CONT calculates the median rating within each segment." },
  { day: 76, title: "Check survey response completeness", prompt: "Return total responses, responses with a non-NULL rating and the percentage with a rating.", starter: "SELECT COUNT(*) AS total_responses, ...\nFROM survey_responses;", answer: "SELECT COUNT(*) AS total_responses, COUNT(rating) AS rated_responses, ROUND(100.0 * COUNT(rating) / NULLIF(COUNT(*), 0), 2) AS rating_completion_percentage FROM survey_responses;", explanation: "COUNT(rating) excludes NULL ratings while COUNT(*) includes every response row." },
  { day: 77, title: "Summarise survey ratings by question", prompt: "Assume survey_responses has question_id and rating. Return question_id, response count and average rating.", starter: "SELECT question_id, ...\nFROM survey_responses\n...;", answer: "SELECT question_id, COUNT(rating) AS rated_response_count, ROUND(AVG(rating), 2) AS average_rating FROM survey_responses GROUP BY question_id ORDER BY question_id;", explanation: "Grouping by question produces a comparable response count and mean rating for every survey question." },
  { day: 78, title: "Calculate a confidence interval input summary", prompt: "Assume survey_responses has rating. Return sample size, average rating and sample standard deviation for non-NULL ratings.", starter: "SELECT ...\nFROM survey_responses\nWHERE ...;", answer: "SELECT COUNT(rating) AS sample_size, AVG(rating) AS mean_rating, STDDEV_SAMP(rating) AS sample_standard_deviation FROM survey_responses WHERE rating IS NOT NULL;", explanation: "These summary statistics provide the sample size, mean and sample spread needed for later confidence-interval calculations." },
  { day: 79, title: "Compare two customer segments", prompt: "Assume survey_responses has customer_id and rating. Return each segment's sample size and average rating.", starter: "SELECT c.segment, ...\nFROM survey_responses s\nJOIN customers c ON ...\nGROUP BY ...;", answer: "SELECT c.segment, COUNT(s.rating) AS sample_size, AVG(s.rating) AS mean_rating FROM survey_responses s JOIN customers c ON s.customer_id = c.customer_id WHERE s.rating IS NOT NULL GROUP BY c.segment;", explanation: "The query removes missing ratings, then compares response count and mean rating between segments." },
  { day: 80, title: "Prepare a chi-square contingency table", prompt: "Assume survey_responses has segment and satisfaction_level. Count responses for each combination of segment and satisfaction level.", starter: "SELECT segment, satisfaction_level, ...\nFROM survey_responses\n...;", answer: "SELECT segment, satisfaction_level, COUNT(*) AS response_count FROM survey_responses GROUP BY segment, satisfaction_level ORDER BY segment, satisfaction_level;", explanation: "A two-way frequency table provides the observed counts used in a chi-square test of association." },
  { day: 81, title: "Audit nulls across key order fields", prompt: "Return counts of orders missing customer_id, order_date or total_amount in one row.", starter: "SELECT COUNT(*) FILTER (...) AS missing_customer_id, ...\nFROM orders;", answer: "SELECT COUNT(*) FILTER (WHERE customer_id IS NULL) AS missing_customer_id, COUNT(*) FILTER (WHERE order_date IS NULL) AS missing_order_date, COUNT(*) FILTER (WHERE total_amount IS NULL) AS missing_total_amount FROM orders;", explanation: "Conditional aggregate counts measure missing values in several important fields in one scan." },
  { day: 82, title: "Find invalid negative order amounts", prompt: "Return order_id and total_amount for orders where total_amount is negative.", starter: "SELECT order_id, total_amount\nFROM orders\nWHERE ...;", answer: "SELECT order_id, total_amount FROM orders WHERE total_amount < 0 ORDER BY total_amount;", explanation: "The condition isolates negative amounts so they can be reviewed as possible data-quality issues." },
  { day: 83, title: "Check order key uniqueness", prompt: "Return the total row count and the number of distinct order IDs to assess whether order_id is unique.", starter: "SELECT COUNT(*) AS row_count, ...\nFROM orders;", answer: "SELECT COUNT(*) AS row_count, COUNT(DISTINCT order_id) AS distinct_order_ids FROM orders;", explanation: "If row_count exceeds distinct_order_ids, at least one order ID appears on multiple rows." },
  { day: 84, title: "Create a cleaned order reporting view", prompt: "Write a view named clean_order_summary that includes order_id, customer_id, order_date and a non-negative total_amount only.", starter: "CREATE OR REPLACE VIEW clean_order_summary AS\nSELECT ...\nFROM orders\nWHERE ...;", answer: "CREATE OR REPLACE VIEW clean_order_summary AS SELECT order_id, customer_id, order_date, total_amount FROM orders WHERE total_amount >= 0 AND order_id IS NOT NULL;", explanation: "A view stores a reusable query definition that excludes negative amounts and missing order IDs." },
  { day: 85, title: "Combine online and store sales", prompt: "Assume online_orders and store_orders each contain order_id, order_date and total_amount. Combine all rows and label their source.", starter: "SELECT ..., 'Online' AS sales_channel FROM online_orders\nUNION ALL\nSELECT ...;", answer: "SELECT order_id, order_date, total_amount, 'Online' AS sales_channel FROM online_orders UNION ALL SELECT order_id, order_date, total_amount, 'Store' AS sales_channel FROM store_orders;", explanation: "UNION ALL stacks the two sources and retains every row. The added label identifies the sales channel." },
  { day: 86, title: "Reconcile combined sales totals", prompt: "Using online_orders and store_orders, return the combined revenue across both sources.", starter: "SELECT SUM(total_amount) AS combined_revenue\nFROM ( ... UNION ALL ... ) sales;", answer: "SELECT SUM(total_amount) AS combined_revenue FROM (SELECT total_amount FROM online_orders UNION ALL SELECT total_amount FROM store_orders) sales;", explanation: "UNION ALL combines both channels, and the outer SUM calculates their combined revenue." },
  { day: 87, title: "Find customers whose spend increased", prompt: "Assume customer_monthly_sales has customer_id, sales_month and revenue. Return customers whose latest month revenue exceeds the previous month.", starter: "WITH comparisons AS (...)\nSELECT ...\nFROM comparisons\nWHERE ...;", answer: "WITH comparisons AS (SELECT customer_id, sales_month, revenue, LAG(revenue) OVER (PARTITION BY customer_id ORDER BY sales_month) AS previous_revenue FROM customer_monthly_sales) SELECT customer_id, sales_month, revenue, previous_revenue FROM comparisons WHERE revenue > previous_revenue;", explanation: "LAG compares each customer's monthly revenue with their previous month. The filter keeps increases." },
  { day: 88, title: "Rank cities by revenue contribution", prompt: "Return each city, its revenue and its rank from highest to lowest revenue.", starter: "WITH city_revenue AS (...)\nSELECT city, revenue, ...\nFROM city_revenue;", answer: "WITH city_revenue AS (SELECT city, SUM(total_amount) AS revenue FROM orders GROUP BY city) SELECT city, revenue, DENSE_RANK() OVER (ORDER BY revenue DESC) AS revenue_rank FROM city_revenue ORDER BY revenue_rank;", explanation: "DENSE_RANK ranks cities by revenue and gives tied cities the same rank without gaps." },
  { day: 89, title: "Prepare final customer performance metrics", prompt: "Return each customer with order count, total spend, average order value and latest order date.", starter: "SELECT customer_id, ...\nFROM orders\nGROUP BY customer_id;", answer: "SELECT customer_id, COUNT(*) AS order_count, SUM(total_amount) AS total_spend, AVG(total_amount) AS average_order_value, MAX(order_date) AS latest_order_date FROM orders GROUP BY customer_id ORDER BY total_spend DESC;", explanation: "These grouped metrics provide a compact customer performance profile for the final analysis." },
  { day: 90, title: "Build the final executive customer and sales summary", prompt: "Return one row per city with distinct customers, order count, total revenue and average order value, sorted by revenue descending.", starter: "SELECT city, ...\nFROM orders\nGROUP BY city\n...;", answer: "SELECT city, COUNT(DISTINCT customer_id) AS distinct_customers, COUNT(*) AS order_count, SUM(total_amount) AS total_revenue, AVG(total_amount) AS average_order_value FROM orders GROUP BY city ORDER BY total_revenue DESC;", explanation: "This final grouped query combines customer reach, sales volume and value into a city-level executive summary." },
];

function SQLPractice({ dayNumber, onComplete }: { dayNumber: number; onComplete: (score: number, total: number) => void }) {
  const exercises = useMemo(() => {
    const base = sqlPracticeBank.find((exercise) => exercise.day === dayNumber);
    if (!base) return [];

    // Keep five SQL-writing tasks per day. The core task is followed by
    // four different query-composition tasks (CTE, row count, unique rows,
    // and ordered output). Each task has its own prompt and expected SQL.
    const rawCoreQuery = base.answer.trim().replace(/;\s*$/, "");
    // CREATE VIEW is a statement, not a SELECT, so use its SELECT body for
    // the four follow-up query-composition exercises on that day.
    const coreQuery = rawCoreQuery.startsWith("CREATE OR REPLACE VIEW")
      ? rawCoreQuery.replace(/^CREATE OR REPLACE VIEW\s+\w+\s+AS\s+/i, "")
      : rawCoreQuery;
    const cteQuery = `WITH day_result AS (\n  ${coreQuery}\n)\nSELECT *\nFROM day_result;`;
    const countQuery = `SELECT COUNT(*) AS result_count\nFROM (\n  ${coreQuery}\n) AS day_result;`;
    const distinctQuery = `SELECT DISTINCT *\nFROM (\n  ${coreQuery}\n) AS day_result;`;
    const orderedQuery = `SELECT *\nFROM (\n  ${coreQuery}\n) AS day_result\nORDER BY 1 ASC;`;

    const additional: SQLExercise[] = [
      {
        day: dayNumber,
        title: `Use a CTE with: ${base.title}`,
        prompt: `Rewrite today's ${base.title.toLowerCase()} query as a common table expression named day_result. Then select every column from day_result. Keep the original query logic unchanged.`,
        starter: `WITH day_result AS (\n  -- Place today's completed query here\n)\nSELECT *\nFROM day_result;`,
        answer: cteQuery,
        explanation: `A CTE named day_result stores the result of today's query temporarily. The final SELECT reads that result. This practises structuring a query without changing its original logic.`,
      },
      {
        day: dayNumber,
        title: `Count rows from: ${base.title}`,
        prompt: `Use today's completed query as a subquery named day_result. Return one value called result_count showing how many rows the original query produces.`,
        starter: `SELECT COUNT(*) AS result_count\nFROM (\n  -- Place today's completed query here\n) AS day_result;`,
        answer: countQuery,
        explanation: `The inner query performs today's task. COUNT(*) in the outer query counts the rows returned by that query.`,
      },
      {
        day: dayNumber,
        title: `Return unique rows from: ${base.title}`,
        prompt: `Place today's completed query inside a subquery named day_result. Return only unique complete rows from its output using SELECT DISTINCT.`,
        starter: `SELECT DISTINCT *\nFROM (\n  -- Place today's completed query here\n) AS day_result;`,
        answer: distinctQuery,
        explanation: `The inner query performs today's task. DISTINCT removes duplicate complete rows from the final result.`,
      },
      {
        day: dayNumber,
        title: `Order the output from: ${base.title}`,
        prompt: `Place today's completed query inside a subquery named day_result. Sort the final output by its first selected column in ascending order.`,
        starter: `SELECT *\nFROM (\n  -- Place today's completed query here\n) AS day_result\nORDER BY 1 ASC;`,
        answer: orderedQuery,
        explanation: `The inner query performs today's task. ORDER BY 1 ASC sorts the final output using its first selected column, from lowest to highest or alphabetically.`,
      },
    ];

    return [base, ...additional];
  }, [dayNumber]);
  const [index, setIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const current = exercises[index];
  const normalize = (value: string) => value.trim().replace(/;\s*$/, "").replace(/\s+/g, " ").toLowerCase();

  function checkAnswer() {
    if (!current || checked || !query.trim()) return;
    const isCorrect = normalize(query) === normalize(current.answer);
    setCorrect(isCorrect);
    setChecked(true);
    if (isCorrect) setScore((value) => value + 1);
  }
  function nextExercise() {
    if (!checked) return;
    if (index < exercises.length - 1) {
      setIndex((value) => value + 1);
      setQuery(""); setChecked(false); setCorrect(false);
    } else {
      setFinished(true);
      onComplete(score, exercises.length);
    }
  }
  function restart() {
    setIndex(0); setQuery(""); setChecked(false); setCorrect(false); setScore(0); setFinished(false);
  }

  if (!current) return <section className="sql-practice"><h2>SQL Practice</h2><p>No SQL practice exercises are available for this day yet.</p></section>;
  return <section className="sql-practice">
    <div className="sql-practice-heading"><div><span className="sql-eyebrow">HANDS-ON SQL WORKBOOK · DAY {dayNumber}</span><h2>Write the SQL query</h2><p>Today has a new SQL challenge. It uses previously learned SQL skills without repeating earlier exercises.</p></div><span className="sql-counter">{finished ? exercises.length : index + 1} / {exercises.length}</span></div>
    {finished ? <div className="sql-result"><strong>{score} / {exercises.length}</strong><span>queries matched the expected answers</span><p>Your SQL practice has been submitted. Review any incorrect answers and keep practising.</p><button type="button" className="day-secondary-btn" onClick={restart}>Review practice again</button></div> : <>
      <div className="sql-progress"><div style={{ width: `${((index + (checked ? 1 : 0)) / exercises.length) * 100}%` }} /></div>
      <div className="sql-task-card"><span className="sql-task-day">NEW CHALLENGE · DAY {current.day}</span><h3>{current.title}</h3><p>{current.prompt}</p></div>
      <div className="sql-editor-card"><div className="sql-editor-top"><span>SQL EDITOR</span><span>PostgreSQL · Zenvo Mart sample database</span></div><textarea spellCheck={false} aria-label="Write your SQL query" value={query} onChange={(event) => { setQuery(event.target.value); setChecked(false); setCorrect(false); }} placeholder={current.starter} disabled={checked} /><div className="sql-editor-actions"><button type="button" className="day-secondary-btn" onClick={() => setQuery(current.starter)} disabled={checked}>Use starter query</button><button type="button" className="day-primary-btn" onClick={checkAnswer} disabled={!query.trim() || checked}>Check Answer <Check size={16}/></button></div></div>
      {checked && <div className={`sql-feedback ${correct ? "sql-correct" : "sql-incorrect"}`}><b>{correct ? "Correct query!" : "Not quite — compare with the correct query."}</b><p>{current.explanation}</p><span>Expected query</span><pre>{current.answer}</pre></div>}
      <div className="sql-footer"><span>Score: {score} / {index + (checked ? 1 : 0)} checked</span><button type="button" className="day-primary-btn" onClick={nextExercise} disabled={!checked}>{index === exercises.length - 1 ? "Finish Practice and Save" : "Next SQL Exercise"} <ArrowRight size={16}/></button></div>
    </>}
  </section>;
}

export default function DayPlayer() {
  const params = useParams<{ day: string }>();
  const n = Math.max(1, Math.min(90, Number(params.day) || 1));
  const d = days[n - 1];
  const lesson = (lessons as Record<number, Lesson>)[n];
  const isBoss = n === 6;
  const isProject = n === 7;
  // Keep the PDF lesson topics in their original order, but display exactly three topics per learning slide.
  const daySlides = useMemo<LessonSlide[]>(() => {
    const rawSlides = isProject ? projectSlides : n === 1 ? dayOneDetailedSlides : lesson?.slides ?? [];
    const sourceSlides: LessonSlide[] = (rawSlides as any[]).map((rawSlide, slideIndex) =>
      typeof rawSlide === "string"
        ? { title: `Day ${n} Topic ${slideIndex + 1}`, topics: [{ heading: rawSlide, explanation: lesson?.introduction || lesson?.title || "Review this course concept.", example: lesson?.task || rawSlide }] }
        : rawSlide
    ).filter((slide) => Array.isArray(slide?.topics));
    const orderedTopics = sourceSlides.flatMap((slide) =>
      slide.topics.map((topic) => ({ ...topic, sourceSlideTitle: slide.title }))
    );
    return Array.from({ length: Math.ceil(orderedTopics.length / 3) }, (_, index) => ({
      title: `Learning Slide ${index + 1}`,
      topics: orderedTopics.slice(index * 3, index * 3 + 3),
    }));
  }, [isProject, lesson, n]);
  const quizQuestions = useMemo<Question[]>(() => isBoss ? bossQuestions : isProject ? projectQuestions : lesson?.quiz ?? [], [isBoss, isProject, lesson]);
  const allTopics = useMemo(() => daySlides.flatMap((slide, slideNumber) =>
    slide.topics.map((topic, topicNumber) => ({
      ...topic, slideTitle: slide.title, slideNumber, topicNumber, sourceDay: n
    }))
  ), [daySlides, n]);
  // Reflect remains an MCQ section and is kept distinct from the day's MCQ Test.
  const reflectQuestions = useMemo(() => {
    const normalizeQuestion = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const usedQuestions = new Set(quizQuestions.map((question) => normalizeQuestion(question.question)));
    return buildTopicQuestions(allTopics, "reflect", n).filter((question) => {
      const key = normalizeQuestion(question.question);
      if (!key || usedQuestions.has(key)) return false;
      usedQuestions.add(key);
      return true;
    });
  }, [allTopics, n, quizQuestions]);

  const [section, setSection] = useState("Learn");
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number | null>(null);
  const selectedTopic = selectedTopicIndex === null ? null : allTopics[selectedTopicIndex] ?? null;
  const [task, setTask] = useState("");
  const [done, setDone] = useState(false);
  const [learnCompleted, setLearnCompleted] = useState(false);
  const [visitedLearnTopics, setVisitedLearnTopics] = useState<number[]>([]);
  const [topicSaving, setTopicSaving] = useState(false);
  const [practiceCompleted, setPracticeCompleted] = useState(false);
  const [reflectMcqsCompleted, setReflectMcqsCompleted] = useState(false);
  const [reflectCompleted, setReflectCompleted] = useState(false);
  const [reopenAt, setReopenAt] = useState<number | null>(null);
  const [remainingMs, setRemainingMs] = useState(0);
  const [isLocked, setIsLocked] = useState(n > 1);
  const [lockChecking, setLockChecking] = useState(n > 1);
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
  // Reset Learn section
  setSelectedTopicIndex(null);
  setSlideIndex(0);
  setSection("Learn");
  setLearnCompleted(false);
  setVisitedLearnTopics([]);
  setPracticeCompleted(false);
  setReflectMcqsCompleted(false);
  setReflectCompleted(false);
  setReopenAt(null);
  setRemainingMs(0);
  setDone(false);

  // Reset MCQ section
  setSelected(null);
  setSubmitted(false);
  setQuestionIndex(0);
  setScore(0);
  setAnswers([]);
  setAnswered(false);
}, [n]);

  useEffect(() => {
    let active = true;
    setIsLocked(n > 1);
    setLockChecking(n > 1);
    async function loadProgress() {
      try {
        const response = await fetch("/api/progress", { cache: "no-store" });
        if (!response.ok) throw new Error("Progress could not be checked.");
        const data = await response.json();
        const records = Array.isArray(data.progress) ? data.progress : [];
        const completedDays = new Set<number>(
          records
            .filter((item: { day?: number; status?: string }) => item.status === "completed")
            .map((item: { day?: number }) => Number(item.day))
        );
        const allEarlierDaysComplete = n === 1 || Array.from(
          { length: n - 1 }, (_, index) => index + 1
        ).every((day) => completedDays.has(day));
        const saved = records.find((item: { day: number }) => Number(item.day) === n);
        if (active) {
          const completedAt = saved?.completed_at ? new Date(saved.completed_at).getTime() : 0;
          const lockedUntil = saved?.status === "completed" && completedAt > 0 && completedAt + 60 * 60 * 1000 > Date.now()
            ? completedAt + 60 * 60 * 1000
            : null;
          setReopenAt(lockedUntil);
          setIsLocked(!allEarlierDaysComplete || Boolean(lockedUntil));
          if (saved) {
            setDone(Boolean(lockedUntil));
            setEarnedXp(Number(saved.xp_earned ?? 0));
            setPracticeXp(Number(saved.practice_xp_earned ?? 0));
            setQuizXp(Number(saved.quiz_xp_earned ?? 0));
            setPracticeAwarded(Number(saved.practice_xp_earned ?? 0) >= 50);
            setQuizAwarded(Boolean(saved.quiz_completed));
            const savedTopicVisits = Array.isArray(saved.learn_topics_visited)
              ? saved.learn_topics_visited.map((value: unknown) => Number(value)).filter((value: number) => Number.isInteger(value) && value >= 0)
              : [];
            setVisitedLearnTopics(savedTopicVisits);
            // Learn is complete only when the server has confirmed every topic for this day.
            setLearnCompleted(Boolean(saved.learn_completed) &&
              Number(saved.learn_topic_count ?? 0) === allTopics.length &&
              new Set(savedTopicVisits).size === allTopics.length);
            setPracticeCompleted(Boolean(saved.practice_completed));
            setReflectMcqsCompleted(Boolean(saved.reflect_mcqs_completed));
            setReflectCompleted(Boolean(saved.reflect_completed));
          }
        }
      } catch {
        // Fail closed: do not unlock later days when progress cannot be verified.
        if (active) setIsLocked(n > 1);
      } finally {
        if (active) setLockChecking(false);
      }
    }
    loadProgress();
    return () => { active = false; };
  }, [n]);

  // A completed day can be repeated after its one-hour cooldown.
  useEffect(() => {
    if (!reopenAt) return;
    const updateCountdown = () => {
      const remaining = Math.max(0, reopenAt - Date.now());
      setRemainingMs(remaining);
      if (remaining === 0) {
        setReopenAt(null);
        setIsLocked(false);
        setDone(false);
        setSaveMessage("This day is available again. You can repeat the lesson and practice.");
      }
    };
    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [reopenAt]);


  async function recordLearnTopic(topicIndex: number): Promise<boolean> {
    setTopicSaving(true);
    setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ day: n, action: "learn_topic", topicIndex, topicCount: allTopics.length })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Topic progress could not be saved.");
      }
      const savedTopics = Array.isArray(data.progress?.learn_topics_visited)
        ? data.progress.learn_topics_visited.map((value: unknown) => Number(value)).filter((value: number) => Number.isInteger(value))
        : [];
      setVisitedLearnTopics(savedTopics);
      return true;
    } catch (error) {
      setSaveMessage(error instanceof Error
        ? `Topic progress was not saved: ${error.message}`
        : "Your topic visit could not be saved. Please open the topic again.");
      return false;
    } finally {
      setTopicSaving(false);
    }
  }

  async function openLearnTopic(topicIndex: number) {
    if (topicSaving || saving || learnCompleted) return;
    setSelectedTopicIndex(topicIndex);
    await recordLearnTopic(topicIndex);
  }

  async function finishLearning() {
    if (topicSaving || saving || learnCompleted) return;
    const completeCount = new Set(visitedLearnTopics).size;
    if (completeCount !== allTopics.length) {
      setSaveMessage(allTopics.length === 0
        ? "Open the revision guide and then confirm to complete Learn."
        : `Complete all ${allTopics.length} learning topics before finishing Learn. You have opened ${completeCount} of ${allTopics.length}.`);
      return;
    }
    setSaving(true);
    setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ day: n, action: "learn_finish", topicCount: allTopics.length })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Learn completion could not be saved.");
      }
      setLearnCompleted(true);
      setSelectedTopicIndex(null);
      setSection("Practice");
      setSaveMessage("Learn completed and saved. Practice is now unlocked.");
    } catch (error) {
      setSaveMessage(error instanceof Error ? error.message : "Learn completion could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (!d) return <div className="day-shell"><main className="day-main"><h2>Lesson not found</h2><Link href="/">Return to Learning Space</Link></main></div>;

  if (lockChecking || isLocked) {
    return (
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px", background: "#f3f7fc", color: "#24364b", fontFamily: "Arial, sans-serif" }}>
        <section style={{ width: "100%", maxWidth: "520px", padding: "36px", border: "1px solid #d7e3ef", borderRadius: "22px", background: "#fff", textAlign: "center", boxShadow: "0 14px 40px rgba(45, 85, 125, .10)" }}>
          <div style={{ width: "64px", height: "64px", margin: "0 auto 18px", display: "grid", placeItems: "center", borderRadius: "20px", background: "#e7f1fb", color: "#3478b7" }}><ShieldCheck size={30} /></div>
          <p style={{ margin: "0 0 8px", color: "#3478b7", fontSize: "11px", fontWeight: 800, letterSpacing: "1.5px" }}>LEARNING PATH LOCK</p>
          <h1 style={{ margin: "0 0 12px", fontSize: "28px", color: "#24364b" }}>{lockChecking ? "Checking your progress..." : `Day ${n} is locked`}</h1>
          <p style={{ margin: "0 auto 24px", maxWidth: "390px", color: "#61778f", fontSize: "14px", lineHeight: 1.7 }}>
            {lockChecking
              ? "Please wait while we check your saved course progress."
              : reopenAt
                ? `You completed Day ${n}. This day is temporarily locked so you can repeat it after the one-hour review break.`
                : `Complete Day ${n - 1} first to unlock Day ${n}. Each day opens after the previous day is marked complete.`}
          </p>
          {reopenAt && <div style={{ margin: "0 auto 22px", color: "#28649e", fontSize: "24px", fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
            {String(Math.floor(remainingMs / 3600000)).padStart(2, "0")}:{String(Math.floor((remainingMs % 3600000) / 60000)).padStart(2, "0")}:{String(Math.floor((remainingMs % 60000) / 1000)).padStart(2, "0")}
            <div style={{ marginTop: "5px", color: "#71849a", fontSize: "10px", letterSpacing: "1px" }}>TIME UNTIL THIS DAY OPENS AGAIN</div>
            <p style={{ margin: "12px auto 0", maxWidth: "360px", color: "#61778f", fontSize: "13px", lineHeight: 1.6, letterSpacing: 0, fontWeight: 500 }}>You can learn and practise Day {n} again when this countdown reaches 00:00:00.</p>
          </div>}
          {!lockChecking && !reopenAt && n > 1 && <Link href={`/day/${n - 1}`} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "12px 18px", borderRadius: "11px", background: "#438fce", color: "#fff", textDecoration: "none", fontSize: "13px", fontWeight: 800 }}><ArrowLeft size={16} /> Go to Day {n - 1}</Link>}
          <div style={{ marginTop: "18px" }}><Link href="/" style={{ color: "#52799e", fontSize: "12px", textDecoration: "none" }}>Back to Learning Path</Link></div>
        </section>
      </main>
    );
  }

  const currentSlide = daySlides[slideIndex];
  const currentQuestion = quizQuestions[questionIndex];
  const title = isBoss ? "Boss Quiz + Week 1 Revision" : isProject ? "Personal Finance Tracker Dashboard" : lesson?.title ?? d.title;
  const introduction = isBoss
    ? "Test your Week 1 knowledge. You need at least 70% to pass this revision challenge."
    : isProject
      ? "Build a practical finance dashboard from three months of expense data."
      : lesson?.introduction ?? d.hook;
  const reflectionText = isBoss
    ? "Which Week 1 topic was most difficult? What will you revise before continuing?"
    : isProject
      ? "What is the strongest insight in your dashboard? What action would you take based on it?"
      : lesson?.reflection ?? "What concept did you learn today? Give one practical example.";

  async function savePracticeQueries(score: number, total: number) {
    if (saving) return;
    if (practiceAwarded) { setSection("MCQ Test"); return; }
    setSaving(true); setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          day: n,
          action: "practice",
          taskResponse: `Completed ${total} cumulative SQL query-writing exercises. Correct: ${score}/${total}.`
        })
      });
      if (!response.ok) throw new Error("SQL Practice progress could not be saved.");
      const data = await response.json();
      const value = Number(data.progress?.practice_xp_earned ?? 50);
      setPracticeXp(value);
      setEarnedXp(Number(data.progress?.xp_earned ?? value + quizXp));
      setPracticeAwarded(true);
      setPracticeCompleted(true);
      setSaveMessage(`SQL Practice saved. You earned ${value} XP.`);
      setSection("MCQ Test");
    } catch { setSaveMessage("SQL Practice could not be saved. Please try again."); }
    finally { setSaving(false); }
  }

  async function saveReflectMcqs() {
    if (reflectMcqsCompleted) return;
    setSaving(true);
    setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ day: n, action: "reflect_mcqs" })
      });
      if (!response.ok) throw new Error("Reflect MCQ completion could not be saved.");
      setReflectMcqsCompleted(true);
      setSaveMessage("Reflect MCQs completed and saved.");
    } catch {
      setSaveMessage("Reflect MCQs could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function complete() {
    if (saving || done || !learnCompleted || !practiceCompleted || !quizAwarded || !task.trim() || !reflectMcqsCompleted) return;
    setSaving(true); setSaveMessage("");
    try {
      const response = await fetch("/api/progress", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          day: n, action: "reflect",
          taskResponse: `PRACTICE MCQs: Completed\n\nREFLECTION ANSWERS:\n${task}`
        })
      });
      if (!response.ok) throw new Error("Progress could not be saved.");
      const data = await response.json();
      const total = Number(data.progress?.xp_earned ?? practiceXp + quizXp);
      setEarnedXp(total);
      setDone(true);
      setReflectCompleted(true);
      const until = Date.now() + 60 * 60 * 1000;
      setReopenAt(until);
      setRemainingMs(60 * 60 * 1000);
      setIsLocked(true);
      setSaveMessage(`Your progress has been saved! Total XP earned: ${total}. This day will be available again in one hour.`);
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
            <div className="journey-steps">{sectionNames.map((name, index) => {
               const completed = name === "Learn" ? learnCompleted
                 : name === "Practice" ? practiceCompleted
                 : name === "MCQ Test" ? quizAwarded
                 : reflectCompleted;
               return <button key={name} className={`journey-step ${section === name ? "selected" : ""} ${completed ? "completed" : ""}`} onClick={() => {
                 const allowed = index === 0 || (index === 1 && learnCompleted) || (index === 2 && learnCompleted && practiceCompleted) || (index === 3 && learnCompleted && practiceCompleted && quizAwarded);
                 if (allowed) setSection(name);
                 else setSaveMessage("Complete the previous section first to unlock this step.");
               }} type="button">
                 <span className="step-number">{completed ? <Check size={16}/> : `0${index + 1}`}</span>
                 <span className="step-copy"><b>{name}</b><small>{[`${daySlides.length || 6} learning slides`, "Guided activity and daily task", `${quizQuestions.length} questions`, "Short answers"][index]}</small></span>
                 <ArrowRight className="step-arrow" size={16}/>
               </button>;
             })}</div>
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
                  <button className="day-primary-btn" type="button" onClick={() => { void finishLearning(); }}>Open revision guide <ArrowRight size={16}/></button>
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
                    {getTopicLearningSections(selectedTopic).map((section) => (
                      <section className="topic-reading-section" key={section.title}>
                        <h2>{section.title}</h2>
                        <p>{section.body}</p>
                      </section>
                    ))}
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
                    <button className="day-secondary-btn" type="button" disabled={selectedTopicIndex === 0 || topicSaving || saving} onClick={() => { const next = Math.max(0, (selectedTopicIndex ?? 0) - 1); void openLearnTopic(next); setSlideIndex(Math.floor(next / 3)); }}><ArrowLeft size={16}/> Previous Topic</button>
                    {selectedTopicIndex !== null && selectedTopicIndex < allTopics.length - 1 ? <button className="day-primary-btn" type="button" disabled={topicSaving || saving} onClick={() => { const next = Math.min(allTopics.length - 1, (selectedTopicIndex ?? 0) + 1); void openLearnTopic(next); setSlideIndex(Math.floor(next / 3)); }}>{topicSaving ? "Saving topic..." : "Next Topic"} <ArrowRight size={16}/></button> : <button className="day-primary-btn" type="button" disabled={topicSaving || saving} onClick={finishLearning}>{saving ? "Saving Learn..." : "Finish Topics · Start Practice"} <ArrowRight size={16}/></button>}
                  </div>
                </article>
              ) : (
                <div className="topic-list-view">
                  <div className="topic-list-intro"><div><span className="topic-eyebrow">YOUR LEARNING LIBRARY</span><h2>Choose a topic to start learning</h2><p>Open a topic to read its complete explanation, followed by a relevant example image.</p></div><span className="topic-count">{allTopics.length} TOPICS</span></div>
                  <p style={{ margin: "0 0 14px", color: "#65778d", fontSize: "12px" }}>Topics opened: {new Set(visitedLearnTopics).size} / {allTopics.length}. Open every topic before completing Learn.</p>
                  {currentSlide && (
                    <section className="topic-group" key={`${currentSlide.title}-${slideIndex}`}>
                      <div className="topic-group-heading"><span>SLIDE {String(slideIndex + 1).padStart(2, "0")} / {String(daySlides.length).padStart(2, "0")}</span><h3>{currentSlide.title}</h3></div>
                      <div className="topic-list">
                        {currentSlide.topics.map((topic, topicNumber) => {
                          const globalIndex = slideIndex * 3 + topicNumber;
                          return <button className="topic-list-card" type="button" key={`${topic.heading}-${topicNumber}`} disabled={topicSaving || saving} onClick={() => { void openLearnTopic(globalIndex); }}>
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
                    {slideIndex < daySlides.length - 1 ? <button className="day-primary-btn" type="button" onClick={() => setSlideIndex((value) => Math.min(daySlides.length - 1, value + 1))}>Next Slide <ArrowRight size={16}/></button> : <button className="day-primary-btn" type="button" disabled={topicSaving || saving} onClick={finishLearning}>{saving ? "Saving Learn..." : "Continue to Practice"} <ArrowRight size={16}/></button>}
                  </div>
                  <div className="topic-list-footer"><span>Choose Explore for a full explanation and topic-specific diagram. Back returns to this same slide.</span><span className="topic-count">3 TOPICS PER SLIDE</span></div>
                </div>
              )}
            </div>}

            {section === "Practice" && <div className="sql-practice-wrap">
              <SQLPractice dayNumber={n} onComplete={(score, total) => { void savePracticeQueries(score, total); }} />
              {saving && <p className="save-status">Saving SQL Practice completion...</p>}
              {saveMessage && <p className="save-status">{saveMessage}</p>}
            </div>}

            {section === "MCQ Test" && <div className="quiz-card">{currentQuestion ? <><div className="quiz-top"><span>QUESTION {questionIndex + 1} OF {quizQuestions.length}</span><span className="quiz-score">Score: {score}/{quizQuestions.length} · 10 XP per correct answer</span></div><div className="quiz-progress"><div style={{width: `${((questionIndex + (submitted ? 1 : 0)) / quizQuestions.length) * 100}%`}}/></div><h2>{currentQuestion.question}</h2><div className="quiz-options">{currentQuestion.options.map((option, index) => <button key={option} type="button" disabled={submitted} onClick={() => setSelected(index)} className={`quiz-option ${selected === index ? "chosen" : ""} ${submitted && index === currentQuestion.answer ? "correct" : ""} ${submitted && selected === index && selected !== currentQuestion.answer ? "incorrect" : ""}`}><span>{String.fromCharCode(65 + index)}</span><strong className="quiz-option-label">{option}</strong>{submitted && index === currentQuestion.answer && <Check size={17}/>}</button>)}</div>{submitted && <div className={`answer-feedback ${selected === currentQuestion.answer ? "right" : "try-again"}`}><b>{selected === currentQuestion.answer ? "Correct answer!" : "Not quite. Learn from this:"}</b><p>{currentQuestion.explanation} {selected === currentQuestion.answer ? "This correct answer is worth 10 XP." : "Use this explanation to revise the concept."}</p></div>}<div className="quiz-controls">{!submitted ? <button className="day-primary-btn" type="button" disabled={selected === null} onClick={submitAnswer}>Submit Answer <Check size={16}/></button> : <button className="day-primary-btn" type="button" onClick={nextQuestion} disabled={saving}>{saving ? "Saving..." : questionIndex === quizQuestions.length - 1 ? "Finish Quiz and save XP" : "Next Question"} <ArrowRight size={16}/></button>}</div></> : <p>Quiz questions are not available for this day.</p>}</div>}

            {section === "Reflect" && <>
              <div className="reflect-layout">
                <div className="reflect-copy">
                  <span className="story-label"><Brain size={15}/> DAILY REFLECTION</span>
                  <h2>What did you learn today?</h2>
                  <p>Write short answers in your own words. Keep it simple and clear.</p>
                  <div className="reflection-prompts">
                    <div><b>01</b><span>{reflectionText}</span></div>
                    <div><b>02</b><span>Which example helped you understand the topic?</span></div>
                    <div><b>03</b><span>How could you use this skill in a real business situation?</span></div>
                  </div>
                </div>
                <div className="reflect-answer">
                  <label htmlFor="day-reflection">Your short answers</label>
                  <textarea id="day-reflection" rows={8} value={task} onChange={(event) => setTask(event.target.value)} placeholder={"1. Today I learned...\n2. One example is...\n3. I can use this skill to..."}/>
                  <div className="completion-reward"><span><Zap size={17}/> Day completion reward</span><b>{earnedXp > 0 ? `${earnedXp} XP earned` : `+${d.xp} XP available`}</b></div>
                  <p className="task-instruction">{reflectMcqsCompleted ? "Reflection MCQs completed. Save your written reflection to complete this day." : "Complete the Reflect MCQs below, then save your written reflection to finish the day."}</p>
                   <button className="day-primary-btn complete-day-btn" type="button" onClick={complete} disabled={saving || done || !task.trim() || !reflectMcqsCompleted}>{done ? <><Check size={17}/> Day completed</> : saving ? "Saving progress..." : <>Complete Day <ArrowRight size={16}/></>}</button>
                  {saveMessage && <p className="save-status">{saveMessage}</p>}
                </div>
              </div>
              <SectionKnowledgeCheck title="REFLECT MCQs" questions={reflectQuestions} onComplete={() => { void saveReflectMcqs(); }}/>
            </>}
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
        .practice-layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(230px,.65fr);gap:16px}.practice-story{padding:22px;border:1px solid #203b64;border-radius:18px;background:#0d2142}.story-label{display:inline-flex;align-items:center;gap:7px;color:#85dcff;font-size:9px;font-weight:900;letter-spacing:1.2px}.practice-story h2,.reflect-copy h2{font-size:24px;color:#fff;margin:13px 0 8px}.practice-story>p,.reflect-copy>p{font-size:12px;line-height:1.7;color:#b4c6e0;margin:0;max-width:680px}.practice-info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0}.practice-info-grid article{padding:14px;border:1px solid #29466f;border-radius:14px;background:#10284b}.practice-info-grid h3{font-size:12px;color:#f0f6ff;margin:10px 0 6px}.practice-info-grid p{font-size:10px;line-height:1.6;color:#a9bedc;margin:0}.practice-response{margin:18px 0;padding:16px;border:1px solid #29466f;border-radius:14px;background:#10284b}.practice-response h3{margin:0 0 7px;color:#f0f6ff;font-size:14px}.practice-response p,.task-instruction{margin:0 0 12px;color:#a9bedc;font-size:10px;line-height:1.7}.practice-response textarea,.reflect-answer textarea{width:100%;resize:vertical;min-height:150px;border:1px solid #345276;border-radius:12px;background:#081a34;color:#f2f7ff;padding:13px;font:inherit;font-size:11px;line-height:1.7;outline:none}.practice-response textarea:focus,.reflect-answer textarea:focus{border-color:#48a9ef;box-shadow:0 0 0 3px #38bdf822}.practice-response textarea::placeholder,.reflect-answer textarea::placeholder{color:#7088aa}.practice-image{min-height:300px;position:relative;overflow:hidden;border:1px solid #29466f;border-radius:18px;background:#122849}.practice-image>div{position:absolute;bottom:17px;left:17px;display:grid;gap:5px}.practice-image b{font-size:14px;color:white}.practice-image span{font-size:10px;color:#c2d8f5}        .sql-practice-wrap{max-width:1000px;margin:0 auto}.sql-practice{padding:24px;border:1px solid #d7e3ef;border-radius:20px;background:#fff;color:#18324b;box-shadow:0 12px 30px #8fa8c018}.sql-practice-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.sql-eyebrow,.sql-task-day{font-size:9px;letter-spacing:1.3px;font-weight:900;color:#1675b8}.sql-practice-heading h2{font-size:25px;color:#153451;margin:9px 0 6px}.sql-practice-heading p{font-size:12px;line-height:1.6;color:#58718b;margin:0;max-width:680px}.sql-counter{padding:8px 12px;border-radius:20px;background:#e8f3fd;color:#17679f;font-size:12px;font-weight:800;white-space:nowrap}.sql-progress{height:6px;border-radius:20px;background:#e5edf5;overflow:hidden;margin:20px 0}.sql-progress>div{height:100%;border-radius:20px;background:linear-gradient(90deg,#2494d0,#5968d8);transition:width .2s}.sql-task-card{padding:18px;border:1px solid #d9e7f3;border-radius:15px;background:#f4f9fe}.sql-task-card h3{font-size:17px;color:#183b5a;margin:8px 0}.sql-task-card p{font-size:13px;line-height:1.7;color:#405b75;margin:0}.sql-editor-card{margin-top:15px;padding:15px;border:1px solid #d6e2ed;border-radius:15px;background:#f9fbfd}.sql-editor-top{display:flex;justify-content:space-between;gap:12px;margin-bottom:10px;color:#54708b;font-size:9px;letter-spacing:1px;font-weight:900}.sql-editor-card textarea{display:block;width:100%;min-height:155px;resize:vertical;border:1px solid #284969;border-radius:11px;background:#0b1c31;color:#e5f2ff;padding:15px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;line-height:1.7;outline:none;tab-size:2}.sql-editor-card textarea:focus{border-color:#2798dc;box-shadow:0 0 0 3px #2798dc22}.sql-editor-card textarea:disabled{opacity:1}.sql-editor-actions,.sql-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:13px}.sql-editor-actions button,.sql-footer button{font-size:11px}.sql-feedback{margin-top:15px;padding:15px;border:1px solid;border-radius:13px}.sql-feedback b{font-size:13px}.sql-feedback p{font-size:11px;line-height:1.6;margin:7px 0 12px}.sql-feedback span{display:block;font-size:9px;letter-spacing:1px;font-weight:900;margin-bottom:6px}.sql-feedback pre{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;padding:12px;border-radius:9px;background:#0b1c31;color:#e5f2ff;font:12px/1.7 ui-monospace,SFMono-Regular,Menlo,monospace}.sql-correct{background:#effbf6;border-color:#a8dfc5;color:#145b43}.sql-incorrect{background:#fff6f3;border-color:#f0c2b8;color:#813c31}.sql-footer{padding-top:14px;border-top:1px solid #e3ebf2;color:#58718b;font-size:11px}.sql-result{display:grid;justify-items:center;text-align:center;gap:8px;padding:35px 10px}.sql-result strong{font-size:36px;color:#176ca6}.sql-result span{font-size:12px;color:#56718b}.sql-result p{font-size:12px;color:#56718b;line-height:1.6}.sql-result button{margin-top:8px}@media(max-width:640px){.sql-practice{padding:16px}.sql-practice-heading h2{font-size:21px}.sql-editor-top{flex-direction:column;gap:5px}.sql-editor-actions,.sql-footer{align-items:stretch;flex-direction:column}.sql-editor-actions button,.sql-footer button{width:100%}}
        .quiz-card{max-width:820px;margin:0 auto;padding:23px}.quiz-top{display:flex;justify-content:space-between;color:#82d9ff;font-size:9px;font-weight:900;letter-spacing:1.2px}.quiz-score{color:#b4c7e4;letter-spacing:0}.quiz-card h2{font-size:21px;line-height:1.4;color:white;margin:22px 0}.quiz-options{display:grid;gap:9px}.quiz-option{width:100%;display:flex;align-items:center;gap:11px;padding:13px;text-align:left;border:1px solid #2a476e;border-radius:12px;background:#102747;color:#d9e6f8;font-size:11px;cursor:pointer}.quiz-option>span{width:25px;height:25px;display:grid;place-items:center;flex:none;border-radius:8px;background:#1b3b64;color:#8edcff;font-size:10px;font-weight:900}.quiz-option.chosen{border-color:#4da8f5;background:#14365e}.quiz-option.correct{border-color:#26b889;background:#103d3b}.quiz-option.incorrect{border-color:#df777d;background:#422632}.quiz-option svg{margin-left:auto;color:#79f0c6}.answer-feedback{margin-top:15px;padding:13px;border-radius:11px;font-size:11px}.answer-feedback p{margin:5px 0 0;line-height:1.6}.answer-feedback.right{background:#103c37;color:#a8f5dc}.answer-feedback.try-again{background:#3c2c36;color:#ffd2cf}.quiz-controls{justify-content:flex-end}
        .section-knowledge-check{max-width:980px;margin:22px auto 0;padding:22px;border:1px solid #d7e3ef;border-radius:18px;background:#fff;box-shadow:0 10px 26px #8fa8c018}
        /* High-contrast answer states for the light Practice and Reflect MCQ panels. */
        .section-knowledge-check .quiz-option{background:#f7faff;border:1.5px solid #cbd8e8;color:#1d334b;font-size:14px;font-weight:600;line-height:1.55;min-height:54px}
        .quiz-option-label{display:block;flex:1;min-width:0;text-align:left;color:inherit!important;-webkit-text-fill-color:currentColor!important;font-size:inherit;font-weight:inherit;line-height:1.55;white-space:normal;overflow-wrap:anywhere;opacity:1!important}
        .section-knowledge-check .quiz-option-label{color:#1d334b!important;-webkit-text-fill-color:#1d334b!important}
        .section-knowledge-check .quiz-option.chosen .quiz-option-label{color:#123d66!important;-webkit-text-fill-color:#123d66!important}
        .section-knowledge-check .quiz-option.correct .quiz-option-label{color:#07552f!important;-webkit-text-fill-color:#07552f!important}
        .section-knowledge-check .quiz-option.incorrect .quiz-option-label{color:#8e1722!important;-webkit-text-fill-color:#8e1722!important}
        .quiz-card .quiz-option-label{color:#f2f7ff!important;-webkit-text-fill-color:#f2f7ff!important}
        .quiz-card .quiz-option.chosen .quiz-option-label,.quiz-card .quiz-option.correct .quiz-option-label,.quiz-card .quiz-option.incorrect .quiz-option-label{color:#fff!important;-webkit-text-fill-color:#fff!important}
        .section-knowledge-check .quiz-option>span{background:#e3edf8;color:#244f7a;border:1px solid #c6d8eb}
        .section-knowledge-check .quiz-option.chosen{background:#e3f1ff;border:2px solid #176fc1;color:#123d66}
        .section-knowledge-check .quiz-option.chosen>span{background:#176fc1;color:#fff;border-color:#176fc1}
        .section-knowledge-check .quiz-option.correct{background:#d9f7e7;border:2px solid #13834d;color:#07552f;font-weight:750}
        .section-knowledge-check .quiz-option.correct>span{background:#13834d;color:#fff;border-color:#13834d}
        .section-knowledge-check .quiz-option.incorrect{background:#ffe4e5;border:2px solid #c73540;color:#8e1722;font-weight:750}
        .section-knowledge-check .quiz-option.incorrect>span{background:#c73540;color:#fff;border-color:#c73540}
        .section-knowledge-check .quiz-option.correct svg{color:#08733f;flex:none}
        .section-knowledge-check .quiz-option:disabled{opacity:1;cursor:default}
        .section-knowledge-check .answer-feedback.right{background:#d9f7e7;border:1px solid #8ddbb0;color:#07552f}
        .section-knowledge-check .answer-feedback.try-again{background:#ffe4e5;border:1px solid #f0a5aa;color:#8e1722}
        .section-knowledge-check .answer-feedback p{color:inherit;font-size:13px;line-height:1.65}
        /* Keep the dark MCQ Test panel readable after an answer is selected. */
        .quiz-card .quiz-option{color:#f2f7ff}
        .quiz-card .quiz-option.chosen{background:#164b7d;border-color:#65b8ff;color:#fff}
        .quiz-card .quiz-option.correct{background:#126044;border-color:#36c98a;color:#fff}
        .quiz-card .quiz-option.incorrect{background:#762f3b;border-color:#ff8791;color:#fff}
        .quiz-card .quiz-option.correct>span,.quiz-card .quiz-option.incorrect>span{background:#fff;color:#17324c;border-color:#fff}
        .section-quiz-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
        .section-quiz-heading h2{margin:9px 0 5px;color:#24364b;font-size:20px}
        .section-quiz-heading p,.section-quiz-empty{margin:0;color:#61778f;font-size:12px;line-height:1.65}
        .section-quiz-count{padding:8px 11px;border-radius:20px;background:#e7f1fb;border:1px solid #d2e2f1;color:#3478b7;font-size:9px;font-weight:900;white-space:nowrap}
        .section-quiz-progress{height:5px;margin:17px 0;border-radius:20px;background:#e3ebf4;overflow:hidden}
        .section-quiz-progress>div{height:100%;border-radius:20px;background:linear-gradient(90deg,#438fce,#527bd0);transition:width .2s}
        .section-quiz-question{margin:18px 0;color:#24364b;font-size:17px;line-height:1.5}
        .section-quiz-controls{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;color:#61778f;font-size:11px;font-weight:800}
        .section-quiz-result{display:grid;justify-items:start;gap:8px;padding:20px;margin-top:15px;border-radius:14px;background:#f1f7fd;color:#40566e}
        .section-quiz-result strong{font-size:30px;color:#28649e}
        .section-quiz-result span{font-size:11px;font-weight:800}
        .section-quiz-result p{margin:4px 0 8px;font-size:12px;line-height:1.6}
        .section-quiz-empty{padding:15px;margin-top:12px;border-radius:12px;background:#f5f8fc}
        .reflect-layout{display:grid;grid-template-columns:1fr 1fr;gap:16px}.reflect-copy{padding:22px;border:1px solid #203b64;border-radius:18px;background:linear-gradient(145deg,#102a50,#0c1e3b)}.reflection-prompts{display:grid;gap:10px;margin-top:22px}.reflection-prompts>div{display:flex;gap:12px;align-items:center;padding:12px;border-radius:12px;background:#16345b;color:#d8e6f8;font-size:11px}.reflection-prompts b{color:#71d5ff;font-size:10px}.reflect-answer{padding:20px}.reflect-answer label{display:block;margin-bottom:9px;font-size:11px;font-weight:800;color:#dce9fb}.completion-reward{display:flex;justify-content:space-between;align-items:center;margin:15px 0;padding:12px;border-radius:11px;background:#142f54;color:#bcd2ee;font-size:10px}.completion-reward span{display:flex;align-items:center;gap:7px}.completion-reward b{color:#8ee0ff;font-size:12px}.complete-day-btn{width:100%}.save-status{font-size:10px;color:#8ee0c4}.day-footer{display:flex;justify-content:space-between;gap:12px;margin-top:20px}.day-shell .day-footer a{color:white}
        @media(max-width:1050px){.journey-steps{grid-template-columns:repeat(2,1fr)}.slide-layout{grid-template-columns:1fr}.slide-visual-card{display:grid;grid-template-columns:1fr 1fr}.visual-image-wrap{height:100%;min-height:220px}.slide-dots{grid-column:1/-1}}
        @media(max-width:760px){.section-quiz-heading{flex-direction:column}.section-quiz-controls{align-items:stretch;flex-direction:column}.section-quiz-controls .day-primary-btn{width:100%}.section-knowledge-check{padding:15px}}
        @media(max-width:760px){.day-shell{display:block}.day-shell .sidebar{position:fixed;z-index:40;top:auto;bottom:0;left:0;right:0;height:66px;padding:6px 8px;background:#061126;display:block}.day-shell .brand,.day-shell .side-label,.day-shell .profile-mini{display:none}.day-shell .nav-list{height:100%;display:flex;align-items:center;justify-content:space-around;gap:1px}.day-shell .nav-link{flex-direction:column;gap:3px;padding:5px 9px;font-size:9px}.topbar{height:60px;padding:0 15px}.day-content{padding:20px 13px 90px}.day-hero{padding:24px 20px;min-height:230px}.day-hero-art{width:125px;height:145px;transform:scale(.75);margin-right:-18px}.day-hero h1{font-size:30px}.day-hero p{font-size:11px}.hero-meta{gap:10px;font-size:9px}.journey-steps{grid-template-columns:1fr 1fr;gap:8px}.journey-step{padding:11px 9px;gap:8px}.step-copy b{font-size:10px}.step-copy small{font-size:8px}.day-section-heading{align-items:flex-start}.lesson-workspace{padding:13px;margin-top:23px}.workspace-heading h2{font-size:18px}.slide-main-card{padding:14px}.slide-main-card>h2{font-size:21px}.topic-grid{grid-template-columns:1fr}.topic-card>p{min-height:0}.slide-visual-card{display:flex}.visual-image-wrap{height:190px;min-height:0}.practice-layout,.reflect-layout{grid-template-columns:1fr}.practice-info-grid{grid-template-columns:1fr}.practice-image{min-height:210px}.quiz-card{padding:15px}.quiz-card h2{font-size:18px}.day-footer{margin-bottom:8px}}
        @media(prefers-reduced-motion:reduce){.day-shell *{scroll-behavior:auto!important;transition:none!important}}

        /* Full explanation is a continuous reading paragraph; the diagram is specific to the selected topic. */
        .full-topic-heading{padding:34px 0 16px;border-bottom:0}.full-topic-reading{max-width:1040px;padding:8px 0 24px;display:grid;gap:20px}.topic-reading-section{padding:0 0 17px;border-bottom:1px solid #294363}.topic-reading-section h2{margin:0 0 8px;color:#8fd7bd;font-size:17px;font-weight:750;letter-spacing:.2px}.full-topic-reading p{margin:0;color:#e0e9f4;font-size:15px;line-height:1.95;letter-spacing:.05px}.topic-specific-diagram{margin:10px 0 8px;padding:22px;border:1px solid #31547e;border-radius:18px;background:linear-gradient(145deg,#10284b,#0b1d39)}.topic-diagram-flow{display:flex;align-items:stretch;justify-content:center;gap:9px;flex-wrap:wrap}.topic-diagram-step{flex:1 1 135px;min-width:110px;min-height:105px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:14px 10px;border:1px solid #38618d;border-radius:13px;background:#17365d;color:#f2f7ff}.topic-diagram-step>span{font-size:9px;font-weight:900;letter-spacing:1px;color:#80dcff;margin-bottom:8px}.topic-diagram-step b{font-size:13px;line-height:1.45;white-space:pre-line}.topic-diagram-step small{font-size:10px;color:#a9c7e8;line-height:1.45;margin-top:5px}.topic-diagram-arrow{display:grid;place-items:center;color:#73d5ff;align-self:center}.topic-specific-diagram>p{margin:15px 0 0;text-align:center;color:#9fb9da;font-size:11px;line-height:1.6}


        .topic-example-visual{width:min(100%,980px);margin:18px auto 16px;padding:9px;border:1px solid #d6e2e8;border-radius:14px;background:#fbfcfd}
        .topic-example-visual img{display:block;width:100%;height:auto;max-height:none;object-fit:contain;object-position:center;border-radius:9px;background:#fbfcfd;image-rendering:auto}
        .topic-example-visual figcaption{margin:7px 0 2px;text-align:center;color:#607789;font-size:12px;line-height:1.5}
        @media(max-width:640px){.topic-example-visual{padding:5px}.full-topic-reading p{font-size:14px;line-height:1.85}.topic-reading-section h2{font-size:16px}}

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

        /* Light blue theme refresh: preserves the existing layout and learning content. */
        .day-shell{--day-text:#24364b;--day-muted:#61758b;background:#f3f7fc;color:#24364b}
        .day-shell .sidebar{background:#e8f0fa;border-right-color:#d5e1ef;color:#24364b}
        .brand{color:#24364b}.brand-sub{color:#627b98}.side-label{color:#7188a4}
        .nav-link{color:#526b87}.nav-link:hover,.nav-link.active{background:#d5e6f8;color:#1f4f83}.profile-mini{background:#fff;border-color:#d6e2ef}.profile-copy span{color:#647b95}
        .day-main{background:#f3f7fc}.topbar{background:rgba(255,255,255,.94);border-bottom-color:#dce6f0}.crumb{color:#627b95}.crumb b{color:#24364b}
        .xp-pill,.journey-xp,.mode-pill{background:#e4effb;border-color:#cbdff3;color:#28649e}
        .day-hero{border-color:#c8ddf1;background:linear-gradient(115deg,#dcecff 0%,#c9e1fa 55%,#e4e9ff 100%);box-shadow:0 18px 45px #9fb8d033}.day-hero h1{color:#203a59}.day-hero p,.hero-meta{color:#496783}.day-eyebrow,.day-kicker{color:#28649e}.day-xp{background:#ffffffa8;border-color:#ffffff;color:#315d89}
        .day-section-heading h2,.workspace-heading h2{color:#24364b}.day-section-heading p{color:#687e96}
        .journey-step{border-color:#d6e2ef;background:#fff;color:#30465f}.journey-step:hover,.journey-step.selected{border-color:#8db8e5;background:#eaf3fd}.journey-step.completed{border-color:#8bc9aa;background:#eaf8f0}.journey-step.completed .step-number{background:#16834b;color:#fff}.step-number{background:#e2effc;color:#28649e}.step-copy small{color:#6d8299}.step-arrow{color:#6d8caf}
        .lesson-workspace{border-color:#d7e3ef;background:#eaf1f9;box-shadow:0 12px 32px #8fa8c022}.workspace-progress,.quiz-progress{background:#d5e1ee}
        .slide-main-card,.slide-visual-card,.quiz-card,.reflect-answer,.practice-story,.reflect-answer{border-color:#d7e3ef;background:#fff}
        .slide-label,.visual-caption>span,.story-label{color:#3478b7}.slide-mini-progress{color:#71849a}.slide-main-card>h2,.visual-caption h3,.practice-story h2,.reflect-copy h2{color:#24364b}
        .topic-card{border-color:#d9e4ef;background:#f8fbff}.topic-number,.topic-icon,.info-icon{color:#3478b7}.topic-icon,.info-icon{background:#e4f0fc}.topic-card h3{color:#24364b}.topic-card>p{color:#5e7288}.example-box{background:#edf5fd;border-left-color:#5798d3}.example-box b{color:#3478b7}.example-box span{color:#50677f}
        .day-secondary-btn{border-color:#c8d8e8;background:#f1f6fc;color:#355b80}.day-secondary-btn:hover{border-color:#8db5dd;background:#e4f0fb}.day-primary-btn{background:linear-gradient(110deg,#438fce,#527bd0);border-color:#438fce;box-shadow:0 6px 15px #4a7eb333}
        .visual-image-wrap,.practice-image{background:#e8f0f8}.visual-caption p{color:#647a91}.watch-out{background:#edf4fb}.watch-out b{color:#3478b7}
        .practice-story>p,.reflect-copy>p,.practice-response p,.task-instruction{color:#5c7188}.practice-info-grid article,.practice-response{border-color:#d9e4ef;background:#f7faff}.practice-info-grid h3,.practice-response h3{color:#2d435b}.practice-info-grid p{color:#637990}.practice-response textarea,.reflect-answer textarea{border-color:#cbd9e8;background:#fff;color:#24364b}.practice-response textarea::placeholder,.reflect-answer textarea::placeholder{color:#8294a8}
        .quiz-top{color:#3478b7}.quiz-score{color:#687e96}.quiz-card h2{color:#24364b}.quiz-option{border-color:#d2dfec;background:#f7faff;color:#344a62}.quiz-option>span{background:#e5eff9;color:#3478b7}.quiz-option.chosen{border-color:#79a9d8;background:#eaf3fd}.reflect-copy{border-color:#d7e3ef;background:#f7faff}.reflection-prompts>div{background:#e8f1fa;color:#405a74}.reflection-prompts b{color:#3478b7}.reflect-answer label{color:#344b63}.completion-reward{background:#eaf2fa;color:#536b84}.completion-reward b{color:#3478b7}.day-shell .day-footer a{color:#315f8d}
        .full-topic-card,.topic-list-view,.topic-empty-state{border-color:#d7e3ef;background:#fff;box-shadow:0 10px 28px #8fa8c022}.topic-eyebrow,.topic-section-label{color:#3478b7}.topic-list-intro h2,.topic-empty-state h2,.topic-group-heading h3{color:#24364b}.topic-list-intro p,.topic-empty-state p,.topic-list-footer>span{color:#61778f}.topic-count,.topic-position{background:#e7f1fb;color:#3478b7;border-color:#d2e2f1}.topic-group-heading>span{color:#3478b7}.topic-list-card{border-color:#d7e3ef;background:#f7faff;color:#344a62}.topic-list-card:hover{border-color:#91b8df;background:#edf5fd;box-shadow:0 8px 18px #8fa8c022}.topic-list-number{background:#e3effb;color:#3478b7}.topic-list-copy b{color:#24364b}.topic-list-copy small{color:#61778f}.topic-open{color:#3478b7}.topic-list-footer,.topic-navigation{border-color:#dce6ef}
        .full-topic-heading{border-color:#dce6ef}.full-topic-heading h1{color:#24364b}.full-topic-heading p{color:#61778f}.full-topic-section{border-color:#dce6ef}.full-topic-section h2{color:#24364b}.full-topic-section>p{color:#4f657d}.topic-reading-section{border-color:#dce6ef}.topic-reading-section h2{color:#3478b7}.full-topic-reading p{color:#40566e}.example-section{border-color:#d4e2ef;background:#edf5fc}.example-section h2{color:#24364b}.example-section>p{color:#50677f}.learning-diagram .diagram-box{border-color:#d5e2ef;background:#f4f8fd}.diagram-box span{color:#3478b7}.diagram-box b{color:#24364b}.diagram-box p{color:#5e7288}.diagram-result{border-color:#b9d1eb;background:#e8f2fc}.diagram-arrow{color:#3478b7}.topic-empty-icon{background:#e4effb;color:#3478b7}
        @media(max-width:760px){.day-shell .sidebar{background:#e8f0fa;border-top:1px solid #d5e1ef}}

        /* MCQ Test: unselected answers sit on a light background, so their words must be dark and visible. */
        .quiz-card .quiz-option:not(.chosen):not(.correct):not(.incorrect) .quiz-option-label{color:#24364b!important;-webkit-text-fill-color:#24364b!important;opacity:1!important}
        .quiz-card .quiz-option:not(.chosen):not(.correct):not(.incorrect){background:#f7faff!important;color:#24364b!important}
        .quiz-card .quiz-option.chosen .quiz-option-label{color:#ffffff!important;-webkit-text-fill-color:#ffffff!important}
        .quiz-card .quiz-option.correct .quiz-option-label{color:#ffffff!important;-webkit-text-fill-color:#ffffff!important}
        .quiz-card .quiz-option.incorrect .quiz-option-label{color:#ffffff!important;-webkit-text-fill-color:#ffffff!important}
      `}
</style>
    </div>
  );
}
