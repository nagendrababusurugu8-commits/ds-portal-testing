"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, RotateCcw, Table2, Lightbulb, Eye } from "lucide-react";

type Lesson = {
  title: string;
  level: string;
  explanation: string;
  example: string;
  task: string;
  hint: string;
  answer: string;
  dataset: string;
};

const lessons: Lesson[] = [
  { title: "Spreadsheet Basics", level: "Beginner", explanation: "A spreadsheet stores information in cells arranged in rows and columns. A cell address combines its column letter and row number, such as B2.", example: "A1 = Order ID · B1 = City · C1 = Sales", task: "Enter the cell address for the value in column C, row 5.", hint: "Combine the column letter and row number.", answer: "C5", dataset: "Example columns: A = Order ID, B = City, C = Sales" },
  { title: "SUM", level: "Beginner", explanation: "SUM adds numeric values in a range. Use it to calculate total sales, costs or quantities.", example: "=SUM(C2:C6)", task: "Write a formula to add all sales values from cells D2 through D10.", hint: "Use SUM with the range D2:D10.", answer: "=SUM(D2:D10)", dataset: "Sales values are stored in D2:D10." },
  { title: "AVERAGE", level: "Beginner", explanation: "AVERAGE calculates the arithmetic mean of numeric values in a selected range.", example: "=AVERAGE(C2:C10)", task: "Calculate the average order value using cells E2 through E20.", hint: "Start with =AVERAGE(.", answer: "=AVERAGE(E2:E20)", dataset: "Order values are stored in E2:E20." },
  { title: "COUNT and COUNTA", level: "Beginner", explanation: "COUNT counts cells containing numbers. COUNTA counts non-empty cells, including text.", example: "=COUNT(A2:A100) · =COUNTA(B2:B100)", task: "Count the numeric values in cells F2 through F50.", hint: "Use COUNT, not COUNTA, for numeric cells only.", answer: "=COUNT(F2:F50)", dataset: "Numeric order IDs are stored in F2:F50." },
  { title: "MIN and MAX", level: "Beginner", explanation: "MIN returns the smallest number in a range. MAX returns the largest number.", example: "=MIN(D2:D20) · =MAX(D2:D20)", task: "Find the highest sales value in cells D2 through D25.", hint: "Use MAX for the highest value.", answer: "=MAX(D2:D25)", dataset: "Sales values are stored in D2:D25." },
  { title: "Sort and Filter", level: "Beginner", explanation: "Sorting changes the order of records. Filtering temporarily displays only rows that match chosen conditions, such as one city or category.", example: "Filter City to show Hyderabad only.", task: "Describe the filter condition needed to show only Hyderabad records.", hint: "Choose the City column and keep one matching value.", answer: "City = Hyderabad", dataset: "Columns: Order ID, City, Category, Sales" },
  { title: "IF Function", level: "Intermediate", explanation: "IF checks a condition and returns one value when it is true and another when it is false.", example: "=IF(C2>=5000,\"High\",\"Low\")", task: "If sales in D2 are at least 5000, return High; otherwise return Low.", hint: "Use IF(condition, value_if_true, value_if_false).", answer: "=IF(D2>=5000,\"High\",\"Low\")", dataset: "Sales are in D2." },
  { title: "AND and OR", level: "Intermediate", explanation: "AND is TRUE only when every condition is true. OR is TRUE when at least one condition is true. They are often used inside IF.", example: "=IF(AND(B2=\"Hyderabad\",C2>5000),\"Yes\",\"No\")", task: "Return Eligible when sales in D2 are above 5000 AND city in B2 is Hyderabad; otherwise return Not eligible.", hint: "Place both conditions inside AND, then wrap with IF.", answer: "=IF(AND(D2>5000,B2=\"Hyderabad\"),\"Eligible\",\"Not eligible\")", dataset: "B2 = City; D2 = Sales" },
  { title: "SUMIF", level: "Intermediate", explanation: "SUMIF adds values that meet one condition. It is useful for total sales by city, product or category.", example: "=SUMIF(B2:B100,\"Hyderabad\",D2:D100)", task: "Add sales in D2:D100 only when the matching city in B2:B100 is Pune.", hint: "Syntax: SUMIF(criteria_range, criteria, sum_range).", answer: "=SUMIF(B2:B100,\"Pune\",D2:D100)", dataset: "City: B2:B100 · Sales: D2:D100" },
  { title: "COUNTIF", level: "Intermediate", explanation: "COUNTIF counts how many cells in a range match one condition.", example: "=COUNTIF(B2:B100,\"Hyderabad\")", task: "Count the number of orders where the city in B2:B100 is Chennai.", hint: "Use COUNTIF with Chennai as the condition.", answer: "=COUNTIF(B2:B100,\"Chennai\")", dataset: "City values are stored in B2:B100." },
  { title: "VLOOKUP", level: "Intermediate", explanation: "VLOOKUP searches the first column of a table and returns a value from another column in the same row. FALSE requests an exact match.", example: "=VLOOKUP(A2,$H$2:$J$50,3,FALSE)", task: "Find the product price for product ID in A2. The lookup table is H2:J50 and price is its third column.", hint: "Use column index 3 and exact match FALSE.", answer: "=VLOOKUP(A2,$H$2:$J$50,3,FALSE)", dataset: "A2 = Product ID · H:J = Product ID, Name, Price" },
  { title: "XLOOKUP", level: "Intermediate", explanation: "XLOOKUP searches one range and returns the matching value from another range. It can look left or right and uses exact match by default.", example: "=XLOOKUP(A2,H2:H50,J2:J50,\"Not found\")", task: "Look up the product ID in A2 in H2:H50 and return its price from J2:J50. Show Not found if there is no match.", hint: "The lookup range comes before the return range.", answer: "=XLOOKUP(A2,H2:H50,J2:J50,\"Not found\")", dataset: "A2 = Product ID · H2:H50 = IDs · J2:J50 = Prices" },
  { title: "Remove Duplicates and Clean Data", level: "Intermediate", explanation: "Data cleaning improves reliability. Remove duplicate records carefully, standardize spelling and formats, and inspect blanks before deleting anything.", example: "Select the table → Data → Remove Duplicates.", task: "Name the spreadsheet command used to remove repeated rows from a selected table.", hint: "Find it on the Data tab in Excel.", answer: "Remove Duplicates", dataset: "Example: a customer list with repeated Customer IDs." },
  { title: "Pivot Tables", level: "Advanced", explanation: "A Pivot Table summarizes large datasets without writing formulas. Put a category in Rows and a numeric field in Values to calculate totals or counts.", example: "Rows: City · Values: Sum of Sales", task: "To show total sales for each city, which field goes in Rows and which field goes in Values (summarized by Sum)?", hint: "Group by the location and aggregate the sales amount.", answer: "Rows: City; Values: Sum of Sales", dataset: "Columns: Order ID, City, Category, Sales" },
  { title: "Charts and Dashboards", level: "Advanced", explanation: "Charts communicate patterns visually. A useful dashboard combines clear KPIs, appropriate charts, filters and readable labels without clutter.", example: "Use a column chart to compare sales across cities.", task: "Choose a suitable chart to compare total sales across different cities.", hint: "Use bars or columns to compare categories.", answer: "Column chart", dataset: "Summary: City and Total Sales" },
];

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ").replace(/;$/, "");
}

