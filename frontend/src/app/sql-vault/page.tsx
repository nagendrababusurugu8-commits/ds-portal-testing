"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Code2, Database, Eye, RotateCcw, XCircle } from "lucide-react";

type Topic = { title: string; level: string; explanation: string; task: string; tables: string; hint: string; answer: string };

const topics: Topic[] = [
  { title: "SQL Basics: SELECT and FROM", level: "Beginner", explanation: "SELECT chooses the columns you want to retrieve. FROM identifies the table that contains the data.", task: "Display order_id, customer_id and total_amount from the orders table.", tables: "orders", hint: "Write the three column names after SELECT.", answer: "SELECT order_id, customer_id, total_amount FROM orders;" },
  { title: "Filtering with WHERE", level: "Beginner", explanation: "WHERE filters rows using a condition. Text values are normally enclosed in single quotes.", task: "Display all orders placed in Hyderabad.", tables: "orders (city)", hint: "Use WHERE city = 'Hyderabad'.", answer: "SELECT * FROM orders WHERE city = 'Hyderabad';" },
  { title: "AND, OR and IN", level: "Beginner", explanation: "AND requires both conditions to be true, OR accepts either condition, and IN checks a list of values.", task: "Find orders from Hyderabad or Pune where total_amount is greater than 5000.", tables: "orders (city, total_amount)", hint: "Use city IN (...) together with AND.", answer: "SELECT * FROM orders WHERE city IN ('Hyderabad', 'Pune') AND total_amount > 5000;" },
  { title: "Sorting with ORDER BY", level: "Beginner", explanation: "ORDER BY sorts results. ASC is ascending and DESC is descending.", task: "Show all orders from the highest total amount to the lowest.", tables: "orders (total_amount)", hint: "Use ORDER BY total_amount DESC.", answer: "SELECT * FROM orders ORDER BY total_amount DESC;" },
  { title: "Aggregate Functions", level: "Beginner", explanation: "COUNT, SUM, AVG, MIN and MAX calculate summary values across rows.", task: "Calculate the total sales amount across all orders.", tables: "orders (total_amount)", hint: "Use SUM(total_amount).", answer: "SELECT SUM(total_amount) AS total_sales FROM orders;" },
  { title: "GROUP BY", level: "Intermediate", explanation: "GROUP BY creates groups of rows with matching values so aggregates can be calculated for each group.", task: "Calculate total sales separately for each city.", tables: "orders (city, total_amount)", hint: "Select city and SUM(total_amount), then group by city.", answer: "SELECT city, SUM(total_amount) AS total_sales FROM orders GROUP BY city;" },
  { title: "HAVING", level: "Intermediate", explanation: "HAVING filters groups after GROUP BY. WHERE filters individual rows before grouping.", task: "Show only cities whose total sales exceed 10000.", tables: "orders (city, total_amount)", hint: "Use GROUP BY city followed by HAVING SUM(total_amount) > 10000.", answer: "SELECT city, SUM(total_amount) AS total_sales FROM orders GROUP BY city HAVING SUM(total_amount) > 10000;" },
  { title: "INNER JOIN", level: "Intermediate", explanation: "INNER JOIN returns rows where the join key matches in both tables.", task: "Display each order ID with its matching customer name.", tables: "orders (order_id, customer_id); customers (customer_id, customer_name)", hint: "Join the tables on customer_id.", answer: "SELECT o.order_id, c.customer_name FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id;" },
  { title: "LEFT JOIN", level: "Intermediate", explanation: "LEFT JOIN keeps every row from the left table and adds matching values from the right table. Non-matches are NULL.", task: "List every customer and any matching order ID, including customers who have no orders.", tables: "customers (customer_id, customer_name); orders (customer_id, order_id)", hint: "Start FROM customers and LEFT JOIN orders.", answer: "SELECT c.customer_id, c.customer_name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;" },
  { title: "Subqueries", level: "Advanced", explanation: "A subquery is a query nested inside another SQL statement. It can calculate a value used by the outer query.", task: "Find orders whose total amount is greater than the average order amount.", tables: "orders (total_amount)", hint: "Put SELECT AVG(total_amount) inside the WHERE condition.", answer: "SELECT * FROM orders WHERE total_amount > (SELECT AVG(total_amount) FROM orders);" },
  { title: "CASE Statements", level: "Advanced", explanation: "CASE evaluates conditions and returns a value for the first matching WHEN branch.", task: "Show order_id and total_amount, and label orders of 5000 or more as High Value; label the rest Regular.", tables: "orders (order_id, total_amount)", hint: "Use CASE WHEN ... THEN ... ELSE ... END.", answer: "SELECT order_id, total_amount, CASE WHEN total_amount >= 5000 THEN 'High Value' ELSE 'Regular' END AS order_category FROM orders;" },
  { title: "Common Table Expressions", level: "Advanced", explanation: "A CTE is a named temporary result defined with WITH and used by the following query.", task: "Create a CTE named high_value_orders for orders above 5000, then return its rows.", tables: "orders (total_amount)", hint: "Start with WITH high_value_orders AS (...).", answer: "WITH high_value_orders AS (SELECT * FROM orders WHERE total_amount > 5000) SELECT * FROM high_value_orders;" },
  { title: "Views", level: "Advanced", explanation: "A view stores a query definition and can be queried like a virtual table.", task: "Create or replace a view named city_sales that contains each city's total sales.", tables: "orders (city, total_amount)", hint: "Use CREATE OR REPLACE VIEW ... AS SELECT ... GROUP BY.", answer: "CREATE OR REPLACE VIEW city_sales AS SELECT city, SUM(total_amount) AS total_sales FROM orders GROUP BY city;" },
];

