

export type LessonSlide = {
  title: string;
  topics: { heading: string; explanation: string; example: string }[];
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type DailyLesson = {
  title: string;
  introduction: string;
  slides: LessonSlide[];
  practice: string[];
  task: string;
  reflection: string;
  quiz: QuizQuestion[];
};

const slide = (
  title: string,
  topics: LessonSlide["topics"]
): LessonSlide => ({ title, topics });

const lessons11to20: Record<number, DailyLesson> = {
  11: {
    title: "Data Cleaning II: Dates, Text and Outliers",
    introduction: "At Spreadsheet Village, two reports show different dates for the same sale. Your job is to make dates, text and unusual values consistent before analysis.",
    slides: [
      { title: "Why dates need standardising", topics: [
        { heading: "Text dates and real dates", explanation: "A date that looks correct may still be stored as text. Spreadsheet tools cannot reliably sort or calculate with text dates.", example: "'15/03/2025' may be text, while a real date is stored as a date value." },
        { heading: "DATEVALUE", explanation: "DATEVALUE converts a date written as text into a spreadsheet date value when the text format is recognised.", example: "=DATEVALUE(A2) converts a recognised text date in A2." },
        { heading: "Ambiguous date order", explanation: "The same text can mean different dates under day-month and month-day settings. Confirm the source region before converting.", example: "12/03/2025 can mean 12 March or December 3." }
      ]},
      { title: "Make text consistent", topics: [
        { heading: "UPPER", explanation: "UPPER changes every letter in text to uppercase. It is useful for standard codes.", example: "=UPPER('hyd') returns HYD." },
        { heading: "PROPER", explanation: "PROPER capitalises the first letter of each word. Use it for readable names, but check special names manually.", example: "=PROPER('new delhi') returns New Delhi." },
        { heading: "LEFT and MID", explanation: "LEFT extracts characters from the beginning; MID extracts characters from a chosen position.", example: "=LEFT('HYD-204',3) returns HYD." }
      ]},
      { title: "Join and format values", topics: [
        { heading: "TEXTJOIN", explanation: "TEXTJOIN combines text from multiple cells and can insert a separator between values.", example: "=TEXTJOIN(', ',TRUE,A2:C2) joins non-empty values." },
        { heading: "Number formats", explanation: "Formatting changes how a value is displayed, not the underlying value. Keep dates, currency and percentages clearly formatted.", example: "A stored value of 0.25 can display as 25% when formatted as a percentage." },
        { heading: "Clean before combining", explanation: "Trim spaces and standardise spelling before joining text. Otherwise small differences remain in the final label.", example: "'Hyderabad ' and 'Hyderabad' may be treated as different labels." }
      ]},
      { title: "Use mapping tables", topics: [
        { heading: "What is a mapping table?", explanation: "A mapping table lists inconsistent versions and the approved standard value for each one.", example: "'Hyd', 'HYD' and 'Hyderabad' all map to 'Hyderabad'." },
        { heading: "Why mapping is safer", explanation: "A mapping table makes corrections repeatable and easier to audit than editing each cell by hand.", example: "Use a lookup to replace every known city variation with one standard name." },
        { heading: "Review unmatched values", explanation: "Any value missing from the mapping table should be checked instead of being silently changed.", example: "Add 'Hydrabad' to the review list and confirm its intended spelling." }
      ]},
      { title: "Find unusual values with IQR", topics: [
        { heading: "Quartiles", explanation: "Q1 is the 25th percentile and Q3 is the 75th percentile. The interquartile range measures the spread of the middle half of values.", example: "If Q1 is 20 and Q3 is 60, IQR is 40." },
        { heading: "The 1.5 × IQR rule", explanation: "Flag values below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR for investigation.", example: "With Q1=20 and IQR=40, values above 80 are flagged because Q3 + 1.5×IQR = 120." },
        { heading: "Flag, do not automatically delete", explanation: "An outlier may be an error or a genuine unusual event. Investigate it before deciding what to do.", example: "A very large order may be valid bulk purchasing." }
      ]},
      { title: "Put the cleaning process together", topics: [
        { heading: "Convert dates", explanation: "Check the source date order, convert text dates, and confirm that sorting works chronologically.", example: "Sort converted dates from oldest to newest and inspect a few records." },
        { heading: "Standardise text", explanation: "Apply consistent case and use a mapping table for city and state variants.", example: "Map 'TS', 'Telangana' and approved variants to 'Telangana'." },
        { heading: "Document unusual values", explanation: "Record the rule used, the number of values flagged and the decision for each reviewed outlier.", example: "Cleaning log: 8 quantity values flagged; 6 confirmed; 2 corrected after source check." }
      ]}
    ],
    practice: ["Convert a column of text dates into real dates.", "Switch the assumed region order and observe how an ambiguous date changes.", "Use PROPER or UPPER to standardise labels, then identify values that need a mapping table."],
    task: "Standardise all date formats. Fix city and state variations with a mapping table. Calculate the IQR for price and quantity, flag outliers and record whether each is valid or needs correction.",
    reflection: "Which cleaning rule made the biggest difference? How did you confirm that your dates were interpreted correctly?",
    quiz: [
      { question: "Why can 12/03/2025 be risky to convert without checking the source?", options: ["It may mean 12 March or December 3", "It is always invalid", "It contains too many digits", "It is already a number"], answer: 0, explanation: "Day-month and month-day settings can interpret the same text differently." },
      { question: "Which function changes text to title-style capitalisation?", options: ["UPPER", "PROPER", "LEFT", "TEXTJOIN"], answer: 1, explanation: "PROPER capitalises the first letter of each word." },
      { question: "What is the main purpose of a mapping table?", options: ["Create charts", "Standardise known spelling variations", "Remove every blank", "Calculate averages"], answer: 1, explanation: "It maps inconsistent labels to an approved standard value." },
      { question: "What does the 1.5 × IQR rule help identify?", options: ["Duplicate rows", "Potential outliers", "Missing column names", "Text dates"], answer: 1, explanation: "It flags values outside the lower and upper IQR fences for investigation." },
      { question: "How can you check whether a date is a real date value?", options: ["Only change its font", "Try chronological sorting or date calculations", "Make it bold", "Add a colour"], answer: 1, explanation: "Real dates can be sorted and used in date calculations; text may not behave correctly." }
    ]
  },
  12: {
    title: "Excel Dashboards",
    introduction: "The CEO needs one clear screen before the morning meeting. Build a dashboard that answers the most important business questions quickly.",
    slides: [
      { title: "Start with the audience", topics: [
        { heading: "One-screen purpose", explanation: "A dashboard is a focused view of important measures, trends and comparisons. It should answer a business question, not display every available number.", example: "A sales dashboard can show revenue, orders, average order value and monthly trend." },
        { heading: "KPI cards", explanation: "KPI cards show important measures in a large, easy-to-scan format.", example: "Revenue: ₹12.5 lakh; Orders: 840; Average order value: ₹1,488." },
        { heading: "Choose meaningful KPIs", explanation: "Select measures that connect directly to the audience's decisions. Define each KPI so everyone interprets it consistently.", example: "Define revenue as net sales after approved discounts and returns." }
      ]},
      { title: "Create visual hierarchy", topics: [
        { heading: "Most important first", explanation: "People often begin scanning near the top-left. Place the most important KPI or headline insight there.", example: "Put total revenue in the first KPI card." },
        { heading: "Group related information", explanation: "Keep related KPIs and charts together. Use spacing and clear titles to separate sections.", example: "Place monthly revenue and monthly orders beside each other." },
        { heading: "Avoid clutter", explanation: "Remove decoration that does not help users understand the data. Leave enough white space for the dashboard to breathe.", example: "Use a few useful charts instead of many tiny charts." }
      ]},
      { title: "Pivot charts and slicers", topics: [
        { heading: "Pivot chart", explanation: "A pivot chart visualises a PivotTable summary and can update when the pivot data changes.", example: "Show revenue by region using a pivot chart." },
        { heading: "Slicer", explanation: "A slicer is a visual filter that lets users select categories with buttons.", example: "Choose North or South to filter connected pivot charts." },
        { heading: "Slicer versus ordinary filter", explanation: "Both filter data, but slicers make available choices visible and easy to use on a dashboard.", example: "A store manager clicks the Hyderabad slicer button to focus on that store." }
      ]},
      { title: "Show small trends", topics: [
        { heading: "Sparklines", explanation: "A sparkline is a tiny chart inside a cell. It gives a quick view of a trend without taking much space.", example: "Show 12 months of sales movement beside each region name." },
        { heading: "Choose the right chart", explanation: "Use columns for comparisons, lines for trends over time and bars for ranked categories.", example: "A line chart is useful for monthly revenue movement." },
        { heading: "Label clearly", explanation: "Titles, axes, units and dates should make the chart understandable without a long explanation.", example: "Use 'Monthly revenue (₹)' rather than 'Chart 1'." }
      ]},
      { title: "Keep the dashboard consistent", topics: [
        { heading: "Consistent formatting", explanation: "Use a small set of fonts, colours, number formats and chart styles across the page.", example: "Display all revenue values in ₹ lakh with one decimal place." },
        { heading: "Readable numbers", explanation: "Use suitable units and avoid unnecessary decimal places. Keep percentage and currency formats distinct.", example: "Show 18.5% rather than 0.185 for a percentage KPI." },
        { heading: "Test the layout", explanation: "Check the dashboard at normal screen size and confirm that filters and labels remain usable.", example: "Ask a colleague to find the top region without giving them instructions." }
      ]},
      { title: "Document and publish", topics: [
        { heading: "Notes sheet", explanation: "A notes sheet records data sources, refresh date, KPI definitions and important assumptions.", example: "Source: Store sales export; refreshed: 16 December; revenue excludes cancelled orders." },
        { heading: "Refresh and verify", explanation: "Refresh pivot tables and confirm totals against the source data before sharing.", example: "Compare dashboard total revenue with the cleaned data total." },
        { heading: "Tell the story", explanation: "A dashboard should help the audience notice what changed and decide what to do next.", example: "Revenue rose overall, but the South region declined for two months." }
      ]}
    ],
    practice: ["Create three KPI cards from PivotTable values.", "Add a slicer and test how it changes a connected chart.", "Choose a chart for a monthly trend and add a clear title and units."],
    task: "Using your cleaned data, build a one-screen dashboard with 4 KPIs, 3 charts, 2 slicers and a notes box documenting sources and definitions.",
    reflection: "Can a manager understand the main message in 30 seconds? Which chart or KPI helps them make a decision?",
    quiz: [
      { question: "Where should the most important KPI usually appear?", options: ["Hidden at the bottom", "Near the top-left in a clear position", "On a separate hidden sheet", "Only in a note"], answer: 1, explanation: "A strong visual hierarchy puts the most important information where viewers are likely to look first." },
      { question: "What is a slicer mainly used for?", options: ["Filtering pivot data interactively", "Changing cell fonts", "Writing formulas", "Removing duplicates"], answer: 0, explanation: "Slicers provide visible, clickable filters for connected PivotTables and charts." },
      { question: "What is a sparkline?", options: ["A full-page dashboard", "A small chart inside a cell", "A database key", "A text-cleaning formula"], answer: 1, explanation: "Sparklines show a compact trend within a worksheet cell." },
      { question: "What is a warning sign of a poor dashboard?", options: ["Clear KPI definitions", "Consistent number formats", "Too many charts without hierarchy", "A notes sheet"], answer: 2, explanation: "Too many competing charts make the main message difficult to find." },
      { question: "Why include a notes sheet?", options: ["To document sources and assumptions", "To hide errors", "To replace the dashboard", "To add decoration"], answer: 0, explanation: "Documentation helps users understand where data came from and how measures are defined." }
    ]
  },
  15: {
    title: "Databases and Tables 101",
    introduction: "Excel is struggling with a growing store dataset. The engineering team says it is time to understand how databases organise information.",
    slides: [
      { title: "Database foundations", topics: [
        { heading: "Database", explanation: "A database is an organised collection of related information that can be stored, searched and updated.", example: "A retail database stores customers, orders, products and payments." },
        { heading: "Table, row and column", explanation: "A table stores one kind of entity. Each row is a record and each column stores an attribute.", example: "In Customers, one row represents one customer and columns store name and email." },
        { heading: "Why structure matters", explanation: "A consistent structure makes information easier to query, validate and maintain.", example: "Store each customer once and refer to that customer from their orders." }
      ]},
      { title: "Keys identify records", topics: [
        { heading: "Primary key", explanation: "A primary key uniquely identifies each row in a table. It should not be duplicated or missing.", example: "customer_id identifies one customer record." },
        { heading: "Foreign key", explanation: "A foreign key stores a value that refers to a key in another table, connecting related records.", example: "orders.customer_id refers to customers.customer_id." },
        { heading: "Why names are weaker keys", explanation: "Names can repeat or change. A stable ID is safer for linking records.", example: "Two customers may both be named Rahul Kumar, but their customer IDs differ." }
      ]},
      { title: "Understand relationships", topics: [
        { heading: "One-to-many", explanation: "One record in a parent table can relate to many records in another table.", example: "One customer can place many orders." },
        { heading: "Many-to-many", explanation: "Many records on each side can relate to many records on the other side. A linking table usually represents this relationship.", example: "An order can contain many products, and a product can appear in many orders; order_items links them." },
        { heading: "Avoid repeating groups", explanation: "Do not store a list of repeating values in one cell or column when they should be separate records.", example: "Store each order item as its own row in order_items." }
      ]},
      { title: "Schema and ER diagrams", topics: [
        { heading: "Schema", explanation: "A schema describes the structure of a database, including tables, columns, data types and relationships.", example: "The orders table has order_id, customer_id, order_date and total_amount." },
        { heading: "ER diagram", explanation: "An entity-relationship diagram shows entities, their attributes and how they connect.", example: "Draw Customers connected to Orders with a one-to-many relationship." },
        { heading: "Cardinality", explanation: "Cardinality describes how many records can participate in a relationship, such as one-to-many.", example: "One category can contain many products." }
      ]},
      { title: "Databases at scale", topics: [
        { heading: "Why not only spreadsheets?", explanation: "Databases are designed for structured storage, concurrent access, constraints and querying large datasets.", example: "Many staff can work with store orders through an application backed by a database." },
        { heading: "Reliable relationships", explanation: "Keys and constraints help prevent invalid references and maintain data consistency.", example: "A database can reject an order that references a customer ID that does not exist." },
        { heading: "Query instead of loading everything", explanation: "SQL lets you request only the rows and columns needed for a question.", example: "Retrieve only Hyderabad orders above ₹5,000 instead of opening every record." }
      ]},
      { title: "Meet SQL", topics: [
        { heading: "What is SQL?", explanation: "SQL is a language used to define, retrieve and change data in relational databases.", example: "SELECT name FROM customers;" },
        { heading: "SQL dialects", explanation: "Different database systems support SQL with small syntax and feature differences. Learn the database used by your project.", example: "PostgreSQL, MySQL and SQL Server each have their own SQL dialect details." },
        { heading: "Read the data model first", explanation: "Before writing queries, identify the tables, keys and relationships that contain the required information.", example: "To find customer names for orders, connect Orders to Customers using customer_id." }
      ]}
    ],
    practice: ["Identify the primary key in four sample tables.", "Mark the foreign keys and draw the relationships between Customers, Orders, Order_Items and Products.", "Decide which relationships are one-to-many and which need a linking table."],
    task: "Draw an ER diagram for a store with customers, orders, order_items, products and categories. Mark primary keys, foreign keys and relationship cardinalities. List five business questions the database can answer.",
    reflection: "Which relationship was hardest to model? How does using IDs make the data more reliable?",
    quiz: [
      { question: "What is the main job of a primary key?", options: ["Uniquely identify a row", "Store a chart", "Sort every table", "Repeat a name"], answer: 0, explanation: "A primary key uniquely identifies each record in its table." },
      { question: "Which is a one-to-many relationship?", options: ["One customer can have many orders", "One order must have one product only", "Every row has no key", "A cell contains a list"], answer: 0, explanation: "One customer may be related to several order records." },
      { question: "Why is a schema useful?", options: ["It defines database structure", "It colours charts", "It replaces all data", "It creates passwords"], answer: 0, explanation: "A schema documents tables, columns, types and relationships." },
      { question: "Why can a database work better than a spreadsheet at scale?", options: ["It supports structured querying and concurrent access", "It has no rules", "It stores everything in one cell", "It removes the need for data quality"], answer: 0, explanation: "Databases are designed for structured data, multiple users and reliable querying." },
      { question: "What does an ER diagram show?", options: ["Only chart colours", "Entities and their relationships", "Only monthly totals", "A list of formulas"], answer: 1, explanation: "An ER diagram represents entities, attributes, keys and relationships." }
    ]
  },
  16: {
    title: "SELECT, WHERE, ORDER BY",
    introduction: "The sales manager asks: show every order over ₹5,000 from Hyderabad last month. SQL helps you ask the database for exactly those records.",
    slides: [
      { title: "Choose the data", topics: [
        { heading: "SELECT", explanation: "SELECT names the columns you want returned by a query.", example: "SELECT customer_name, total_amount" },
        { heading: "FROM", explanation: "FROM identifies the table or tables that provide the data.", example: "SELECT order_id FROM orders;" },
        { heading: "Choose only needed columns", explanation: "Requesting only useful columns makes results easier to read and avoids unnecessary data.", example: "Select order_date and total_amount when studying order value." }
      ]},
      { title: "Filter with WHERE", topics: [
        { heading: "Comparison operators", explanation: "WHERE filters rows using comparisons such as =, >, <, >= and <=.", example: "WHERE total_amount > 5000" },
        { heading: "AND, OR and NOT", explanation: "AND requires both conditions, OR accepts either condition, and NOT reverses a condition.", example: "WHERE city = 'Hyderabad' AND total_amount > 5000" },
        { heading: "Use brackets for clarity", explanation: "Parentheses make the intended logic clear when combining AND and OR.", example: "WHERE city='Hyderabad' AND (status='Paid' OR status='Shipped')" }
      ]},
      { title: "Filter lists and ranges", topics: [
        { heading: "IN", explanation: "IN checks whether a value matches any item in a supplied list.", example: "WHERE city IN ('Hyderabad','Pune')" },
        { heading: "BETWEEN", explanation: "BETWEEN checks whether a value falls within an inclusive range.", example: "WHERE total_amount BETWEEN 1000 AND 5000" },
        { heading: "LIKE", explanation: "LIKE searches text patterns. The percent sign matches any number of characters and underscore matches one character.", example: "WHERE customer_name LIKE 'A%' finds names beginning with A." }
      ]},
      { title: "Handle missing values", topics: [
        { heading: "NULL means unknown or missing", explanation: "NULL is not the same as zero or an empty text value. It represents a missing or unknown value.", example: "A delivery_date may be NULL while an order is still pending." },
        { heading: "IS NULL", explanation: "Use IS NULL to find rows where a value is missing.", example: "WHERE delivery_date IS NULL" },
        { heading: "IS NOT NULL", explanation: "Use IS NOT NULL to keep rows that have a value in the column.", example: "WHERE email IS NOT NULL" }
      ]},
      { title: "Sort and limit results", topics: [
        { heading: "ORDER BY", explanation: "ORDER BY sorts the result by one or more columns. ASC is ascending and DESC is descending.", example: "ORDER BY total_amount DESC" },
        { heading: "LIMIT", explanation: "LIMIT returns only the first specified number of rows after filtering and sorting.", example: "ORDER BY total_amount DESC LIMIT 10" },
        { heading: "DISTINCT", explanation: "DISTINCT removes duplicate combinations from the selected result columns.", example: "SELECT DISTINCT city FROM customers;" }
      ]},
      { title: "Write a readable query", topics: [
        { heading: "Column aliases", explanation: "An alias gives a result column a temporary, readable name using AS.", example: "SELECT total_amount AS order_value FROM orders;" },
        { heading: "Clause order", explanation: "A basic query is written SELECT, FROM, WHERE, ORDER BY and LIMIT. Keep clauses in their expected order.", example: "SELECT order_id FROM orders WHERE total_amount > 5000 ORDER BY total_amount DESC LIMIT 5;" },
        { heading: "Check your result", explanation: "Compare the returned rows with the business question and verify filters, date range and sort direction.", example: "Confirm the query returns Hyderabad orders only and the highest value appears first." }
      ]}
    ],
    practice: ["Select order IDs and dates from the orders table.", "Filter orders by amount and city using AND and OR.", "Find missing delivery dates, then sort the largest orders and return the top five."],
    task: "Solve 10 query challenges using customers and orders. Include column selection, comparisons, AND/OR, IN, BETWEEN, LIKE, NULL checks, DISTINCT, ORDER BY and top-N results.",
    reflection: "Which filter condition was easiest to get wrong? How did you verify that the returned rows matched the question?",
    quiz: [
      { question: "Which clause chooses the table?", options: ["FROM", "ORDER BY", "LIMIT", "DISTINCT"], answer: 0, explanation: "FROM identifies the source table or tables." },
      { question: "When is IN useful?", options: ["When checking a value against a list", "When sorting rows", "When checking missing values", "When naming a table"], answer: 0, explanation: "IN is a concise way to match any value in a list." },
      { question: "In a LIKE pattern, what does 'A%' mean?", options: ["Exactly A", "Starts with A", "Ends with A", "Contains no A"], answer: 1, explanation: "The percent wildcard matches any sequence after the A." },
      { question: "How do you find rows where a column is missing?", options: ["= NULL", "IS NULL", "LIKE NULL", "BETWEEN NULL"], answer: 1, explanation: "Use IS NULL; equality comparisons with NULL do not work as expected." },
      { question: "What does ORDER BY total_amount DESC LIMIT 5 do?", options: ["Returns five smallest values", "Returns five largest values", "Returns five random rows", "Deletes five rows"], answer: 1, explanation: "DESC sorts largest to smallest, and LIMIT 5 keeps the first five rows." }
    ]
  },
  17: {
    title: "GROUP BY and HAVING",
    introduction: "The store manager wants to know which product category earns the most. Instead of reading every order row, group the rows and calculate summaries.",
    slides: [
      { title: "Meet aggregate functions", topics: [
        { heading: "COUNT", explanation: "COUNT counts rows or non-NULL values, depending on the expression.", example: "COUNT(*) counts all rows in a group." },
        { heading: "SUM and AVG", explanation: "SUM adds values and AVG calculates their arithmetic mean. NULL values are ignored by these aggregates.", example: "SUM(total_amount) calculates total revenue." },
        { heading: "MIN and MAX", explanation: "MIN returns the smallest value and MAX returns the largest value in the selected group.", example: "MAX(order_date) finds the latest non-NULL order date." }
      ]},
      { title: "Group similar rows", topics: [
        { heading: "GROUP BY", explanation: "GROUP BY places rows with the same grouping value into a group so aggregate functions can summarise them.", example: "GROUP BY category_id" },
        { heading: "One result per group", explanation: "A grouped query returns a summary row for each distinct group combination.", example: "Revenue by category returns one row for each category." },
        { heading: "Select grouped columns", explanation: "A selected column should normally be part of GROUP BY or be used inside an aggregate function.", example: "SELECT category_id, SUM(amount) ... GROUP BY category_id" }
      ]},
      { title: "Filter before and after grouping", topics: [
        { heading: "WHERE", explanation: "WHERE filters individual rows before groups and aggregates are calculated.", example: "WHERE order_date >= DATE '2025-01-01'" },
        { heading: "HAVING", explanation: "HAVING filters groups after aggregate calculations are available.", example: "HAVING SUM(amount) > 100000" },
        { heading: "Choose the correct filter", explanation: "Use WHERE for row-level conditions and HAVING for conditions on group summaries.", example: "Filter paid orders with WHERE, then keep categories above ₹1 lakh with HAVING." }
      ]},
      { title: "Understand COUNT", topics: [
        { heading: "COUNT(*)", explanation: "COUNT(*) counts every row in the group, including rows where some columns are NULL.", example: "Count all order records." },
        { heading: "COUNT(column)", explanation: "COUNT(column) counts only rows where that column is not NULL.", example: "COUNT(delivery_date) counts orders with a recorded delivery date." },
        { heading: "COUNT(DISTINCT column)", explanation: "This counts unique non-NULL values in a column.", example: "COUNT(DISTINCT customer_id) counts customers represented in the result." }
      ]},
      { title: "NULL and grouping", topics: [
        { heading: "Aggregates and NULL", explanation: "Most aggregate functions ignore NULL values. COUNT(*) is different because it counts rows.", example: "AVG(rating) averages only rows with a non-NULL rating." },
        { heading: "NULL group", explanation: "Rows with NULL in a grouping column are grouped together as a NULL group.", example: "Orders with no assigned region can appear in one NULL region group." },
        { heading: "Interpret carefully", explanation: "A count of non-NULL values may be lower than the row count. Explain what each count represents.", example: "100 orders but only 92 non-NULL delivery dates." }
      ]},
      { title: "Logical query order", topics: [
        { heading: "How SQL processes a grouped query", explanation: "A useful logical order is FROM, WHERE, GROUP BY, HAVING, SELECT and ORDER BY.", example: "Rows are filtered before they are grouped." },
        { heading: "Build in stages", explanation: "Start with the source table, add row filters, then grouping and aggregates, and finally group filters and sorting.", example: "First group orders by category, then calculate revenue." },
        { heading: "Validate the summary", explanation: "Compare grouped totals with the overall total and check whether NULL groups or filters explain any differences.", example: "The sum of category revenue should reconcile to the filtered total revenue." }
      ]}
    ],
    practice: ["Count the number of orders per customer.", "Calculate total and average order value per category.", "Use HAVING to keep only categories whose revenue is above ₹1 lakh."],
    task: "Calculate revenue, order count and average order value per category and month. Keep only categories above ₹1 lakh revenue using HAVING. Explain the difference between your row filters and group filters.",
    reflection: "How would you explain WHERE versus HAVING to a colleague? Which COUNT expression matches the question you were asked?",
    quiz: [
      { question: "Which clause filters groups after aggregation?", options: ["WHERE", "HAVING", "FROM", "LIMIT"], answer: 1, explanation: "HAVING applies conditions to grouped results." },
      { question: "What does COUNT(column) count?", options: ["Every row including NULL", "Only non-NULL values in that column", "Only unique values", "Only negative values"], answer: 1, explanation: "COUNT(column) ignores NULL values in that column." },
      { question: "Which statement about GROUP BY is correct?", options: ["It combines rows with matching group values", "It sorts every row alphabetically", "It deletes duplicates from the table", "It changes the source data"], answer: 0, explanation: "GROUP BY forms groups so aggregate functions can summarise them." },
      { question: "How does AVG(amount) treat NULL values?", options: ["Treats NULL as zero", "Ignores NULL values", "Returns every row", "Deletes the group"], answer: 1, explanation: "Aggregate AVG ignores NULL values." },
      { question: "Which is the useful logical order for a grouped query?", options: ["SELECT, FROM, HAVING, WHERE", "FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY", "ORDER BY, SELECT, FROM", "LIMIT, FROM, WHERE"], answer: 1, explanation: "This is the standard logical processing order used to reason about grouped queries." }
    ]
  },
  18: {
    title: "Joins I: INNER and LEFT",
    introduction: "Orders contain customer IDs, but the marketing team needs customer names. A join brings related information together using matching keys.",
    slides: [
      { title: "Why tables are joined", topics: [
        { heading: "Related information lives in separate tables", explanation: "A relational database separates entities to reduce repetition. A query can combine them when a question needs fields from both.", example: "Orders stores customer_id; Customers stores customer_name." },
        { heading: "Join key", explanation: "A join key is the column used to match records between tables. It should represent the same identifier on both sides.", example: "orders.customer_id = customers.customer_id" },
        { heading: "ON condition", explanation: "ON states how rows from the tables should match. Check that the condition uses the correct key columns.", example: "JOIN customers c ON o.customer_id = c.customer_id" }
      ]},
      { title: "INNER JOIN", topics: [
        { heading: "Matching rows only", explanation: "INNER JOIN returns combinations where the join condition matches in both tables.", example: "An order appears with its customer details when the customer ID matches." },
        { heading: "Unmatched rows disappear", explanation: "Rows without a match on either side are not included in an INNER JOIN result.", example: "A customer with no orders does not appear in an orders-to-customers INNER JOIN." },
        { heading: "Use it for matched records", explanation: "Choose INNER JOIN when the question needs records that have a valid match in both tables.", example: "List orders with the customer who placed each order." }
      ]},
      { title: "LEFT JOIN", topics: [
        { heading: "Keep every left-side row", explanation: "LEFT JOIN keeps all rows from the left table and adds matching values from the right table.", example: "Start with Customers LEFT JOIN Orders to keep customers with no orders." },
        { heading: "Unmatched right values become NULL", explanation: "If no right-side row matches, the right-side columns in the result are NULL.", example: "A customer who never ordered has NULL order columns." },
        { heading: "Choose the left table carefully", explanation: "Put the table whose records must all remain on the left side of the join.", example: "To include every customer, start FROM customers." }
      ]},
      { title: "Use aliases", topics: [
        { heading: "Table aliases", explanation: "An alias gives a table a short name within a query. It makes joins easier to read.", example: "FROM orders AS o JOIN customers AS c" },
        { heading: "Qualify column names", explanation: "When tables share column names, prefix a column with its table or alias to avoid ambiguity.", example: "SELECT o.customer_id, c.customer_name" },
        { heading: "Readable join layout", explanation: "Put each table and its ON condition on a separate line when queries become longer.", example: "JOIN customers c ON o.customer_id = c.customer_id" }
      ]},
      { title: "Watch row counts", topics: [
        { heading: "One-to-many joins", explanation: "If one left row matches several right rows, the left-side values repeat in the result.", example: "One customer with five orders appears in five joined rows." },
        { heading: "Row multiplication", explanation: "Joining two tables at the wrong level of detail can multiply rows and inflate totals.", example: "Joining orders to order_items produces one row per item, not one row per order." },
        { heading: "Check the grain", explanation: "Before aggregating, decide what one result row represents and whether the join changes that level.", example: "Use order-level totals carefully after joining to item-level records." }
      ]},
      { title: "Build a useful join", topics: [
        { heading: "Join Orders to Customers", explanation: "Match customer IDs to add names to order records.", example: "SELECT c.customer_name, o.order_date FROM orders o JOIN customers c ON o.customer_id=c.customer_id;" },
        { heading: "Include customers with zero orders", explanation: "Start with Customers and LEFT JOIN Orders so customers without orders remain visible.", example: "SELECT c.customer_id, COUNT(o.order_id) ... GROUP BY c.customer_id" },
        { heading: "Verify the result", explanation: "Check row counts, unmatched records and duplicate keys. Confirm that the join answers the intended question.", example: "Compare the number of distinct order IDs before and after joining." }
      ]}
    ],
    practice: ["Join Orders to Customers using customer_id.", "Compare the result row count for INNER JOIN and LEFT JOIN.", "Count orders per customer while keeping customers with zero orders."],
    task: "Join customers, orders and order_items to list customer name, order date, product and amount. Then count orders per customer, including customers with zero orders. Explain why the row count can increase after joining order_items.",
    reflection: "Which table should be on the left when every customer must appear? What caused any repeated customer names in your result?",
    quiz: [
      { question: "Which join keeps only matching rows?", options: ["LEFT JOIN", "INNER JOIN", "FULL JOIN", "CROSS JOIN"], answer: 1, explanation: "INNER JOIN returns rows that satisfy the match condition in both tables." },
      { question: "Which join keeps every row from the left table?", options: ["INNER JOIN", "LEFT JOIN", "SELF JOIN", "CROSS JOIN"], answer: 1, explanation: "LEFT JOIN preserves all rows from the left-side table." },
      { question: "What is the ON clause used for?", options: ["To define the matching condition", "To rename a database", "To sort the result", "To remove NULL values"], answer: 0, explanation: "ON specifies how rows from the joined tables match." },
      { question: "Why use table aliases?", options: ["To make table references shorter and clearer", "To delete duplicate rows", "To change the data type", "To create a new table"], answer: 0, explanation: "Aliases make queries shorter and help distinguish columns from different tables." },
      { question: "Why might rows multiply after joining Orders to Order_Items?", options: ["An order can have multiple item rows", "SQL always duplicates every row", "The query uses SELECT", "The tables have different names"], answer: 0, explanation: "A one-to-many relationship creates one joined row for each matching item." }
    ]
  },
  19: {
    title: "Joins II and Subqueries",
    introduction: "The business wants to find customers who signed up but never ordered. You will use additional join types and queries inside queries.",
    slides: [
      { title: "More join types", topics: [
        { heading: "RIGHT JOIN", explanation: "RIGHT JOIN keeps every row from the right table and matching rows from the left table. It is often possible to rewrite it as a LEFT JOIN by swapping table order.", example: "A RIGHT JOIN can keep every row from the Customers table when Customers is on the right." },
        { heading: "FULL JOIN", explanation: "FULL OUTER JOIN keeps matched rows and unmatched rows from both tables, filling missing-side columns with NULL.", example: "Compare customer IDs from two systems and keep records found in either system." },
        { heading: "Join choice follows the question", explanation: "Decide which unmatched records matter before choosing a join type.", example: "Use a full join when you need to see records missing from either source." }
      ]},
      { title: "Self joins", topics: [
        { heading: "What is a self join?", explanation: "A self join joins a table to itself using two different aliases.", example: "Employees can be joined to Employees to find each employee's manager." },
        { heading: "Use separate aliases", explanation: "Aliases distinguish the two roles played by the same table.", example: "employees e JOIN employees m ON e.manager_id=m.employee_id" },
        { heading: "Avoid accidental matches", explanation: "Use a clear relationship condition so each row connects to the intended related row.", example: "Match manager_id to employee_id, not employee name to itself." }
      ]},
      { title: "Find records with no match", topics: [
        { heading: "Anti-join idea", explanation: "An anti-join returns rows from one table that have no matching row in another table.", example: "Find customers who have no orders." },
        { heading: "LEFT JOIN with IS NULL", explanation: "Keep the left table, left join the related table, then filter for a NULL right-side key.", example: "LEFT JOIN orders o ... WHERE o.order_id IS NULL" },
        { heading: "Check a non-nullable key", explanation: "Test a right-side key that should always exist on matched records. This makes the no-match test reliable.", example: "Use o.order_id IS NULL after the join." }
      ]},
      { title: "Subqueries in WHERE", topics: [
        { heading: "What is a subquery?", explanation: "A subquery is a query nested inside another SQL statement. It can provide values or a result set to the outer query.", example: "Find products whose price is above the average price." },
        { heading: "IN with a subquery", explanation: "IN checks whether a value appears in the set returned by a subquery.", example: "WHERE customer_id IN (SELECT customer_id FROM orders)" },
        { heading: "EXISTS", explanation: "EXISTS checks whether the subquery returns at least one row. It is often useful for checking related records.", example: "WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.customer_id)" }
      ]},
      { title: "Subqueries and set operations", topics: [
        { heading: "Subquery in FROM", explanation: "A subquery in FROM creates a derived result that the outer query can treat like a table.", example: "SELECT x.customer_id FROM (SELECT customer_id, SUM(amount) spend FROM orders GROUP BY customer_id) x" },
        { heading: "UNION", explanation: "UNION combines compatible result sets and removes duplicate rows. Both queries need the same number of columns with compatible types.", example: "Combine current and archived customer lists." },
        { heading: "UNION ALL", explanation: "UNION ALL combines result sets and keeps duplicates. It can be more efficient when duplicate removal is not required.", example: "Append two monthly transaction extracts while retaining every row." }
      ]},
      { title: "Avoid common traps", topics: [
        { heading: "NOT IN and NULL", explanation: "If a NOT IN subquery returns NULL, the comparison can produce unknown results and unexpectedly return no rows.", example: "Prefer NOT EXISTS for a robust no-related-record check when NULLs may occur." },
        { heading: "Choose IN or EXISTS", explanation: "IN is clear for checking membership in a set. EXISTS is useful for checking whether a related row exists, especially with correlated conditions.", example: "Use EXISTS to find customers with at least one order." },
        { heading: "Test small examples", explanation: "Check subqueries independently and inspect NULL values before relying on the final result.", example: "Run the inner query alone to see whether it returns unexpected NULLs." }
      ]}
    ],
    practice: ["Write a LEFT JOIN anti-join to find customers with no orders.", "Use a subquery to find products priced above the average.", "Compare UNION with UNION ALL using two small result sets."],
    task: "Find customers with no orders, products never sold, and customers whose total spend is above average spend. Use an anti-join for the first two and a subquery for the average-spend comparison.",
    reflection: "When would you choose NOT EXISTS instead of NOT IN? What does UNION remove that UNION ALL keeps?",
    quiz: [
      { question: "What does an anti-join find?", options: ["Rows with no matching record", "Only duplicate rows", "The largest values", "Every possible pair"], answer: 0, explanation: "An anti-join returns records from one side that have no match on the other side." },
      { question: "What does EXISTS test?", options: ["Whether a subquery returns at least one row", "Whether a value is the largest", "Whether a column is sorted", "Whether two tables have the same name"], answer: 0, explanation: "EXISTS is true when its subquery returns at least one row." },
      { question: "What is the difference between UNION and UNION ALL?", options: ["UNION removes duplicate rows; UNION ALL keeps them", "UNION sorts; UNION ALL deletes", "They are always identical", "UNION only works with numbers"], answer: 0, explanation: "UNION removes duplicates, while UNION ALL preserves all rows." },
      { question: "What is a self join?", options: ["Joining a table to itself", "Joining without a condition", "Joining only two databases", "Removing a table"], answer: 0, explanation: "A self join uses the same table twice with different aliases." },
      { question: "Where can a subquery appear?", options: ["Only in ORDER BY", "In places such as WHERE or FROM", "Only in a comment", "Only outside SQL"], answer: 1, explanation: "Subqueries can be used in clauses such as WHERE and FROM, depending on the query." }
    ]
  }
};

export const lessons: Record<number, DailyLesson> = {

  1: {
    title: "What is Data Analysis?",
    introduction: "Zenvo Mart's sales are falling, and the manager wants to know why. Data analysis helps turn raw facts into useful information, insights and decisions.",
    slides: [
      slide("Understand data, information and insight", [
        { heading: "What is data?", explanation: "Data is a collection of raw facts, values or observations. By itself, it may not explain what is happening.", example: "Daily sales values such as 1200, 1500 and 900 are raw data." },
        { heading: "What is information?", explanation: "Information is data organised or summarised so that it becomes easier to understand.", example: "The three daily sales values show total sales of 3600." },
        { heading: "What is an insight?", explanation: "An insight is a meaningful finding that helps explain a situation or suggests an action.", example: "Sales are lowest on Monday, so the store should investigate Monday footfall and promotions." }
      ]),
      slide("Why businesses analyse data", [
        { heading: "Understand performance", explanation: "Businesses measure results to understand whether goals are being achieved.", example: "Compare this month's revenue with last month's revenue." },
        { heading: "Find problems and opportunities", explanation: "Analysis can reveal unusual changes, customer needs and areas that need attention.", example: "A sudden increase in product returns may indicate a quality issue." },
        { heading: "Make evidence-based decisions", explanation: "Good decisions use reliable evidence instead of relying only on assumptions.", example: "Increase stock for products with consistently strong demand." }
      ]),
      slide("The six-step analysis cycle", [
        { heading: "Ask and collect", explanation: "Start with a clear business question, then collect relevant data from suitable sources.", example: "Ask why sales fell and collect order, product and store data." },
        { heading: "Clean and analyse", explanation: "Fix data-quality problems and use calculations or comparisons to find patterns.", example: "Correct missing dates and compare sales by month and region." },
        { heading: "Visualise and decide", explanation: "Communicate findings clearly and recommend an action based on the evidence.", example: "Show a regional sales chart and recommend checking the weakest region." }
      ]),
      slide("Four types of analytics", [
        { heading: "Descriptive analytics", explanation: "Descriptive analytics explains what happened by summarising historical data.", example: "Total sales last month were ₹12 lakh." },
        { heading: "Diagnostic analytics", explanation: "Diagnostic analytics investigates why something happened by comparing factors and patterns.", example: "Sales fell because two high-volume stores had stock shortages." },
        { heading: "Predictive and prescriptive analytics", explanation: "Predictive analytics estimates what may happen; prescriptive analytics suggests what action to take.", example: "Forecast next month's demand and recommend an inventory level." }
      ]),
      slide("Meet the data analyst toolkit", [
        { heading: "Excel and spreadsheets", explanation: "Spreadsheets help organise, clean, calculate and summarise data.", example: "Use SUM, IF and PivotTables to analyse store sales." },
        { heading: "SQL and databases", explanation: "SQL retrieves and summarises data stored in relational databases.", example: "Select all orders from Hyderabad with a value above ₹5000." },
        { heading: "Python and BI tools", explanation: "Python supports repeatable data preparation and analysis; BI tools build interactive reports and dashboards.", example: "Use Python to clean a large file and Power BI to present monthly trends." }
      ]),
      slide("Ask a strong business question", [
        { heading: "Be specific", explanation: "A useful question identifies the measure, group and time period that need investigation.", example: "Which product category had the largest revenue decline in October?" },
        { heading: "Identify the required data", explanation: "List the fields and sources needed to answer the question before collecting data.", example: "You may need order date, category, quantity, price and discount." },
        { heading: "Define the decision", explanation: "Know what decision the analysis should support so the work stays focused.", example: "The result may help decide which category needs a promotion." }
      ])
    ],
    practice: ["Classify five examples as data, information or insight.", "Write one descriptive and one diagnostic question about store sales.", "Match Excel, SQL, Python and Power BI to suitable analyst tasks."],
    task: "Create a one-page analysis brief for Zenvo Mart. State one business problem, write three questions, list the data fields needed, and describe one possible insight and business decision.",
    reflection: "How is an insight different from a number? Which step of the analysis cycle would you find most challenging?",
    quiz: [
      { question: "Which statement is an example of raw data?", options: ["Sales were lower on Monday", "1200, 1500 and 900", "The store needs a promotion", "Monday sales declined because of low footfall"], answer: 1, explanation: "Individual sales values are raw facts before interpretation." },
      { question: "Which analytics type explains why something happened?", options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"], answer: 1, explanation: "Diagnostic analytics investigates causes behind an observed result." },
      { question: "What should an analyst do first?", options: ["Build a dashboard", "Choose chart colours", "Define the business question", "Delete unusual values"], answer: 2, explanation: "A clear question guides data collection and analysis." },
      { question: "Which tool is mainly used to query relational databases?", options: ["SQL", "PowerPoint", "Paint", "Word"], answer: 0, explanation: "SQL is used to retrieve and work with relational database data." },
      { question: "What is an insight?", options: ["Any random number", "A meaningful finding that supports action", "A blank cell", "A file name"], answer: 1, explanation: "An insight interprets evidence in a way that helps a decision." }
    ]
  },
  6: {
    title: "Week 1 Boss Quiz: Spreadsheet Foundations",
    introduction: "You have learned spreadsheet structure, formulas, sorting, filtering and charts. Now use those skills to solve practical business questions for Zenvo Mart.",
    slides: [
      slide("Review spreadsheet structure", [
        { heading: "Rows, columns and cells", explanation: "A row represents a record, a column represents a field, and a cell stores one value.", example: "A sales row contains one order; the Revenue column stores its value." },
        { heading: "Data types", explanation: "Text, numbers, dates and Boolean values must be stored consistently for correct analysis.", example: "Store Order Date as a real date and Quantity as a number." },
        { heading: "Tidy data", explanation: "Keep one variable per column, one record per row and one value per cell.", example: "Keep City and State in separate columns." }
      ]),
      slide("Review formulas and functions", [
        { heading: "Basic calculations", explanation: "Use operators and cell references to calculate values rather than typing results manually.", example: "=B2*C2 calculates quantity multiplied by unit price." },
        { heading: "Common functions", explanation: "SUM, AVERAGE, MIN, MAX, COUNT and COUNTA summarise data.", example: "=SUM(D2:D100) calculates total revenue." },
        { heading: "Logical and conditional functions", explanation: "IF applies a rule; COUNTIF and SUMIF calculate values that meet a condition.", example: '=IF(D2>5000,"High","Normal")' }
      ]),
      slide("Review data exploration", [
        { heading: "Sort", explanation: "Sorting changes the order of records without removing them.", example: "Sort revenue from largest to smallest." },
        { heading: "Filter", explanation: "Filtering displays records that meet selected conditions.", example: "Show only orders from the South region." },
        { heading: "Conditional formatting", explanation: "Conditional formatting highlights values based on rules.", example: "Highlight overdue orders in red." }
      ]),
      slide("Review charts and communication", [
        { heading: "Choose the right chart", explanation: "Use a chart that matches the comparison or pattern you want to communicate.", example: "Use a line chart for monthly revenue trends." },
        { heading: "Label clearly", explanation: "Titles, axis labels and units help people understand a chart correctly.", example: "Title a chart 'Monthly Revenue (₹)'." },
        { heading: "Explain the finding", explanation: "A chart should support a short explanation of what changed and why it matters.", example: "Revenue increased in March, mainly due to higher order volume." }
      ])
    ],
    practice: ["Complete five formula questions using SUM, AVERAGE and IF.", "Sort and filter a sample sales table without deleting records.", "Choose suitable charts for category comparison and monthly trends."],
    task: "Complete a Week 1 revision workbook containing a tidy sales table, five formulas, two filters, one conditional-formatting rule, and two charts. Write three findings from the results.",
    reflection: "Which spreadsheet skill do you now use confidently? Which topic needs another practice session?",
    quiz: [
      { question: "What does one row usually represent in a tidy dataset?", options: ["One record", "One workbook", "One chart", "One formula"], answer: 0, explanation: "Each row should represent one observation or record." },
      { question: "Which reference remains fixed when copied?", options: ["A1", "$A$1", "A1:B2", "A:A"], answer: 1, explanation: "Dollar signs lock both the column and row." },
      { question: "Which function adds values meeting one condition?", options: ["SUMIF", "MAX", "COUNTA", "LEFT"], answer: 0, explanation: "SUMIF adds values that satisfy a specified criterion." },
      { question: "Which chart is best for a monthly trend?", options: ["Line chart", "Pie chart", "Histogram", "Doughnut chart"], answer: 0, explanation: "A line chart makes changes over time easy to see." },
      { question: "What should you do before deleting repeated records?", options: ["Delete all repeated values", "Check whether they are true duplicates", "Remove the headers", "Change every ID"], answer: 1, explanation: "Repeated values may be valid records, so investigate first." }
    ]
  },
  7: {
    title: "Project: Personal Finance Tracker",
    introduction: "Apply your spreadsheet skills to a practical project. Build a personal finance tracker that summarises expenses and helps explain spending patterns.",
    slides: [
      slide("Plan the finance dataset", [
        { heading: "Define the purpose", explanation: "Decide what the tracker should help you understand before creating columns or charts.", example: "Understand monthly spending and identify the largest expense category." },
        { heading: "Choose useful fields", explanation: "Each column should capture one useful detail about an expense.", example: "Date, Category, Description, Payment Method and Amount." },
        { heading: "Use safe sample data", explanation: "You can use fictional values instead of sharing private financial information.", example: "Create sample grocery, travel and utility expenses." }
      ]),
      slide("Prepare and clean the records", [
        { heading: "Consistent dates", explanation: "Store dates as real date values using one consistent interpretation.", example: "Use a consistent day-month-year date format." },
        { heading: "Consistent categories", explanation: "Use standard category names so summaries do not split the same expense into multiple labels.", example: "Use 'Transport' consistently instead of Transport, Travel and transport." },
        { heading: "Check amounts", explanation: "Amounts should be numeric and use the same currency unit.", example: "Store 450 as a number and format it as ₹450." }
      ]),
      slide("Summarise and visualise", [
        { heading: "Category summary", explanation: "Group expenses by category and calculate the total for each group.", example: "Calculate total spending on Food, Travel and Utilities." },
        { heading: "Monthly summary", explanation: "Group expenses by month to understand how spending changes over time.", example: "Compare January spending with February spending." },
        { heading: "Choose useful charts", explanation: "Use charts to communicate the most important comparisons and trends.", example: "Use a bar chart for category totals and a line chart for monthly totals." }
      ]),
      slide("Present an insight", [
        { heading: "KPI cards", explanation: "Display a few important measures prominently so the reader can scan the dashboard quickly.", example: "Total Spend, Average Monthly Spend and Largest Category." },
        { heading: "Write evidence-based findings", explanation: "State what the data shows and support the statement with a value or comparison.", example: "Food accounts for 32% of recorded expenses." },
        { heading: "Recommend an action", explanation: "A useful project ends with a realistic action linked to the evidence.", example: "Review subscription expenses if they have increased for three months." }
      ])
    ],
    practice: ["Create a sample expense table with at least 20 records.", "Use SUMIF to calculate spending by category.", "Create a monthly summary and choose a suitable chart."],
    task: "Build a personal finance tracker with at least 90 sample expense records. Include Date, Category, Description, Payment Method and Amount. Clean the data, create category and monthly summaries, add at least three charts and KPI cards, and write five lines of insight.",
    reflection: "Which category accounts for the largest share of spending? What data-quality check was most important?",
    quiz: [
      { question: "Why should each expense have one row?", options: ["To keep one record per row", "To make the file colourful", "To avoid using dates", "To combine all expenses"], answer: 0, explanation: "One record per row makes filtering and summarising reliable." },
      { question: "Which function can total expenses for one category?", options: ["SUMIF", "LEFT", "PROPER", "COUNTBLANK"], answer: 0, explanation: "SUMIF adds values that meet a category condition." },
      { question: "Which chart is useful for monthly spending trends?", options: ["Line chart", "Scatter chart only", "Radar chart", "Pictograph"], answer: 0, explanation: "A line chart shows how a measure changes over time." },
      { question: "What should you do with inconsistent category labels?", options: ["Standardise them", "Keep every spelling variation", "Delete all categories", "Convert them to dates"], answer: 0, explanation: "Standard labels prevent the same category being split across summaries." },
      { question: "What makes a project insight useful?", options: ["It links evidence to a practical action", "It repeats the title", "It hides the values", "It contains unrelated opinions"], answer: 0, explanation: "A useful insight is supported by data and helps guide a decision." }
    ]
  },
  13: {
    title: "Week 2 Boss Quiz: Data Quality and Dashboards",
    introduction: "Review lookup functions, PivotTables, data cleaning and dashboard design. Use the evidence in each question to choose the most reliable solution.",
    slides: [
      slide("Review lookup functions", [
        { heading: "Lookup purpose", explanation: "Lookup functions retrieve a related value using a matching key.", example: "Find a product name using its Product_ID." },
        { heading: "Exact match", explanation: "Use exact matching when IDs or labels must match precisely.", example: "Look up customer C104 and return the customer name." },
        { heading: "Unmatched records", explanation: "A missing match should be investigated rather than replaced with an invented value.", example: "Check whether Product_ID P900 exists in the product master." }
      ]),
      slide("Review PivotTables", [
        { heading: "Rows and columns", explanation: "Rows and Columns organise categories in a summary.", example: "Put Region in Rows and Month in Columns." },
        { heading: "Values", explanation: "Values contains the measure to summarise using Sum, Count or another aggregation.", example: "Put Revenue in Values and select Sum." },
        { heading: "Filters and slicers", explanation: "Filters and slicers let users focus a summary on selected categories.", example: "Use a Region slicer to focus on Hyderabad." }
      ]),
      slide("Review data quality", [
        { heading: "Completeness and validity", explanation: "Completeness checks required values are present; validity checks values follow allowed rules.", example: "A missing Order_ID is a completeness issue; an invalid date is a validity issue." },
        { heading: "Consistency and uniqueness", explanation: "Consistency checks whether values use the same rules; uniqueness checks for unintended duplicate records.", example: "Standardise city names and investigate repeated order IDs." },
        { heading: "Accuracy", explanation: "Accuracy checks whether values correctly represent the real-world record.", example: "Compare an unusually high order amount with the source invoice." }
      ]),
      slide("Review dashboard design", [
        { heading: "Audience and purpose", explanation: "Choose KPIs and visuals based on the questions the dashboard audience needs to answer.", example: "A store manager may need revenue, orders and returns by store." },
        { heading: "Visual hierarchy", explanation: "Place the most important measures prominently and group related charts together.", example: "Put revenue and order KPIs above the monthly trend." },
        { heading: "Avoid misleading visuals", explanation: "Use clear labels, appropriate scales and relevant chart types.", example: "Start a bar chart at zero when comparing magnitudes." }
      ])
    ],
    practice: ["Complete lookup exercises with exact matches and unmatched IDs.", "Build a PivotTable showing revenue by region and month.", "Audit a sample dataset for completeness, validity, consistency, uniqueness and accuracy."],
    task: "Complete a Week 2 revision workbook. Demonstrate a lookup, a PivotTable, a cleaning log with at least five checks, and a one-screen dashboard with three KPIs and two charts.",
    reflection: "Which data-quality dimension is easiest to overlook? What makes a dashboard useful rather than decorative?",
    quiz: [
      { question: "What should be used as a lookup key when available?", options: ["A stable unique ID", "A chart colour", "A random row position", "A blank cell"], answer: 0, explanation: "A stable unique ID is less likely to change than a descriptive label." },
      { question: "Where should a numeric revenue field go in a PivotTable when you want a total?", options: ["Values", "Report title", "Worksheet tab", "Slicer caption"], answer: 0, explanation: "Place Revenue in Values and summarise it by Sum." },
      { question: "A required customer email is blank. Which quality dimension is affected?", options: ["Completeness", "Uniqueness", "Consistency", "Timeliness"], answer: 0, explanation: "A missing required field is a completeness issue." },
      { question: "Why investigate an outlier before removing it?", options: ["It may be a genuine unusual event", "Every outlier is always wrong", "Outliers are always duplicates", "It makes charts colourful"], answer: 0, explanation: "An unusual value may be valid and important to the business." },
      { question: "What is a slicer used for?", options: ["Interactive filtering", "Deleting rows", "Changing formulas to text", "Creating database keys"], answer: 0, explanation: "Slicers provide visible controls for filtering connected PivotTables or charts." }
    ]
  },
  14: {
    title: "Project: Retail Sales Cleanup and Dashboard",
    introduction: "Three retail stores have submitted sales files with inconsistent dates, labels and unusual values. Clean the records, document your work and build a dashboard for leadership.",
    slides: [
      slide("Understand the business brief", [
        { heading: "Define the questions", explanation: "Decide which business questions the dashboard must answer before cleaning or charting.", example: "Which region and product category generated the most revenue?" },
        { heading: "Protect the raw data", explanation: "Keep an unchanged copy of the source data so every correction can be traced.", example: "Copy the original sheet to a tab named Raw_Data." },
        { heading: "Identify required fields", explanation: "Check that the dataset contains the fields needed for analysis.", example: "Order_ID, Order_Date, Store, Region, Category, Quantity and Revenue." }
      ]),
      slide("Clean and document", [
        { heading: "Investigate duplicates", explanation: "Check whether repeated rows are true duplicate transactions before removing anything.", example: "Compare Order_ID, date, product and quantity." },
        { heading: "Standardise text and dates", explanation: "Make labels and date values consistent so groups and time-based analysis work correctly.", example: "Map 'Hyd' and 'HYD' to 'Hyderabad' after checking the source." },
        { heading: "Review missing values and outliers", explanation: "Flag unusual or missing values, investigate them and record the decision.", example: "Verify an unusually high revenue value against the source invoice." }
      ]),
      slide("Build the retail summaries", [
        { heading: "Revenue by region", explanation: "Summarise revenue by region to compare store performance.", example: "Create a PivotTable with Region in Rows and Revenue in Values." },
        { heading: "Revenue by month", explanation: "Group dates by month to reveal trends and seasonal patterns.", example: "Compare January, February and March revenue." },
        { heading: "Revenue by category", explanation: "Compare product categories to understand which groups contribute most.", example: "Rank Electronics, Grocery and Home categories by revenue." }
      ]),
      slide("Present and review", [
        { heading: "Dashboard layout", explanation: "Arrange KPI cards and charts so the most important information is easy to scan.", example: "Show total revenue, order count and average order value at the top." },
        { heading: "Add slicers", explanation: "Slicers allow leadership to filter connected pivot visuals by region, store or category.", example: "Select one store to review its performance." },
        { heading: "Write recommendations", explanation: "Summarise the most important findings and recommend actions supported by the data.", example: "Investigate a region with falling revenue and high returns." }
      ])
    ],
    practice: ["Create a cleaning log with action, reason and affected row count.", "Build three PivotTables for region, month and category.", "Sketch a dashboard layout with KPI cards, charts and slicers."],
    task: "Use a retail sales dataset from three stores. Preserve the raw data, clean duplicates, dates, text, blanks and outliers, record each action, build PivotTables for revenue by region, month and category, and create a one-screen dashboard with slicers and a short insight note.",
    reflection: "Which cleaning decision required the most investigation? Which dashboard finding would matter most to leadership?",
    quiz: [
      { question: "Why should raw data be preserved?", options: ["To keep an unchanged source for traceability", "To make the workbook larger", "To avoid documenting changes", "To prevent analysis"], answer: 0, explanation: "An unchanged source allows analysts to trace and review cleaning decisions." },
      { question: "What should happen before deleting a duplicate row?", options: ["Verify it is a true duplicate", "Delete every repeated value", "Remove the column heading", "Change the date format"], answer: 0, explanation: "Repeated values may represent valid separate transactions." },
      { question: "Which summary compares revenue by region?", options: ["PivotTable grouped by Region", "A list of file names", "A text box", "A blank worksheet"], answer: 0, explanation: "Grouping by Region and summing Revenue provides the comparison." },
      { question: "What is the purpose of a cleaning log?", options: ["Record actions and reasons", "Store passwords", "Replace the raw data", "Choose chart colours"], answer: 0, explanation: "A cleaning log makes data preparation transparent and repeatable." },
      { question: "What should a final recommendation be based on?", options: ["Evidence from the analysis", "A random guess", "The dashboard background", "An unrelated opinion"], answer: 0, explanation: "Recommendations should connect directly to findings in the data." }
    ]
  },
  20: {
    title: "Week 3 Boss Quiz: SQL and Database Revision",
    introduction: "You have learned database structure, SQL filtering, aggregate functions, grouping and joins. Review the skills needed to answer business questions with relational data.",
    slides: [
      slide("Review database foundations", [
        { heading: "Tables and records", explanation: "A relational database stores structured information in tables made of rows and columns.", example: "An Orders table stores one order per row." },
        { heading: "Primary and foreign keys", explanation: "A primary key uniquely identifies a row. A foreign key references a related row in another table.", example: "Orders.customer_id references Customers.customer_id." },
        { heading: "Relationships", explanation: "Relationships connect records across tables and reduce unnecessary repetition.", example: "One customer can have many orders." }
      ]),
      slide("Review SELECT and WHERE", [
        { heading: "Select columns", explanation: "SELECT chooses the columns returned by a query, and FROM identifies the source table.", example: "SELECT order_id, total_amount FROM orders;" },
        { heading: "Filter rows", explanation: "WHERE keeps only rows that meet a condition.", example: "WHERE total_amount > 5000" },
        { heading: "Sort and limit", explanation: "ORDER BY sorts query results, while LIMIT restricts the number of returned rows.", example: "ORDER BY total_amount DESC LIMIT 10;" }
      ]),
      slide("Review aggregation and grouping", [
        { heading: "Aggregate functions", explanation: "COUNT, SUM, AVG, MIN and MAX summarise values across rows.", example: "SELECT SUM(total_amount) FROM orders;" },
        { heading: "GROUP BY", explanation: "GROUP BY creates a separate summary for each distinct group.", example: "GROUP BY customer_id" },
        { heading: "HAVING", explanation: "HAVING filters grouped results after aggregate calculations.", example: "HAVING SUM(total_amount) > 10000" }
      ]),
      slide("Review joins and subqueries", [
        { heading: "INNER JOIN", explanation: "INNER JOIN returns rows with matching values in both joined tables.", example: "Join orders to customers using customer_id." },
        { heading: "LEFT JOIN", explanation: "LEFT JOIN keeps every row from the left table and adds matching right-table values when available.", example: "List all customers, including customers with no orders." },
        { heading: "Subqueries", explanation: "A subquery is a query nested inside another query and can provide a value or set used by the outer query.", example: "Find products priced above the average product price." }
      ])
    ],
    practice: ["Write SELECT queries with WHERE, IN, BETWEEN and ORDER BY.", "Calculate totals and averages using aggregate functions.", "Compare INNER JOIN and LEFT JOIN results using sample customer and order tables."],
    task: "Complete a SQL revision workbook with at least 12 queries: three SELECT/WHERE queries, three aggregate queries, two GROUP BY/HAVING queries, two JOIN queries and two subqueries. Explain the business question answered by each query.",
    reflection: "Which SQL clause is easiest to confuse with another? How would you verify that a JOIN has not created unintended duplicate rows?",
    quiz: [
      { question: "What does a primary key do?", options: ["Uniquely identifies a row", "Stores a chart", "Sorts every query", "Repeats a customer name"], answer: 0, explanation: "A primary key uniquely identifies each record in a table." },
      { question: "Which clause filters individual rows?", options: ["WHERE", "HAVING", "ORDER BY", "GROUP BY"], answer: 0, explanation: "WHERE filters rows before grouping and aggregation." },
      { question: "Which clause filters grouped results?", options: ["HAVING", "FROM", "SELECT", "LIMIT"], answer: 0, explanation: "HAVING applies conditions to groups, often using aggregate functions." },
      { question: "What does a LEFT JOIN preserve?", options: ["All rows from the left table", "Only matching rows from both tables", "Only rows from the right table", "No rows with NULL values"], answer: 0, explanation: "A LEFT JOIN keeps every left-table row and attaches matches where available." },
      { question: "What is a subquery?", options: ["A query inside another query", "A chart inside a table", "A duplicate database", "A column heading"], answer: 0, explanation: "A subquery is nested within another SQL statement." }
    ]
  },
2: {
    title: "Data Types and Spreadsheet Anatomy",
    introduction:
      "Zenvo Mart has a sales sheet, but its dates, prices and product names are mixed up. Before analysing data, we must understand how it is organised.",
    slides: [
      slide("Understanding a spreadsheet", [
        { heading: "Rows", explanation: "A row runs horizontally. It usually represents one record or observation.", example: "One row can represent one customer order." },
        { heading: "Columns", explanation: "A column runs vertically. It stores one type of information.", example: "A Sales column stores the sales value for each order." },
        { heading: "Cells and ranges", explanation: "A cell is one box in a spreadsheet. A range is a group of selected cells.", example: "B2 is one cell. A2:D10 is a range." }
      ]),
      slide("Types of data", [
        { heading: "Text", explanation: "Text contains names, descriptions or labels. It is not normally used directly in arithmetic.", example: "Customer name: Ravi." },
        { heading: "Numbers", explanation: "Numbers represent quantities and can be used in calculations.", example: "Quantity: 5; Revenue: 2500." },
        { heading: "Dates and Boolean values", explanation: "Dates represent time. Boolean values represent TRUE or FALSE.", example: "Order date: 17-12-2026; Returned: TRUE." }
      ]),
      slide("Structured and unstructured data", [
        { heading: "Structured data", explanation: "Structured data follows a consistent format with rows and columns.", example: "A sales spreadsheet with Order ID, Date and Revenue." },
        { heading: "Unstructured data", explanation: "Unstructured data does not follow a fixed table format.", example: "Customer reviews, emails, photographs and videos." },
        { heading: "Why structure matters", explanation: "Consistent structure makes filtering, sorting and analysis easier.", example: "Store every order date in the same date format." }
      ]),
      slide("Nominal and ordinal data", [
        { heading: "Nominal data", explanation: "Nominal data contains categories with no natural order.", example: "Payment method: Cash, Card or UPI." },
        { heading: "Ordinal data", explanation: "Ordinal data contains categories that have a meaningful order.", example: "Satisfaction: Low, Medium and High." },
        { heading: "Choosing the right treatment", explanation: "Do not calculate averages for category labels. Use counts or meaningful ordered comparisons.", example: "Count how many customers selected each payment method." }
      ]),
      slide("Discrete and continuous data", [
        { heading: "Discrete data", explanation: "Discrete data is countable and usually uses whole numbers.", example: "Number of products sold: 12." },
        { heading: "Continuous data", explanation: "Continuous data can take any value within a range, including decimals.", example: "Product weight: 2.45 kg." },
        { heading: "Why the difference matters", explanation: "The data type affects how values are measured, summarised and displayed.", example: "A product count is different from average delivery time." }
      ]),
      slide("Tidy data and formatting", [
        { heading: "One variable per column", explanation: "Each column should contain one type of information.", example: "Keep City and State in separate columns." },
        { heading: "One observation per row", explanation: "Each row should represent one record.", example: "Do not place two orders in the same row." },
        { heading: "Consistent values", explanation: "Use consistent date, number and category formats.", example: "Do not mix 17-Dec-2026 and 12/17/26 without a clear standard." }
      ])
    ],
    practice: [
      "Open a sample spreadsheet and identify its rows, columns, cells and ranges.",
      "Format the Price column as currency.",
      "Format the Order Date column as a date.",
      "Find a number stored as text and convert it into a real number.",
      "Check whether each row represents one record."
    ],
    task:
      "Create a personal expense spreadsheet with at least 30 rows. Include Date, Category, Description, Payment Method and Amount. Apply correct date and currency formats and keep the data tidy.",
    reflection:
      "Which data type was easiest to recognise? Which formatting problem could create an incorrect analysis?",
    quiz: [
      { question: "What does one row normally represent in a tidy sales table?", options: ["One record", "One field", "One formula", "One chart"], answer: 0, explanation: "A row normally represents one observation or record, such as one order." },
      { question: "Which is an example of nominal data?", options: ["Customer satisfaction level", "Payment method", "Delivery time", "Product weight"], answer: 1, explanation: "Payment methods are categories without a natural order." },
      { question: "Which is continuous data?", options: ["Number of orders", "Number of customers", "Delivery time", "Number of products"], answer: 2, explanation: "Delivery time can take decimal values, so it is continuous." },
      { question: "What is a spreadsheet range?", options: ["A single formula", "A group of cells", "A chart title", "A worksheet name"], answer: 1, explanation: "A range is a selected group of cells, such as A1:C5." },
      { question: "Which practice makes data tidy?", options: ["Multiple values in one cell", "Blank headings", "One variable per column", "Different date formats everywhere"], answer: 2, explanation: "One variable per column makes data easier to analyse." }
    ]
  },

  3: {
    title: "Formulas and Functions",
    introduction:
      "Zenvo Mart has hundreds of sales records. Calculating each total manually takes too long. Formulas and functions help analysts calculate accurately and quickly.",
    slides: [
      slide("Formula fundamentals", [
        { heading: "What is a formula?", explanation: "A formula is an instruction that calculates a result using cell references, values and operators.", example: "=B2*C2 calculates quantity multiplied by price." },
        { heading: "Start with an equals sign", explanation: "Spreadsheet formulas normally begin with =.", example: "=A2+B2 adds the values in two cells." },
        { heading: "Operators", explanation: "Operators tell the spreadsheet what calculation to perform.", example: "+ adds, - subtracts, * multiplies and / divides." }
      ]),
      slide("Cell references", [
        { heading: "Relative reference", explanation: "A relative reference changes when a formula is copied to another cell.", example: "=B2*C2 becomes =B3*C3 when copied down." },
        { heading: "Absolute reference", explanation: "An absolute reference stays fixed when copied. Dollar signs lock the column and row.", example: "=$B$1*A2 keeps B1 fixed." },
        { heading: "Mixed reference", explanation: "A mixed reference locks either the row or the column.", example: "=$B2 locks column B but allows the row to change." }
      ]),
      slide("Basic functions", [
        { heading: "SUM and AVERAGE", explanation: "SUM adds values. AVERAGE calculates their arithmetic mean.", example: "=SUM(C2:C20) and =AVERAGE(C2:C20)." },
        { heading: "MIN and MAX", explanation: "MIN returns the smallest value. MAX returns the largest value.", example: "=MIN(C2:C20) finds the lowest sale." },
        { heading: "COUNT and COUNTA", explanation: "COUNT counts numeric cells. COUNTA counts non-empty cells.", example: "=COUNT(C2:C20) counts numeric sales." }
      ]),
      slide("Logical functions", [
        { heading: "IF", explanation: "IF checks a condition and returns one result when true and another when false.", example: "=IF(C2>5000,\"High\",\"Normal\")." },
        { heading: "AND and OR", explanation: "AND requires every condition to be true. OR requires at least one condition to be true.", example: "=IF(AND(B2>100,C2>5000),\"Review\",\"OK\")." },
        { heading: "Decision-making", explanation: "Logical functions turn business rules into repeatable calculations.", example: "Flag orders above a chosen sales threshold." }
      ]),
      slide("Conditional calculations", [
        { heading: "SUMIF", explanation: "SUMIF adds values that meet one condition.", example: "=SUMIF(A2:A100,\"North\",C2:C100) totals North region sales." },
        { heading: "COUNTIF", explanation: "COUNTIF counts cells that meet one condition.", example: "=COUNTIF(D2:D100,\"Returned\") counts returned orders." },
        { heading: "Criteria", explanation: "A criteria value defines what should be included in the calculation.", example: "Use \">5000\" to check values greater than 5,000." }
      ]),
      slide("Order of operations and accuracy", [
        { heading: "Calculation order", explanation: "Spreadsheets follow mathematical precedence, so multiplication and division happen before addition and subtraction.", example: "=2+3*4 returns 14." },
        { heading: "Use brackets", explanation: "Brackets make the intended calculation order clear.", example: "=(2+3)*4 returns 20." },
        { heading: "Check your results", explanation: "Test formulas on a few known records and check for unexpected blanks or errors.", example: "Compare a calculated order total with a manual calculation." }
      ])
    ],
    practice: [
      "Calculate Revenue as Quantity multiplied by Unit Price.",
      "Use SUM to calculate total revenue.",
      "Use AVERAGE, MIN and MAX on the revenue column.",
      "Use IF to label sales above Rs 5,000 as High.",
      "Use COUNTIF to count returned orders."
    ],
    task:
      "Use a 500-row Zenvo Mart sales sheet. Calculate order revenue, total revenue and average revenue. Use IF to flag orders above Rs 5,000 and COUNTIF to count returned orders.",
    reflection:
      "Which formula saved the most time? What could happen if a copied formula uses the wrong cell reference?",
    quiz: [
      { question: "Which symbol normally starts a spreadsheet formula?", options: ["#", "=", "@", "&"], answer: 1, explanation: "Spreadsheet formulas normally start with an equals sign." },
      { question: "Which reference stays fixed when copied?", options: ["A1", "$A$1", "A$1 only", "A1:B1"], answer: 1, explanation: "The dollar signs lock both the column and row." },
      { question: "Which function adds values?", options: ["COUNT", "SUM", "MIN", "IF"], answer: 1, explanation: "SUM adds the selected numeric values." },
      { question: "Which function counts cells matching a condition?", options: ["SUMIF", "COUNTIF", "AVERAGE", "MAX"], answer: 1, explanation: "COUNTIF counts cells that meet a specified condition." },
      { question: "What does =IF(B2>5000,\"High\",\"Normal\") do?", options: ["Adds B2 and 5000", "Labels B2 based on the condition", "Counts all rows", "Finds the highest value"], answer: 1, explanation: "IF returns High when B2 is greater than 5,000; otherwise it returns Normal." }
    ]
  },

  4: {
    title: "Sort, Filter and Conditional Formatting",
    introduction:
      "Zenvo Mart wants to find its best-selling products and identify unusual sales. Sorting, filtering and formatting make large tables easier to explore.",
    slides: [
      slide("Sorting data", [
        { heading: "Ascending sort", explanation: "Ascending order arranges values from smallest to largest or A to Z.", example: "Sort revenue from lowest to highest." },
        { heading: "Descending sort", explanation: "Descending order arranges values from largest to smallest or Z to A.", example: "Sort revenue to see the largest orders first." },
        { heading: "Sort complete records", explanation: "Always sort the entire table so values remain attached to the correct record.", example: "Do not sort only the Revenue column separately." }
      ]),
      slide("Filtering data", [
        { heading: "What is a filter?", explanation: "A filter temporarily displays only records that meet selected conditions.", example: "Show only orders from the South region." },
        { heading: "Multiple conditions", explanation: "Filters can narrow data using more than one field.", example: "Show South region orders with revenue above Rs 5,000." },
        { heading: "Filtering is not deleting", explanation: "Filtered-out records are hidden from view, not removed from the dataset.", example: "Clear the filter to see every order again." }
      ]),
      slide("Conditional formatting", [
        { heading: "Highlight rules", explanation: "Conditional formatting changes the appearance of cells based on their values.", example: "Highlight sales below Rs 500." },
        { heading: "Data bars", explanation: "Data bars show relative magnitude inside cells.", example: "Longer bars represent higher sales." },
        { heading: "Colour scales and icon sets", explanation: "Colour scales show value differences using colours. Icon sets use symbols to indicate levels.", example: "Green can represent high sales and red low sales." }
      ]),
      slide("Finding important records", [
        { heading: "Top and bottom values", explanation: "Top and bottom rules identify the largest or smallest values.", example: "Highlight the top 10 orders by revenue." },
        { heading: "Duplicates", explanation: "Duplicate highlighting helps identify repeated values that may need investigation.", example: "Find repeated Order IDs." },
        { heading: "Business use", explanation: "Highlighting makes unusual or important records easier to investigate.", example: "Identify unusually high discounts." }
      ]),
      slide("Tables and validation", [
        { heading: "Format as a table", explanation: "Tables provide consistent headers, filters and expanding ranges.", example: "Convert the sales data into a named table." },
        { heading: "Data validation", explanation: "Validation controls what users can enter into a cell.", example: "Allow only North, South, East or West in a Region field." },
        { heading: "Dropdown lists", explanation: "Dropdown lists reduce spelling differences and inconsistent categories.", example: "Select a region from a dropdown instead of typing it." }
      ]),
      slide("Avoiding mistakes", [
        { heading: "Check the selected range", explanation: "Apply sorting and formatting to the intended data range.", example: "Include every row in the sales table." },
        { heading: "Keep headers clear", explanation: "Each column should have one clear heading.", example: "Use Order Date instead of an empty heading." },
        { heading: "Review after changes", explanation: "Check that sorting, filters and rules have not hidden important records.", example: "Clear filters before reporting total row counts." }
      ])
    ],
    practice: [
      "Sort a sales table by revenue from largest to smallest.",
      "Filter the data to show one region.",
      "Apply data bars to the revenue column.",
      "Highlight the top 10 sales values.",
      "Create a dropdown list for the Region column."
    ],
    task:
      "Use the Zenvo Mart sales sheet to find the top and bottom 10 orders, apply revenue data bars and create a Region dropdown containing North, South, East and West.",
    reflection:
      "How can a filter help answer a business question? Why should an analyst avoid sorting only one column?",
    quiz: [
      { question: "What does a filter do?", options: ["Deletes records", "Displays records matching conditions", "Changes every value", "Creates a formula"], answer: 1, explanation: "Filtering hides records that do not match the selected conditions." },
      { question: "What does descending sort do?", options: ["Smallest to largest", "Largest to smallest", "Random order", "Removes duplicates"], answer: 1, explanation: "Descending numeric order puts the largest values first." },
      { question: "What do data bars communicate?", options: ["Relative value size", "Date formats", "Text length only", "Formula errors"], answer: 0, explanation: "Data bars make relative magnitudes easy to compare." },
      { question: "Why use a dropdown list?", options: ["To create charts", "To prevent inconsistent entries", "To delete blanks", "To sort dates"], answer: 1, explanation: "Dropdown lists encourage consistent values such as standard region names." },
      { question: "What should you sort?", options: ["Only the selected revenue column", "The complete table", "Only the header", "Only blank rows"], answer: 1, explanation: "Sorting the complete table keeps every value connected to its correct record." }
    ]
  },

  5: {
    title: "Chart Basics and Data Visualisation",
    introduction:
      "The Zenvo Mart manager does not want to read hundreds of rows. They need clear charts that explain what is happening in the business.",
    slides: [
      slide("Why charts matter", [
        { heading: "Visual communication", explanation: "Charts turn numbers into visual patterns that are easier to understand.", example: "A chart can show monthly revenue trends." },
        { heading: "Choose a question first", explanation: "The business question should determine the chart type.", example: "To compare regions, use a comparison chart." },
        { heading: "Keep it clear", explanation: "A useful chart communicates one main message without unnecessary decoration.", example: "Use a clear title and readable labels." }
      ]),
      slide("Bar and column charts", [
        { heading: "Compare categories", explanation: "Bar and column charts compare values across categories.", example: "Compare sales across product categories." },
        { heading: "Horizontal bars", explanation: "Horizontal bars are useful when category names are long.", example: "Compare revenue across many product names." },
        { heading: "Sort for readability", explanation: "Ordering bars can make the largest and smallest categories easier to identify.", example: "Place the highest-revenue region first." }
      ]),
      slide("Line and scatter charts", [
        { heading: "Line charts", explanation: "Line charts show how a value changes over an ordered sequence, often time.", example: "Track revenue from January to December." },
        { heading: "Scatter charts", explanation: "Scatter charts show the relationship between two numeric variables.", example: "Compare advertising spend with sales revenue." },
        { heading: "Interpret carefully", explanation: "A relationship between two variables does not automatically prove that one caused the other.", example: "Higher advertising and higher sales may be related, but other factors may matter." }
      ]),
      slide("Histograms and part-to-whole charts", [
        { heading: "Histograms", explanation: "Histograms show the distribution of a numeric variable by grouping values into bins.", example: "Show how many orders fall into different revenue ranges." },
        { heading: "Part-to-whole", explanation: "Part-to-whole charts show how categories contribute to a total.", example: "Show each category's share of total revenue." },
        { heading: "Use the right chart", explanation: "A pie or doughnut chart is most useful when there are a small number of clear categories.", example: "Show the revenue share of four regions." }
      ]),
      slide("Chart elements", [
        { heading: "Title and labels", explanation: "A chart title explains its subject. Data labels show values when useful.", example: "Monthly Revenue by Region." },
        { heading: "Axes and scales", explanation: "Axes define what is being measured. A misleading scale can distort comparisons.", example: "Start a bar chart value axis at zero when appropriate." },
        { heading: "Legend", explanation: "A legend explains the meaning of different colours or series.", example: "Use a legend to distinguish regions." }
      ]),
      slide("Avoiding chart junk", [
        { heading: "Remove clutter", explanation: "Unnecessary effects, backgrounds and decorations make charts harder to read.", example: "Avoid 3D effects on a simple bar chart." },
        { heading: "Use colour carefully", explanation: "Use colour to communicate meaningful differences, not as decoration.", example: "Use one accent colour to highlight a key category." },
        { heading: "Write the insight", explanation: "A chart should be accompanied by a clear statement of what the viewer should notice.", example: "North region generated the highest revenue this month." }
      ])
    ],
    practice: [
      "Create a bar chart comparing revenue by region.",
      "Create a line chart showing monthly revenue.",
      "Create a scatter chart comparing discount and revenue.",
      "Create a chart showing category contribution to total revenue.",
      "Add clear titles, labels and legends where needed."
    ],
    task:
      "Create four charts from the Zenvo Mart dataset: revenue by region, monthly revenue trend, revenue by category and discount versus revenue. Write one useful insight under each chart and explain why you chose that chart type.",
    reflection:
      "Which chart best explains a trend? Which chart best compares categories? What makes a chart difficult to understand?",
    quiz: [
      { question: "Which chart is best for comparing sales across regions?", options: ["Bar chart", "Line chart", "Scatter chart", "Histogram"], answer: 0, explanation: "A bar chart compares values across categories such as regions." },
      { question: "Which chart is commonly used for monthly trends?", options: ["Pie chart", "Line chart", "Histogram", "Scatter chart"], answer: 1, explanation: "A line chart shows how a value changes over time." },
      { question: "What does a scatter chart help investigate?", options: ["A relationship between two numeric variables", "Only category totals", "Only date labels", "A list of names"], answer: 0, explanation: "Scatter charts show patterns or relationships between two numeric variables." },
      { question: "What does a histogram show?", options: ["A geographic map", "A numeric distribution", "A customer list", "A monthly sequence only"], answer: 1, explanation: "A histogram groups numeric values into bins to show their distribution." },
      { question: "What is chart junk?", options: ["Useful labels", "Unnecessary visual decoration", "A clear title", "A correct axis"], answer: 1, explanation: "Chart junk is decoration or clutter that distracts from the data." }
    ]
  },

  8: {
    title: "Lookup Functions",
    introduction:
      "Zenvo Mart stores customer information and orders in separate tables. Analysts need to connect these tables to understand who placed each order.",
    slides: [
      slide("Why lookups matter", [
        { heading: "Separate datasets", explanation: "Business information is often stored in different tables.", example: "One table stores customers and another stores orders." },
        { heading: "A lookup key", explanation: "A key is a field used to find matching records between tables.", example: "Customer_ID identifies a customer." },
        { heading: "Unique identifiers", explanation: "A reliable key should identify the correct record without ambiguity.", example: "Customer_ID is safer than matching only customer names." }
      ]),
      slide("VLOOKUP", [
        { heading: "What VLOOKUP does", explanation: "VLOOKUP searches the first column of a table and returns a value from another column in the same row.", example: "=VLOOKUP(A2,Customers!A:D,3,FALSE)." },
        { heading: "Column index", explanation: "The column index tells VLOOKUP which column to return from the selected table range.", example: "3 returns the third column of the selected range." },
        { heading: "Exact match", explanation: "FALSE requests an exact match, which is usually appropriate for IDs.", example: "Use FALSE when looking up a Customer_ID." }
      ]),
      slide("XLOOKUP", [
        { heading: "What XLOOKUP does", explanation: "XLOOKUP searches a lookup range and returns a matching value from a return range.", example: "=XLOOKUP(A2,Customers!A:A,Customers!C:C,\"Not found\")." },
        { heading: "Separate lookup and return ranges", explanation: "XLOOKUP does not require the return column to be to the right of the lookup column.", example: "Search Customer_ID in column A and return City from column C." },
        { heading: "Missing matches", explanation: "You can specify a message for values that do not match.", example: "\"Not found\" can identify missing customer records." }
      ]),
      slide("INDEX and MATCH", [
        { heading: "MATCH", explanation: "MATCH finds the position of a value in a range.", example: "=MATCH(A2,Customers!A:A,0)." },
        { heading: "INDEX", explanation: "INDEX returns a value from a specified position in a range.", example: "=INDEX(Customers!C:C,5) returns the fifth value in that column." },
        { heading: "Combine them", explanation: "INDEX and MATCH can find a value using a flexible lookup pattern.", example: "=INDEX(C:C,MATCH(A2,A:A,0))." }
      ]),
      slide("Approximate and exact matches", [
        { heading: "Exact match", explanation: "An exact match finds the same key value.", example: "Customer_ID 1042 must match Customer_ID 1042." },
        { heading: "Approximate match", explanation: "An approximate match finds a nearby value based on the function's matching rules.", example: "Use a sorted commission-rate table to find a rate band." },
        { heading: "Choose carefully", explanation: "Using the wrong match type can return incorrect records.", example: "Use exact matching for customer IDs." }
      ]),
      slide("Handling lookup errors", [
        { heading: "IFERROR", explanation: "IFERROR returns an alternative result when a formula produces an error.", example: "=IFERROR(XLOOKUP(A2,A:A,C:C),\"Check ID\")." },
        { heading: "Investigate missing IDs", explanation: "A missing match may indicate a missing customer, a typo or an inconsistent ID format.", example: "Compare the unmatched ID against the original customer file." },
        { heading: "Keep an unmatched list", explanation: "Do not silently ignore unmatched records. Record them for investigation.", example: "Create a list of orders with no matching customer." }
      ])
    ],
    practice: [
      "Identify the common key in the Customers and Orders tables.",
      "Use VLOOKUP to return a customer's city.",
      "Use XLOOKUP to return a customer's segment.",
      "Compare exact and approximate matching.",
      "Use IFERROR to display a clear message for missing IDs."
    ],
    task:
      "Merge a 1,000-row Customers table with a 5,000-row Orders table using Customer_ID. Add customer City and Segment to the orders table. Create a separate list of unmatched IDs and investigate why they did not match.",
    reflection:
      "Why is a unique ID usually safer than a customer name? What should an analyst do when a lookup returns no match?",
    quiz: [
      { question: "What is a lookup key?", options: ["A chart title", "A field used to match records", "A formula error", "A worksheet colour"], answer: 1, explanation: "A lookup key connects records between tables." },
      { question: "Which VLOOKUP setting requests an exact match?", options: ["TRUE", "FALSE", "SUM", "MAX"], answer: 1, explanation: "FALSE requests an exact match in VLOOKUP." },
      { question: "Which function can return a value from a range using a lookup range and return range?", options: ["XLOOKUP", "COUNT", "MIN", "AVERAGE"], answer: 0, explanation: "XLOOKUP searches one range and returns the corresponding value from another." },
      { question: "What does MATCH return?", options: ["A chart", "A position in a range", "A total", "A date format"], answer: 1, explanation: "MATCH returns the relative position of a matching value." },
      { question: "What should you do with unmatched customer IDs?", options: ["Delete them immediately", "Ignore them", "Investigate and record them", "Change them randomly"], answer: 2, explanation: "Unmatched records may indicate missing or inconsistent data and should be investigated." }
    ]
  },

  9: {
    title: "Pivot Tables",
    introduction:
      "The Zenvo Mart manager wants revenue by region and month, the top products and average order value. A pivot table can summarise thousands of rows quickly.",
    slides: [
      slide("What is a pivot table?", [
        { heading: "Summarise large datasets", explanation: "A pivot table groups and summarises data without manually writing many formulas.", example: "Summarise 5,000 orders by region." },
        { heading: "Explore different views", explanation: "You can rearrange fields to answer different questions.", example: "Switch from revenue by region to revenue by product." },
        { heading: "Start with clean data", explanation: "A pivot table works best with clear headers and consistent records.", example: "Make sure every order has a date and revenue value." }
      ]),
      slide("Rows and columns", [
        { heading: "Rows area", explanation: "Fields in Rows create the groups listed vertically.", example: "Place Region in Rows to list regions." },
        { heading: "Columns area", explanation: "Fields in Columns create groups across the top.", example: "Place Month in Columns to compare months." },
        { heading: "Cross-tabulation", explanation: "Rows and Columns together create a summary grid.", example: "Compare each region's revenue across months." }
      ]),
      slide("Values and aggregation", [
        { heading: "Values area", explanation: "Values contains the numbers or measures being summarised.", example: "Place Revenue in Values." },
        { heading: "Sum and count", explanation: "A pivot table can sum values or count records.", example: "Sum Revenue to calculate total sales." },
        { heading: "Average", explanation: "Average summarises the typical numeric value in a group.", example: "Average Order Value can be calculated using average order revenue when each row is one order." }
      ]),
      slide("Filters and date grouping", [
        { heading: "Filters area", explanation: "Filters limit the records included in the pivot table.", example: "Show only one sales region." },
        { heading: "Group dates", explanation: "Date fields can often be grouped into months, quarters or years.", example: "Group daily orders by month." },
        { heading: "Check date quality", explanation: "Text that looks like a date may not group correctly.", example: "Convert text dates into real date values before building the pivot." }
      ]),
      slide("Slicers and pivot charts", [
        { heading: "Slicers", explanation: "Slicers provide clickable filters for pivot tables.", example: "Select a region using a slicer." },
        { heading: "Pivot charts", explanation: "Pivot charts visualise pivot table summaries and can respond to connected filters.", example: "Show revenue by region in a column chart." },
        { heading: "Interactive reporting", explanation: "Slicers make reports easier for managers to explore.", example: "A manager can switch between customer segments." }
      ]),
      slide("Refresh and interpret", [
        { heading: "Refresh", explanation: "Refresh a pivot table when its source data changes.", example: "Refresh after adding new orders." },
        { heading: "Check the source range", explanation: "Make sure new records are included in the pivot table's source.", example: "Use an expanding table as the source." },
        { heading: "Explain the result", explanation: "A pivot table is a summary, not the final business insight.", example: "Explain which region grew and what action the manager should consider." }
      ])
    ],
    practice: [
      "Create a pivot table from a sales dataset.",
      "Place Region in Rows and Month in Columns.",
      "Place Revenue in Values and summarise it using Sum.",
      "Create a top-five product summary.",
      "Add two slicers and a pivot chart."
    ],
    task:
      "Build a pivot table showing Revenue by Region and Month. Create a top-five products summary and Average Order Value by Segment. Add two slicers and one pivot chart. Write two business insights from your results.",
    reflection:
      "Which pivot table layout answered your question best? Why should you refresh a pivot table after adding new records?",
    quiz: [
      { question: "What is the main purpose of a pivot table?", options: ["Write emails", "Summarise and explore data", "Create passwords", "Format photographs"], answer: 1, explanation: "Pivot tables quickly group and summarise large datasets." },
      { question: "Where do you place a field to create vertical groups?", options: ["Rows", "Values", "Filters only", "Chart title"], answer: 0, explanation: "The Rows area creates groups listed vertically." },
      { question: "Where should Revenue go to calculate total sales?", options: ["Rows", "Columns", "Values", "Slicer title"], answer: 2, explanation: "Revenue belongs in Values and should be summarised using Sum." },
      { question: "What does a slicer provide?", options: ["A clickable filter", "A formula", "A new database", "A password"], answer: 0, explanation: "Slicers let users interactively filter pivot table data." },
      { question: "Why refresh a pivot table?", options: ["To change the font", "To include updated source data", "To delete all rows", "To rename the workbook"], answer: 1, explanation: "Refreshing updates the pivot summary based on its source data." }
    ]
  },

  10: {
    title: "Data Cleaning I",
    introduction:
      "Zenvo Mart's orders contain duplicate IDs, blank fields and inconsistent text. Before reporting results, an analyst must check and improve data quality.",
    slides: [
      slide("Why data cleaning matters", [
        { heading: "Data quality", explanation: "Data quality describes whether data is suitable, accurate and reliable for its intended use.", example: "An incorrect order date can distort monthly sales." },
        { heading: "Garbage in, garbage out", explanation: "Poor input data can produce misleading summaries and business decisions.", example: "Duplicate orders can overstate revenue." },
        { heading: "Preserve the original", explanation: "Keep an unchanged copy of raw data before cleaning.", example: "Create a Raw Data sheet and a separate Cleaned Data sheet." }
      ]),
      slide("Dimensions of data quality", [
        { heading: "Accuracy", explanation: "Values should correctly represent the real-world information.", example: "An order amount should match the actual transaction." },
        { heading: "Completeness and consistency", explanation: "Required information should be present and values should follow consistent formats.", example: "Every valid order should have an Order_ID." },
        { heading: "Validity and uniqueness", explanation: "Values should follow expected rules, and records that must be unique should not be duplicated.", example: "A date should be a valid date and an Order_ID should not be repeated unexpectedly." }
      ]),
      slide("Finding duplicates", [
        { heading: "What is a duplicate?", explanation: "A duplicate is a repeated record or value that should not occur more than once for the chosen key.", example: "The same Order_ID appears twice." },
        { heading: "Identify before removing", explanation: "Check whether repeated records are genuine duplicates or valid repeated events.", example: "Two orders from the same customer may both be valid." },
        { heading: "Document the action", explanation: "Record what was checked and what was removed or retained.", example: "Note the number of duplicate Order_ID records investigated." }
      ]),
      slide("Cleaning text", [
        { heading: "TRIM", explanation: "TRIM removes extra spaces around text and reduces repeated spaces between words.", example: "=TRIM(A2)." },
        { heading: "CLEAN", explanation: "CLEAN removes many non-printing characters from text.", example: "=CLEAN(A2)." },
        { heading: "Consistent labels", explanation: "Standardise category names so the same category is not split into different groups.", example: "Use one standard value for North rather than North, NORTH and N." }
      ]),
      slide("Blanks and Find and Replace", [
        { heading: "Identify blanks", explanation: "Find empty values in important fields and determine whether they can be recovered.", example: "Check blank Customer_ID values." },
        { heading: "Do not guess missing data", explanation: "Never invent missing values. Use a documented rule or mark the value as unknown.", example: "Ask the source team to confirm a missing order date." },
        { heading: "Find and Replace", explanation: "Find and Replace can correct known inconsistent text values.", example: "Replace a known spelling variation with the approved category name." }
      ]),
      slide("A safe cleaning workflow", [
        { heading: "Profile the raw data", explanation: "Inspect row counts, blanks, duplicates, formats and unusual values before making changes.", example: "Record the original number of rows." },
        { heading: "Clean and document", explanation: "Apply controlled changes and record each cleaning action.", example: "Document trimming spaces and correcting category labels." },
        { heading: "Validate the result", explanation: "Compare the cleaned dataset with the raw data and confirm that important records were not lost.", example: "Check row counts and verify key totals." }
      ])
    ],
    practice: [
      "Make a protected copy of the original dataset.",
      "Identify repeated Order_ID values.",
      "Use TRIM to remove extra spaces.",
      "Use CLEAN to remove non-printing characters where needed.",
      "Find blanks and standardise known category variations."
    ],
    task:
      "Clean a 2,000-row Zenvo Mart orders dataset. Check duplicate Order_ID values, blanks, inconsistent labels and text spaces. Preserve the original data and create a cleaning log that records each action and its result.",
    reflection:
      "Why should raw data be preserved? Which cleaning action could change the meaning of a record if it is applied carelessly?",
    quiz: [
      { question: "Why should an analyst preserve raw data?", options: ["To avoid analysis", "To keep an unchanged reference copy", "To increase duplicates", "To hide mistakes"], answer: 1, explanation: "The raw copy provides a reference for checking and auditing cleaning changes." },
      { question: "What does TRIM do?", options: ["Removes extra spaces", "Adds new rows", "Creates charts", "Calculates totals"], answer: 0, explanation: "TRIM removes extra spaces from text." },
      { question: "What should you do before deleting duplicate records?", options: ["Delete every repeated customer", "Check whether the records are true duplicates", "Change all IDs", "Remove the headers"], answer: 1, explanation: "Repeated values may be valid records, so investigate before removing them." },
      { question: "What is a completeness issue?", options: ["A blank required field", "A colourful chart", "A sorted table", "A correct formula"], answer: 0, explanation: "A missing required value is a completeness problem." },
      { question: "What belongs in a cleaning log?", options: ["Only the analyst's name", "Actions taken and their results", "Unrelated notes", "Passwords"], answer: 1, explanation: "A cleaning log records the changes made and helps others understand the process." }
    ]
  },
  ...lessons11to20,
};

export const bossQuiz = {
  title: "Boss Quiz: Spreadsheet Skills",
  durationMinutes: 20,
  totalQuestions: 15,
  hearts: 3,
  passPercentage: 70,
  maxXP: 150,
  sections: [
    "Data types and spreadsheet structure",
    "Formulas and functions",
    "Sorting, filtering and conditional formatting",
    "Chart selection and visualisation",
    "Practical spreadsheet problem-solving"
  ],
  questions: [
    { question: "Which data type represents a TRUE or FALSE value?", options: ["Text", "Boolean", "Date", "Continuous"], answer: 1, explanation: "Boolean data represents TRUE or FALSE." },
    { question: "What does one row normally represent?", options: ["One record", "One workbook", "One chart", "One formula"], answer: 0, explanation: "A row normally represents one record or observation." },
    { question: "Which reference stays fixed when copied?", options: ["A1", "$A$1", "A1:B2", "A:A"], answer: 1, explanation: "Dollar signs lock both the column and row." },
    { question: "Which function calculates the average?", options: ["SUM", "COUNT", "AVERAGE", "MAX"], answer: 2, explanation: "AVERAGE calculates the arithmetic mean." },
    { question: "Which function counts records matching a condition?", options: ["COUNTIF", "SUM", "MIN", "MAX"], answer: 0, explanation: "COUNTIF counts cells that meet a specified condition." },
    { question: "You need to show only orders from the East region. What should you use?", options: ["Filter", "Delete", "Merge", "Chart title"], answer: 0, explanation: "A filter displays only records that match the selected region." },
    { question: "You want to highlight the largest ten sales values. Which feature is suitable?", options: ["Top 10 conditional formatting", "Spell check", "Find and Replace", "Text wrapping"], answer: 0, explanation: "A Top 10 rule highlights the largest values." },
    { question: "A manager wants to compare revenue across five regions. Which chart is suitable?", options: ["Bar chart", "Histogram", "Scatter chart", "Map of dates"], answer: 0, explanation: "A bar chart compares values across categories." },
    { question: "Which chart is useful for showing monthly revenue trends?", options: ["Line chart", "Pie chart", "Histogram", "Scatter chart"], answer: 0, explanation: "A line chart is commonly used to show changes over time." },
    { question: "A formula returns an unexpected result after copying. What should you inspect first?", options: ["Cell references", "Chart colours", "Worksheet name only", "Font size"], answer: 0, explanation: "Incorrect relative or absolute references are a common cause of copied formula errors." },
    { question: "Which is the best key for connecting customer and order tables?", options: ["Customer_ID", "Customer favourite colour", "Chart title", "Row colour"], answer: 0, explanation: "A stable unique identifier is generally safer than descriptive text." },
    { question: "What should you do when a lookup has no matching ID?", options: ["Investigate the unmatched record", "Invent a matching ID", "Ignore all errors", "Delete the entire table"], answer: 0, explanation: "An unmatched ID may indicate missing or inconsistent data and should be investigated." },
    { question: "In a pivot table, where does a numeric field go when you want to sum it?", options: ["Values", "Chart title", "Worksheet tab", "Header colour"], answer: 0, explanation: "Place the numeric field in Values and select Sum." },
    { question: "What does TRIM help remove?", options: ["Extra spaces", "Duplicate worksheets", "Charts", "Formulas"], answer: 0, explanation: "TRIM removes extra spaces from text." },
    { question: "Put these analysis steps in the correct order: clean, ask, decide, collect, analyse, visualise.", options: ["Ask, Collect, Clean, Analyse, Visualise, Decide", "Collect, Decide, Ask, Clean, Visualise, Analyse", "Clean, Ask, Analyse, Collect, Decide, Visualise", "Visualise, Ask, Decide, Collect, Clean, Analyse"], answer: 0, explanation: "Start with the question, collect and clean data, analyse and visualise it, then make a decision." }
  ]
};

export const projectDay7 = {
  title: "Personal Finance Tracker Dashboard",
  duration: "2–3 hours",
  maxXP: 300,
  story:
    "Zenvo Mart wants analysts to understand how people manage money. Build a dashboard that helps you understand your own spending habits.",
  requirements: [
    "Create a dataset with at least 90 expense records.",
    "Include Date, Category, Description, Payment Method and Amount.",
    "Clean the data types and standardise category names.",
    "Create category and monthly summaries using a pivot table.",
    "Create at least three charts.",
    "Show Total Spend, Savings Rate and Biggest Spending Category as KPI cards.",
    "Write a five-line insight note with one recommended action."
  ],
  steps: [
    { title: "Collect your data", detail: "Prepare at least 90 expense records. Use realistic sample data if you do not want to use personal financial records." },
    { title: "Clean your data", detail: "Check dates, amounts, missing values, duplicates and category consistency." },
    { title: "Summarise spending", detail: "Create pivot tables showing spending by category and by month." },
    { title: "Build the dashboard", detail: "Create three charts and KPI cards for Total Spend, Savings Rate and Biggest Category." },
    { title: "Explain the insight", detail: "Write five lines describing the biggest pattern and one action you recommend." }
  ],
  deliverables: [
    "Excel or Google Sheets workbook",
    "Cleaned dataset with at least 90 records",
    "Category and monthly summaries",
    "Dashboard with three charts and KPI cards",
    "Five-line insight note"
  ],
  rubric: [
    { category: "Correctness", points: 30, description: "Accurate data, calculations and summaries." },
    { category: "Insight", points: 25, description: "Useful observations and practical recommendations." },
    { category: "Clarity and visuals", points: 20, description: "Readable layout, labels and charts." },
    { category: "Process", points: 15, description: "Clean data and documented steps." },
    { category: "Creativity", points: 10, description: "Thoughtful presentation and useful design." }
  ],
  stretchGoal: "Add a monthly budget comparison and highlight categories where spending exceeds the budget.",
  stretchXP: 50
};

export const bossQuiz13 = {
  title: "Boss Quiz + Revision: Week 2",
  week: 2,
  durationMinutes: 20,
  questionCount: 15,
  hearts: 3,
  passPercent: 70,
  unlocksDay: 14,
  maxXP: 150,
  revisionMinutes: 15,
  revision: ["Create flashcards for every missed topic.", "Show a 20-second Dexo recap for each weak topic.", "Retry incorrect questions once."],
  watchOut: "Do not rush. Show an explanation immediately after each answer, not only at the end.",
  questionMix: { singleChoice: 6, scenario: 4, spotTheBug: 2, multiSelect: 1, dragToOrder: 1, matchPairs: 1 },
  difficulty: { easy: 7, medium: 5, hard: 3 },
  topics: ["Lookups", "Pivot tables", "Five data-quality dimensions", "Cleaning steps", "Date handling", "IQR outliers", "Dashboard design"],
  bossFight: "Use a themed boss with a health bar. Correct answers damage the boss; wrong answers cost one heart. Winning unlocks the Day 14 project and awards up to 150 XP."
};

export const projectDay14 = {
  title: "Project: Retail Sales Cleanup and Dashboard",
  week: 2,
  studio: "Project Studio",
  estimatedTime: "2–3 hours; can be split across sessions",
  maxXP: 300,
  businessBrief: "You receive retail sales data from three stores with inconsistent formats. Clean and document the data, then give leadership a one-page dashboard.",
  checklist: [
    "Copy the raw data to a protected sheet.",
    "Clean duplicates, text, dates, blanks and outliers.",
    "Log every cleaning action with row counts.",
    "Build PivotTables for revenue by region, month and category.",
    "Assemble a one-screen dashboard with slicers."
  ],
  deliverables: ["Cleaned workbook", "Cleaning log", "Dashboard sheet"],
  rubric: { correctness: 30, insight: 25, clarityAndVisuals: 20, process: 15, creativity: 10 },
  stretchGoal: "Add a data-quality score before and after cleaning for +50 XP.",
  review: "The model solution unlocks after submission. Self-score using the rubric, then optionally request peer review."
};

export const bossQuiz20 = {
  title: "Boss Quiz + Revision: Week 3",
  week: 3,
  durationMinutes: 20,
  questionCount: 15,
  hearts: 3,
  passPercent: 70,
  unlocksDay: 21,
  maxXP: 150,
  revisionMinutes: 15,
  revision: ["Create flashcards for every missed topic.", "Show a 20-second Dexo recap for each weak topic.", "Retry incorrect questions once."],
  watchOut: "Do not rush. Show an explanation immediately after each answer, not only at the end.",
  questionMix: { singleChoice: 6, scenario: 4, spotTheBug: 2, multiSelect: 1, dragToOrder: 1, matchPairs: 1 },
  difficulty: { easy: 7, medium: 5, hard: 3 },
  topics: ["ER diagrams and keys", "SELECT and WHERE", "Aggregate functions", "GROUP BY versus HAVING", "INNER versus LEFT joins", "Anti-joins", "Subqueries"],
  bossFight: "Use a themed boss with a health bar. Correct answers damage the boss; wrong answers cost one heart. Winning unlocks Day 21 and awards up to 150 XP."
};
