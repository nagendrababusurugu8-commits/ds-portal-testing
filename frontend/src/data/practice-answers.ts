export const practiceAnswers: Record<number, string[]> = {
  1: [
    "Data is a raw fact. Information is organised data. Insight explains what the information means and what action to take.",
    "Descriptive: What was monthly revenue? Diagnostic: Why did revenue fall?",
    "Excel calculates, SQL queries databases, Python automates analysis, and Power BI builds dashboards."
  ],
  2: [
    "Rows are records, columns are fields, cells contain values, and ranges contain groups of cells.",
    "Format the Price column as Currency.",
    "Convert Order Date to a real date and use dd-mmm-yyyy consistently.",
    "=VALUE(B2) converts numeric text into a number.",
    "Each row should represent one expense."
  ],
  3: [
    "=B2*C2 calculates quantity multiplied by unit price.",
    "=SUM(D2:D501) calculates total revenue.",
    "=AVERAGE(D2:D501), =MIN(D2:D501), and =MAX(D2:D501).",
    '=IF(D2>5000,"High","Normal")',
    '=COUNTIF(E2:E501,"Returned")'
  ],
  4: [
    "Sort the complete table by Revenue, Largest to Smallest.",
    "Filter the Region column to show one region.",
    "Apply Conditional Formatting → Data Bars.",
    "Apply Top/Bottom Rules → Top 10 Items.",
    "Create a dropdown list: North, South, East, West."
  ],
  5: [
    "Summarise revenue by region and insert a bar chart.",
    "Summarise revenue by month and insert a line chart.",
    "Use a scatter chart for Discount versus Revenue.",
    "Summarise revenue by category and use a bar chart.",
    "Add a clear title, labelled axes and a legend when needed."
  ],
  6: [
    "Revise data and information, data types, tidy tables, formulas, references, sorting, filtering and charts.",
    "=SUM(C2:C20); =AVERAGE(C2:C20); =IF(D2>5000,'High','Normal').",
    "Sort the full table, filter without deleting records, use bar charts for categories and line charts for monthly trends."
  ],
  7: [
    "Create 90+ expense rows with Date, Category, Description, Payment Method and Amount.",
    '=SUMIF(B2:B91,"Food",E2:E91)',
    "Create monthly totals with a PivotTable or SUMIFS and use a line chart."
  ],
  8: [
    "Customer_ID is the common key in Customers and Orders.",
    "=VLOOKUP(A2,Customers!A:D,3,FALSE) returns City.",
    '=XLOOKUP(A2,Customers!A:A,Customers!D:D,"Not found") returns Segment.',
    "Exact match is suitable for IDs; approximate match is suitable for sorted rate bands.",
    '=IFERROR(XLOOKUP(A2,Customers!A:A,Customers!C:C),"Check ID")'
  ],
  9: [
    "Select the clean dataset and choose Insert → PivotTable.",
    "Put Region in Rows and Month in Columns.",
    "Put Revenue in Values and select Sum.",
    "Put Product in Rows and Sum of Revenue in Values; sort descending and filter Top 5.",
    "Add Region and Segment slicers and insert a connected PivotChart."
  ],
  10: [
    "Duplicate the raw worksheet and clean a separate copy.",
    "Identify repeated Order_ID values with conditional formatting or COUNTIF; verify before deleting.",
    "=TRIM(A2) removes extra spaces.",
    "=CLEAN(A2) removes non-printing characters.",
    "Find blanks and standardise known category variations with a mapping table. Do not guess missing values."
  ],
  11: [
    "Convert text dates using Text to Columns or =DATEVALUE(A2), then format dd-mmm-yyyy.",
    "12/03/2025 is ambiguous across locales; confirm day/month order first.",
    "Use =PROPER(A2) or =UPPER(A2); use a mapping table for spelling variants.",
    "Calculate Q1, Q3 and IQR = Q3-Q1. Flag values below Q1-1.5*IQR or above Q3+1.5*IQR.",
    "Record each cleaning action, affected row count and validation result."
  ],
  12: [
    "Create KPI cards for Total Revenue, Total Orders, Average Order Value and Profit if available.",
    "Add a Region or Category slicer, connect it to the pivot charts and test it.",
    "Use a line chart for monthly revenue and label the units.",
    "Place key KPIs at the top and three relevant charts below.",
    "Document source, refresh date, KPI definitions, date range and exclusions."
  ],
  13: [
    "Revise lookups, PivotTables, data-quality dimensions, cleaning, date handling, IQR and dashboards.",
    "Use exact lookup for IDs; put PivotTable grouping fields in Rows/Columns and measures in Values.",
    "Check completeness, validity, consistency, uniqueness and accuracy.",
    "Confirm date order before conversion and use the 1.5 × IQR rule to flag outliers.",
    "Prioritise clear KPIs, relevant charts, slicers and documented sources."
  ],
  14: [
    "Preserve Raw Data and work in a separate Cleaned Data sheet.",
    "Check duplicates, blanks, text, dates and outliers; log each action and affected row count.",
    "Build PivotTables for revenue by Region, Month and Category.",
    "Create a one-screen dashboard with KPI cards, charts, slicers and an insight note.",
    "Rubric: correctness 30, insight 25, clarity 20, process 15, creativity 10."
  ],
  15: [
    "Primary keys: Customers.Customer_ID, Orders.Order_ID, Products.Product_ID and Categories.Category_ID.",
    "Foreign keys connect Orders to Customers, Order_Items to Orders and Products, and Products to Categories.",
    "Customers-to-Orders, Orders-to-Order_Items and Categories-to-Products are one-to-many.",
    "Order_Items links Orders and Products in a many-to-many relationship.",
    "Ask which customers order most, revenue by category, best-selling products, monthly revenue and customers with no orders."
  ],
  16: [
    "SELECT order_id, order_date FROM orders;",
    "SELECT order_id, city, amount FROM orders WHERE amount > 5000 AND city = 'Hyderabad';",
    "SELECT order_id, order_date, amount FROM orders WHERE delivery_date IS NULL ORDER BY amount DESC LIMIT 5;",
    "Use IN for lists, BETWEEN for ranges, LIKE for patterns, IS NULL for missing values and DISTINCT for unique values.",
    "Test the query and check that the returned columns and rows answer the business question."
  ],
  17: [
    "SELECT customer_id, COUNT(*) AS order_count FROM orders GROUP BY customer_id;",
    "SELECT category, SUM(amount) AS revenue, AVG(amount) AS avg_order_value FROM orders GROUP BY category;",
    "SELECT category, SUM(amount) AS revenue FROM orders GROUP BY category HAVING SUM(amount) > 100000;",
    "WHERE filters rows before grouping; HAVING filters groups after aggregation.",
    "Group by category and month and calculate SUM, COUNT and AVG."
  ],
  18: [
    "SELECT o.order_id,o.order_date,c.customer_name FROM orders o INNER JOIN customers c ON o.customer_id=c.customer_id;",
    "INNER JOIN returns matched rows; LEFT JOIN keeps every left-table row and adds matching details.",
    "Compare COUNT(*) for both joins; counts differ when unmatched records exist.",
    "Use Customers LEFT JOIN Orders and COUNT(o.order_id), grouped by customer, to retain customers with zero orders.",
    "Joining Order_Items can multiply rows because one order can contain multiple products."
  ],
  19: [
    "Use Customers LEFT JOIN Orders and WHERE o.order_id IS NULL to find customers with no orders.",
    "Use Products WHERE NOT EXISTS (SELECT 1 FROM Order_Items WHERE Order_Items.product_id=Products.product_id) to find unsold products.",
    "UNION removes duplicate rows; UNION ALL retains duplicates.",
    "Calculate spend per customer in a subquery, then compare each total with average customer spend.",
    "Check join keys and NULLs; NOT EXISTS is often safer than NOT IN when NULLs may occur."
  ],
  20: [
    "Revise keys, relationships, SELECT, WHERE, IN, BETWEEN, ORDER BY, aggregates, GROUP BY and HAVING.",
    "WHERE filters rows before grouping; HAVING filters groups after aggregation.",
    "INNER JOIN keeps matches; LEFT JOIN preserves all left-side rows.",
    "Use LEFT JOIN with IS NULL or NOT EXISTS for unmatched records; use a subquery for average-spend comparisons.",
    "Complete 12 queries: three SELECT/WHERE, three aggregate, two GROUP BY/HAVING, two JOIN and two subquery examples."
  ]
};