function normalizeSql(value: string) {
  return value.trim().replace(/;\s*$/, "").replace(/\s+/g, " ").toLowerCase();
}

export default function SQLVaultPage() {
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const topic = topics[selected];
  const correct = normalizeSql(query) === normalizeSql(topic.answer);

  function selectTopic(index: number) {
    setSelected(index);
    setQuery("");
    setChecked(false);
    setShowAnswer(false);
  }

  return (
    <main style={{ minHeight: "100vh", background: "#EAF3FC", padding: "24px", color: "#26364D" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#496783", fontWeight: 700, fontSize: 13, marginBottom: 20 }}><ArrowLeft size={16} /> Back to Learning Space</Link>
        <header style={{ background: "linear-gradient(120deg,#292341,#51417D)", color: "white", borderRadius: 20, padding: 28, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Database size={34} color="#C7B9FF" /><div><div style={{ fontSize: 11, letterSpacing: 2, opacity: .75 }}>YOUR SQL LEARNING WORLD</div><h1 style={{ margin: "4px 0", fontSize: 30 }}>SQL Vault</h1></div></div>
          <p style={{ maxWidth: 680, lineHeight: 1.7, fontSize: 13, color: "#E3DDF5" }}>Learn SQL concepts and practise writing queries, from database basics to joins, subqueries and advanced SQL.</p>
          <span style={{ fontSize: 12, color: "#D7CFF0" }}>{topics.length} learning topics · Beginner to Advanced</span>
        </header>

        <div className="sql-layout" style={{ display: "grid", gridTemplateColumns: "minmax(220px, .75fr) minmax(0, 1.7fr)", gap: 18, alignItems: "start" }}>
          <aside style={{ background: "white", border: "1px solid #D8E5F1", borderRadius: 16, padding: 15 }}>
            <h2 style={{ fontSize: 15, margin: "4px 0 13px" }}>SQL Topics</h2>
            {topics.map((item, index) => <button key={item.title} onClick={() => selectTopic(index)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, textAlign: "left", padding: "11px 9px", marginBottom: 5, border: 0, borderRadius: 9, background: selected === index ? "#EEEAFE" : "transparent", color: selected === index ? "#5946A4" : "#53647B", fontWeight: selected === index ? 800 : 600, cursor: "pointer", fontSize: 12 }}><span style={{ minWidth: 25, height: 25, display: "grid", placeItems: "center", borderRadius: 7, background: selected === index ? "#DCD4FF" : "#EFF3F8" }}>{index + 1}</span>{item.title}</button>)}
          </aside>

          <section style={{ minWidth: 0 }}>
            <article style={{ background: "white", border: "1px solid #D8E5F1", borderRadius: 16, padding: 20, marginBottom: 15 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}><div><div style={{ color: "#8B91A5", fontSize: 10, fontWeight: 800, letterSpacing: 1 }}>TOPIC {selected + 1} OF {topics.length}</div><h2 style={{ fontSize: 22, margin: "6px 0" }}>{topic.title}</h2></div><span style={{ background: "#EEEAFE", color: "#6553B1", padding: "6px 11px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>{topic.level}</span></div>
              <div style={{ background: "#F4F7FB", padding: 15, borderRadius: 11, marginTop: 13 }}><div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 800 }}><BookOpen size={16} color="#715ED0" /> Learn this concept</div><p style={{ fontSize: 13, lineHeight: 1.8, color: "#66758A", marginBottom: 0 }}>{topic.explanation}</p></div>
            </article>

            <article style={{ background: "white", border: "1px solid #D8E5F1", borderRadius: 16, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Code2 size={19} color="#725DD0" /><h3 style={{ margin: 0, fontSize: 17 }}>Write your SQL query</h3></div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#617187", marginTop: 14 }}><b>Your task:</b> {topic.task}</p>
              <div style={{ background: "#F0F5FA", padding: 11, borderRadius: 9, marginBottom: 12, fontSize: 12 }}><b>Table(s):</b> {topic.tables}</div>
              <textarea value={query} onChange={(e) => { setQuery(e.target.value); setChecked(false); setShowAnswer(false); }} placeholder="Write your SQL query here..." spellCheck={false} style={{ width: "100%", minHeight: 175, boxSizing: "border-box", resize: "vertical", background: "#202337", color: "#E9F2FF", border: "1px solid #353B59", borderRadius: 12, padding: 16, fontFamily: "monospace", fontSize: 13, lineHeight: 1.7, outline: "none" }} />
              <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginTop: 12 }}>
                <button onClick={() => { setChecked(true); setShowAnswer(false); }} disabled={!query.trim()} style={{ border: 0, borderRadius: 9, padding: "11px 16px", background: "#342B55", color: "white", fontWeight: 700, cursor: query.trim() ? "pointer" : "not-allowed", opacity: query.trim() ? 1 : .5 }}>Check Answer</button>
                <button onClick={() => setShowAnswer((v) => !v)} style={{ display: "flex", alignItems: "center", gap: 7, border: "1px solid #DCE4EF", borderRadius: 9, padding: "10px 13px", background: "#F5F8FC", color: "#455B75", fontWeight: 700, cursor: "pointer" }}><Eye size={15} /> {showAnswer ? "Hide answer" : "Show answer"}</button>
                <button onClick={() => { setQuery(""); setChecked(false); setShowAnswer(false); }} style={{ display: "flex", alignItems: "center", gap: 7, border: "1px solid #DCE4EF", borderRadius: 9, padding: "10px 13px", background: "white", color: "#65758A", cursor: "pointer" }}><RotateCcw size={14} /> Reset</button>
              </div>
              {checked && <div style={{ marginTop: 14, padding: 13, borderRadius: 10, background: correct ? "#EAF8F0" : "#FFF1F0", color: correct ? "#24764B" : "#A74343" }}><div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 800, fontSize: 13 }}>{correct ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{correct ? "Correct answer!" : "Not quite. Try again."}</div><p style={{ fontSize: 12, lineHeight: 1.6, marginBottom: 0 }}>{correct ? "Your query matches the expected answer." : "Review the SQL syntax and hint, then try again."}</p></div>}
              {showAnswer && <div style={{ marginTop: 14, background: "#F1F4F9", borderRadius: 11, padding: 14 }}><b style={{ fontSize: 12 }}>Expected SQL query</b><pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", background: "#202337", color: "#B9E8CE", padding: 13, borderRadius: 9, fontSize: 12, lineHeight: 1.7, marginTop: 9 }}>{topic.answer}</pre><p style={{ color: "#68788D", fontSize: 12, marginBottom: 0 }}><b>Hint:</b> {topic.hint}</p></div>}
            </article>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 14 }}><button onClick={() => selectTopic(Math.max(0, selected - 1))} disabled={selected === 0} style={{ border: "1px solid #D4E0ED", background: "white", padding: "10px 13px", borderRadius: 9, color: "#52647C", opacity: selected === 0 ? .4 : 1, cursor: "pointer" }}>Previous topic</button><button onClick={() => selectTopic(Math.min(topics.length - 1, selected + 1))} disabled={selected === topics.length - 1} style={{ border: 0, background: "#342B55", padding: "10px 13px", borderRadius: 9, color: "white", display: "flex", alignItems: "center", gap: 7, opacity: selected === topics.length - 1 ? .4 : 1, cursor: "pointer" }}>Next topic <ArrowRight size={15} /></button></div>
          </section>
        </div>
      </div>
      <style jsx>{`@media (max-width: 760px) { .sql-layout { grid-template-columns: 1fr !important; } }`}</style>
    </main>
  );
}