export default function SpreadsheetVillagePage() {
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const lesson = lessons[active];
  const correct = useMemo(() => normalize(answer) === normalize(lesson.answer), [answer, lesson.answer]);

  function changeLesson(index: number) {
    setActive(index);
    setAnswer("");
    setChecked(false);
    setShowAnswer(false);
  }

  return (
    <main style={{ minHeight: "100vh", background: "#EAF3FC", padding: "24px", color: "#203B56" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#315F88", textDecoration: "none", fontWeight: 700, marginBottom: 22 }}><ArrowLeft size={17} /> Back to Learning Space</Link>
        <section style={{ background: "linear-gradient(120deg,#DDF3E5,#E5F1FC)", border: "1px solid #C5DFD0", borderRadius: 22, padding: "28px", marginBottom: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}><div style={{ width: 48, height: 48, borderRadius: 14, background: "#B9E3C8", display: "grid", placeItems: "center", color: "#24583B" }}><Table2 size={25} /></div><span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1.4, color: "#397451" }}>LEARNING WORLD · DAYS 01–14</span></div>
          <h1 style={{ fontSize: "clamp(28px,4vw,42px)", margin: "0 0 8px", color: "#244A38" }}>Spreadsheet Village</h1>
          <p style={{ maxWidth: 760, margin: 0, lineHeight: 1.7, color: "#42634F" }}>Learn Excel and Google Sheets through practical data-analysis exercises, from spreadsheet basics to Pivot Tables and dashboards.</p>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: 18, fontSize: 13, fontWeight: 700, color: "#42634F" }}><span>15 guided topics</span><span>Beginner to advanced</span><span>Practice with examples</span></div>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(230px,290px) minmax(0,1fr)", gap: 20, alignItems: "start" }}>
          <aside style={{ background: "#FFFFFF", border: "1px solid #D5E3F0", borderRadius: 16, padding: 16 }}>
            <h2 style={{ fontSize: 16, margin: "2px 0 14px", display: "flex", alignItems: "center", gap: 8 }}><BookOpen size={17} /> Topic library</h2>
            <div style={{ display: "grid", gap: 7 }}>
              {lessons.map((item, index) => <button key={item.title} onClick={() => changeLesson(index)} style={{ textAlign: "left", padding: "10px 11px", borderRadius: 10, border: active === index ? "1px solid #73B58C" : "1px solid #E0E9F1", background: active === index ? "#E8F6EC" : "#FFFFFF", color: "#29445F", cursor: "pointer", fontSize: 13, fontWeight: active === index ? 800 : 600 }}><span style={{ color: "#7290A8", marginRight: 8 }}>{String(index + 1).padStart(2, "0")}</span>{item.title}</button>)}
            </div>
          </aside>

          <section style={{ background: "#FFFFFF", border: "1px solid #D5E3F0", borderRadius: 16, padding: "clamp(18px,3vw,28px)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}><span style={{ fontSize: 12, color: "#56866A", fontWeight: 800 }}>TOPIC {active + 1} OF {lessons.length}</span><span style={{ fontSize: 11, fontWeight: 800, padding: "5px 9px", borderRadius: 20, background: "#EDF5EF", color: "#477457" }}>{lesson.level}</span></div>
            <h2 style={{ fontSize: 26, margin: "10px 0", color: "#203B56" }}>{lesson.title}</h2>
            <p style={{ color: "#526B80", lineHeight: 1.75, marginTop: 0 }}>{lesson.explanation}</p>
            <div style={{ background: "#F2F7FB", border: "1px solid #DCE8F2", borderRadius: 12, padding: 15, margin: "16px 0" }}><div style={{ fontSize: 11, fontWeight: 800, color: "#63819B", marginBottom: 7 }}>EXAMPLE</div><code style={{ color: "#275D45", whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: 14 }}>{lesson.example}</code></div>
            <div style={{ background: "#FBFCFE", border: "1px solid #E0E9F1", borderRadius: 12, padding: 15, marginBottom: 16 }}><div style={{ fontSize: 11, fontWeight: 800, color: "#63819B", marginBottom: 7 }}>PRACTICE DATASET</div><p style={{ margin: 0, color: "#526B80", fontSize: 13 }}>{lesson.dataset}</p></div>
            <h3 style={{ fontSize: 17, margin: "20px 0 8px" }}>Your task</h3>
            <p style={{ lineHeight: 1.7, color: "#405C73" }}>{lesson.task}</p>
            <label htmlFor="spreadsheet-answer" style={{ display: "block", fontWeight: 800, fontSize: 13, margin: "16px 0 8px" }}>Your answer</label>
            <textarea id="spreadsheet-answer" value={answer} onChange={(e) => { setAnswer(e.target.value); setChecked(false); }} placeholder="Type your formula or answer here…" rows={3} style={{ width: "100%", boxSizing: "border-box", resize: "vertical", border: "1px solid #BFD2E2", borderRadius: 10, padding: 13, color: "#203B56", background: "#FFFFFF", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 14 }} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 12 }}>
              <button onClick={() => { setChecked(true); setShowAnswer(false); }} disabled={!answer.trim()} style={{ border: 0, borderRadius: 9, background: answer.trim() ? "#397A55" : "#A8B9C8", color: "white", padding: "10px 15px", fontWeight: 800, cursor: answer.trim() ? "pointer" : "not-allowed" }}>Check Answer</button>
              <button onClick={() => setShowAnswer((v) => !v)} style={{ display: "inline-flex", alignItems: "center", gap: 7, border: "1px solid #C8D9E7", borderRadius: 9, background: "#F3F8FC", color: "#315F88", padding: "10px 13px", fontWeight: 700, cursor: "pointer" }}><Eye size={15} /> {showAnswer ? "Hide Answer" : "Show Answer"}</button>
              <button onClick={() => { setAnswer(""); setChecked(false); setShowAnswer(false); }} style={{ display: "inline-flex", alignItems: "center", gap: 7, border: "1px solid #C8D9E7", borderRadius: 9, background: "#FFFFFF", color: "#526B80", padding: "10px 13px", fontWeight: 700, cursor: "pointer" }}><RotateCcw size={14} /> Reset</button>
            </div>
            {checked && <div role="status" style={{ marginTop: 14, padding: 13, borderRadius: 10, background: correct ? "#E8F6EC" : "#FFF1EF", border: `1px solid ${correct ? "#A9D8B7" : "#F0C2BA"}`, color: correct ? "#27613D" : "#963F35", fontWeight: 700 }}>{correct ? <><CheckCircle2 size={17} style={{ verticalAlign: "middle", marginRight: 7 }} />Correct! Your answer matches the expected answer.</> : "Not quite. Review the hint and try again."}</div>}
            {showAnswer && <div style={{ marginTop: 12, padding: 13, borderRadius: 10, background: "#F1F6FB", color: "#29445F" }}><b style={{ fontSize: 12 }}>EXPECTED ANSWER</b><p style={{ margin: "7px 0 0", fontFamily: "ui-monospace, monospace", overflowWrap: "anywhere" }}>{lesson.answer}</p></div>}
            <div style={{ marginTop: 15, display: "flex", gap: 8, alignItems: "flex-start", color: "#667D91", fontSize: 13, lineHeight: 1.6 }}><Lightbulb size={16} style={{ flexShrink: 0, marginTop: 2 }} /><span><b>Hint:</b> {lesson.hint}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 24, paddingTop: 18, borderTop: "1px solid #E5EDF4" }}><button onClick={() => changeLesson(Math.max(0, active - 1))} disabled={active === 0} style={{ display: "inline-flex", alignItems: "center", gap: 7, border: "1px solid #C8D9E7", borderRadius: 9, background: "#FFFFFF", color: "#315F88", padding: "10px 13px", fontWeight: 700, cursor: active === 0 ? "not-allowed" : "pointer", opacity: active === 0 ? 0.45 : 1 }}><ArrowLeft size={15} /> Previous</button><button onClick={() => changeLesson(Math.min(lessons.length - 1, active + 1))} disabled={active === lessons.length - 1} style={{ display: "inline-flex", alignItems: "center", gap: 7, border: 0, borderRadius: 9, background: "#397A55", color: "#FFFFFF", padding: "10px 14px", fontWeight: 800, cursor: active === lessons.length - 1 ? "not-allowed" : "pointer", opacity: active === lessons.length - 1 ? 0.45 : 1 }}>Next Topic <ArrowRight size={15} /></button></div>
          </section>
        </div>
        <p style={{ color: "#6B8194", fontSize: 12, lineHeight: 1.6, marginTop: 16 }}>Practice checker note: answers are compared with the expected answer after basic whitespace and letter-case normalization. It does not run formulas inside Excel or Google Sheets, and equivalent alternative formulas may not be accepted.</p>
      </div>
      <style jsx>{`@media (max-width: 760px) { main { padding: 14px !important; } main > div > div:nth-of-type(2) { grid-template-columns: 1fr !important; } }`}</style>
    </main>
  );
}
