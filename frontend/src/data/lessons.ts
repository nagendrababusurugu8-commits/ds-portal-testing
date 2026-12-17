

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

export const lessons: Record<number, DailyLesson> = {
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
  }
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
