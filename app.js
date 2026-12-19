(() => {
  "use strict";

  const courses = [
    {
      id: "word", title: "Microsoft Word", fullTitle: "Microsoft Word — Complete Beginner to Advanced Guide", short: "Word", icon: "W",
      description: "Create polished documents, format text, add tables and images, and prepare professional work with confidence.",
      color: "#4387e2", dark: "#285db1", tint: "#f0f6ff", border: "#e2edff", shadow: "#4387e233", level: "Beginner friendly",
      modules: [
        ["Getting started with Word", "What is Microsoft Word?", "Uses and applications of MS Word", "Understanding the Word interface", "Ribbon, tabs, groups, and commands", "Creating a new document", "Opening and saving documents", "Save As and different file formats", "Understanding DOCX and PDF files"],
        ["Text editing and formatting", "Typing and editing text", "Copy, cut, and paste", "Font styles, sizes, and colours", "Bold, italic, and underline", "Text alignment", "Line and paragraph spacing", "Bullets and numbering", "Find and Replace", "Format Painter", "Page borders and background colours"],
        ["Set up your pages", "Page margins", "Page orientation", "Page size", "Page breaks", "Columns", "Watermarks", "Page borders", "Page colour"],
        ["Tables that make sense", "Creating tables", "Adding and deleting rows and columns", "Merging and splitting cells", "Table borders and shading", "Adjusting row height and column width", "Creating a student marks table", "Creating a timetable"],
        ["Pictures and illustrations", "Inserting pictures", "Resizing and cropping pictures", "Text wrapping around images", "Shapes", "SmartArt", "Icons", "Creating diagrams", "Creating flowcharts with shapes and connectors"],
        ["Headers, footers, and page numbers", "Creating headers", "Creating footers", "Adding page numbers", "Different first-page headers", "Adding dates and document information"],
        ["Mail merge", "What is Mail Merge?", "Creating the main document", "Preparing recipient data in Excel", "Connecting the data source", "Inserting merge fields", "Previewing results", "Completing the mail merge"],
        ["Advanced Word features", "Table of Contents", "Footnotes and Endnotes", "References and citations", "Hyperlinks", "Track Changes", "Comments", "Spelling and Grammar", "Document protection", "Creating professional resumes", "Creating certificates and official letters"],
        ["Word shortcut keys", "Everyday Word shortcut keys", "Editing and formatting shortcuts", "Navigation and review shortcuts"],
        ["Practical Word projects", "Create a professional resume", "Create a college assignment", "Create a student timetable", "Create an invitation letter", "Create a certificate", "Create a project report with a table of contents"]
      ]
    },
    {
      id: "excel", title: "Microsoft Excel", fullTitle: "Microsoft Excel — Complete Beginner to Advanced Guide", short: "Excel", icon: "X",
      description: "Build useful spreadsheets, write formulas, organise information, and turn numbers into clear charts and insights.",
      color: "#26a16d", dark: "#16784f", tint: "#edf9f3", border: "#dff1e7", shadow: "#26a16d33", level: "Beginner friendly",
      modules: [
        ["Excel fundamentals", "What is Microsoft Excel?", "Uses of Excel", "Understanding the Excel interface", "Workbook and worksheet", "Rows and columns", "Cells and cell references", "Creating a new workbook", "Saving and opening Excel files", "Entering and editing data"],
        ["Make data easy to read", "Font formatting", "Cell colours", "Borders", "Number formatting", "Date and time formatting", "Currency formatting", "Merging cells", "Wrap Text", "Conditional Formatting", "Adjusting row height and column width"],
        ["Formulas and functions", "Introduction to formulas", "Addition, subtraction, multiplication, and division", "SUM", "AVERAGE", "MIN and MAX", "COUNT and COUNTA", "IF function", "SUMIF", "COUNTIF", "VLOOKUP", "XLOOKUP", "CONCAT and TEXTJOIN"],
        ["Organise and manage data", "Sorting data", "Filtering data", "Removing duplicates", "Data validation", "Creating dropdown lists", "Freeze Panes", "Find and Replace", "Excel Tables"],
        ["Charts and graphs", "Creating bar charts", "Creating column charts", "Creating pie charts", "Creating line graphs", "Creating area charts", "Editing chart titles", "Adding data labels", "Changing chart styles", "Creating a student performance graph", "Creating a monthly expense chart"],
        ["Explore your data", "Introduction to Pivot Tables", "Creating Pivot Tables", "Using Pivot Charts", "What-if analysis", "Goal Seek", "Basic data dashboards"],
        ["Excel shortcut keys", "Copy, cut, paste, and undo", "Save, select all, and find", "Format Cells and edit cells", "AutoSum and navigate data regions"],
        ["Practical Excel projects", "Student marksheet with automatic total and average", "Attendance management sheet", "Monthly household budget", "Employee salary calculation", "Student performance analysis", "Sales report with charts", "Personal expense tracker", "Interactive dashboard"]
      ]
    },
    {
      id: "powerpoint", title: "Microsoft PowerPoint", fullTitle: "Microsoft PowerPoint — Complete Beginner to Advanced Guide", short: "PowerPoint", icon: "P",
      description: "Create engaging presentations with clear slides, thoughtful design, helpful visuals, and confident delivery.",
      color: "#e87543", dark: "#c75a2d", tint: "#fff4ed", border: "#f8e6d9", shadow: "#e8754333", level: "Beginner friendly",
      modules: [
        ["Start with PowerPoint", "What is PowerPoint?", "Uses of PowerPoint", "Understanding the interface", "Slides and layouts", "Creating a presentation", "Saving and opening presentations", "Different presentation file formats"],
        ["Create and arrange slides", "Creating new slides", "Different slide layouts", "Adding and editing text", "Text formatting", "Changing slide backgrounds", "Applying themes", "Using templates", "Rearranging slides", "Duplicating and deleting slides"],
        ["Pictures and graphics", "Inserting images", "Resizing and cropping images", "Adding shapes", "SmartArt graphics", "Icons", "Creating flowcharts", "Adding tables", "Inserting charts", "Adding audio and video"],
        ["Animations and transitions", "What are animations?", "Entrance animations", "Emphasis animations", "Exit animations", "Motion paths", "Animation Pane", "Slide transitions", "Transition duration", "Applying transitions to all slides"],
        ["Features for confident presenting", "Hyperlinks", "Action buttons", "Slide Master", "Speaker notes", "Presenter View", "Slide numbering", "Recording presentations", "Exporting slides to PDF", "Printing presentation handouts"],
        ["Presentation skills", "How to create attractive slides", "Choosing suitable colours", "Selecting readable fonts", "Using images effectively", "Avoiding overcrowded slides", "Organising information", "Presenting confidently"],
        ["Practical PowerPoint projects", "College introduction presentation", "Environmental awareness presentation", "Science and technology presentation", "Business proposal presentation", "Personal portfolio presentation", "Educational presentation about artificial intelligence"]
      ]
    }
  ];

  const stateKey = "officemaster-learning-v1";
  const initialState = { completed: [], bookmarks: [], quizPasses: [], lastLesson: null, displayName: "" };
  let state = readState();
  let activeCourse = null;
  let activeLessonIndex = 0;
  let activeView = "home";
  let toastTimer;

  function readState() {
    try { return { ...initialState, ...JSON.parse(localStorage.getItem(stateKey) || "{}") }; }
    catch (error) { console.warn("Could not read saved OfficeMaster progress.", error); return { ...initialState }; }
  }
  function saveState() {
    try { localStorage.setItem(stateKey, JSON.stringify(state)); }
    catch (error) { showToast("Your browser could not save this change. Check available storage."); console.error("Could not save OfficeMaster progress.", error); }
    renderCourseGrid();
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function flatLessons(course) {
    return course.modules.flatMap((module, moduleIndex) => module.slice(1).map((title, lessonIndex) => ({
      course, moduleTitle: module[0], moduleIndex, lessonIndex,
      index: course.modules.slice(0, moduleIndex).reduce((sum, item) => sum + item.length - 1, 0) + lessonIndex,
      title, id: `${course.id}-${moduleIndex}-${lessonIndex}`
    })));
  }
  function totalLessons(course) { return flatLessons(course).length; }
  function completedFor(course) { return flatLessons(course).filter(lesson => state.completed.includes(lesson.id)).length; }
  function progressFor(course) { return Math.round(completedFor(course) / totalLessons(course) * 100); }

  function renderCourseGrid() {
    const root = document.getElementById("course-grid");
    if (!root) return;
    root.innerHTML = courses.map(course => `<article class="course-card ${course.id}">
      <div class="course-card-top"><span class="app-icon">${course.icon}</span><span class="course-level">${course.level}</span></div>
      <h3>${course.title}</h3><p>${course.description}</p>
      <div class="course-card-footer"><span class="lesson-count">${totalLessons(course)} short lessons${completedFor(course) ? ` · ${progressFor(course)}% complete` : ""}</span>
        <button class="course-start" data-open-course="${course.id}">START LEARNING <span>→</span></button></div>
    </article>`).join("");
  }

  function classify(title, course, lesson) {
    const t = title.toLowerCase();
    if (/shortcut|keys/.test(t) || (course.id === "excel" && lesson.moduleIndex === 6)) return "shortcut";
    if (/project|resume|assignment|timetable|invitation|certificate|report|budget|salary|tracker|dashboard|marksheet|attendance|proposal|portfolio|awareness|introduction presentation|science and technology|artificial intelligence/.test(t)) return "project";
    if (/formula|function|sum|average|min and max|count|if function|sumif|countif|lookup|concat|textjoin|multiplication|division/.test(t)) return "formula";
    if (/chart|graph|pivot|goal seek|what-if|data dashboard/.test(t)) return "chart";
    if (/image|picture|smartart|icon|shape|diagram|flowchart|audio|video/.test(t)) return "visual";
    if (/table|row|column|cell|merge|split|borders and shading|borders$/.test(t)) return "table";
    if (/mail merge|recipient|merge field|previewing results/.test(t)) return "mail";
    if (/page|margin|orientation|size|column|watermark|header|footer|numbering|slide master|layout|background|theme|template|transition|animation/.test(t)) return "layout";
    if (/sort|filter|duplicate|validation|dropdown|freeze|find and replace|excel tables|formatting|colour|font|spacing|alignment|bullets|numbering|bold|italic|underline|format painter|text|typing|editing|copy|cut|paste/.test(t)) return "format";
    if (/citation|footnote|endnote|reference|hyperlink|track changes|comment|spelling|grammar|protect/.test(t)) return "review";
    if (/save|open|new document|workbook|worksheet|file format|docx|pdf|interface|ribbon|tabs|groups|commands|rows and columns|cell reference|slides and layouts/.test(t)) return "basics";
    return "basics";
  }

  function lessonDetails(lesson) {
    const { course, title } = lesson;
    const app = course.short;
    const type = classify(title, course, lesson);
    const map = {
      basics: {
        location: course.id === "word" ? "File, Home, and the ribbon at the top of Word" : course.id === "excel" ? "The ribbon, name box, formula bar, and worksheet grid" : "The ribbon, slide pane, and slide canvas",
        reason: "A familiar starting point makes the rest of the app much easier to learn. Take a moment to notice the controls before you begin.",
        steps: ["Open the app and start with a blank file or the file you are practising with.", "Look for the feature named in this lesson on the ribbon or File menu. Hover over a button to read its tooltip.", "Try the feature on a small sample, then save your work so you can return to it."],
        example: `Open a blank ${app} file and make a tiny practice item. For example, type “My first ${app} practice” and try the control you just learned.`,
        output: `A saved ${app} practice file with the new feature used once.`,
        tip: "Ribbon names and button locations can differ slightly between Microsoft 365, older desktop versions, and the web app. Use the search box at the top of Office if a menu looks different.",
        mistake: "Do not worry if your screen is not identical to a lesson. Check that you opened the right app and look for the feature name using Office search."
      },
      format: {
        location: course.id === "word" ? "Home tab, especially the Font and Paragraph groups" : course.id === "excel" ? "Home tab, in Font, Alignment, and Number groups" : "Home tab, in Font and Paragraph groups",
        reason: "Good formatting helps people scan and understand your work. Use it to give headings, important values, and related information a consistent appearance.",
        steps: ["Select the text, cells, or object you want to change. Selecting first tells Office exactly what to format.", "On the Home tab, choose the named control. Use a small, consistent set of styles.", "Click elsewhere to check the result, then save. Undo with Ctrl+Z if the change is not what you expected."],
        example: `Make the title in your ${app} practice file stand out, then use the same style for other headings so the document or sheet feels consistent.`,
        output: "A clearer, more readable file where the important information is easy to spot.",
        tip: "Apply formatting consistently. A few useful styles are easier to read than many different colours, sizes, and effects.",
        mistake: "Do not format before selecting the right text, cells, or object. If nothing changes, reselect the item and try again."
      },
      formula: {
        location: "Select a cell and type in the formula bar or directly into the cell. Excel formulas begin with =.",
        reason: "A formula performs a calculation for you. When the source numbers change, Excel can update the result automatically, which saves time and reduces arithmetic errors.",
        steps: ["Enter clear labels in one column and sample numbers in the next.", "Select an empty result cell and type the formula, beginning with =. Use cell references such as B2 instead of typing the value itself.", "Press Enter and check the result. Change one input value to confirm the calculation updates."],
        example: "If B2 contains 12 and B3 contains 8, type =SUM(B2:B3) in B4. The expected result is 20. The colon means “include every cell from B2 through B3.”",
        output: "A worksheet that calculates a result from your data and updates it when the inputs change.",
        tip: "Check that the cell references point to the intended values. Excel usually shows an error when a formula has a missing parenthesis or an invalid cell reference.",
        mistake: "Typing a formula without the initial = makes Excel treat it as ordinary text. Start with = and press Enter to calculate."
      },
      chart: {
        location: course.id === "powerpoint" ? "Insert tab, then choose a chart or graph type" : "Select your data, then choose a chart from the Insert tab",
        reason: "A chart makes a pattern easier to see than a list of numbers. Choose a chart that suits the comparison you want people to notice.",
        steps: ["Put clear labels beside a small set of values. Select both the labels and the numbers.", "Choose Insert, then pick a chart type. Use columns or bars to compare categories, lines to show change over time, and pie charts only for parts of one whole.", "Add a short, descriptive title and check that every label is readable."],
        example: "List three subjects and a student's marks, select both columns, and insert a column chart. The chart should make the highest mark easy to identify.",
        output: "A labelled chart that communicates the data clearly without needing a long explanation.",
        tip: "Keep charts simple and give them a meaningful title. In Excel, the chart updates when the selected source data changes.",
        mistake: "Selecting only the numbers can leave a chart without useful category labels. Include the headings when selecting data."
      },
      visual: {
        location: "Insert tab, then choose Pictures, Shapes, Icons, SmartArt, or the relevant visual tool",
        reason: "A well-chosen visual can explain an idea faster than a paragraph. Keep it relevant and make sure it supports, rather than distracts from, your message.",
        steps: ["Place the cursor or select the slide where you want the visual to appear.", "Choose Insert and pick the right visual type. Select a picture from your device or create a shape or diagram.", "Resize using a corner handle to keep its proportions. Add a short caption or alternative text when it improves understanding."],
        example: `Add one relevant picture or simple shape to your ${app} practice file. Position it beside the instructions it helps explain.`,
        output: "A relevant, correctly sized visual placed beside the content it supports.",
        tip: "Use clear, appropriately licensed images. Keep a backup copy of important source images with your project.",
        mistake: "Dragging a side handle can stretch a picture. Use a corner handle and check how the page or slide looks at normal size."
      },
      table: {
        location: course.id === "excel" ? "The worksheet grid; use the Insert tab to format a range as an Excel Table" : "Insert tab, then Table; table design tools appear when the table is selected",
        reason: "Tables arrange related information into rows and columns. Clear headings make a list easier to read, compare, and update.",
        steps: ["Decide what each column will contain and type a short heading for each one.", "Insert a table or select the worksheet range that contains your information.", "Add a few rows of sample data. Adjust column widths, check the headings, and save your work."],
        example: "Create a student marks table with columns for Name, English, Maths, and Total. Add two sample students and make sure every value sits under the correct heading.",
        output: "A neat table with clear headings and information arranged consistently.",
        tip: "Keep one type of information in each column. Use simple, specific headings so other people can understand the table.",
        mistake: "A blank first row makes the table harder to sort and understand. Add a heading to every column."
      },
      mail: {
        location: "Mailings tab, in the Start Mail Merge and Write & Insert Fields groups",
        reason: "Mail merge combines one reusable document with a list of people. It is useful for sending personalised letters without typing each one from scratch.",
        steps: ["Write the main letter and leave clear spaces for personal details.", "Prepare recipient data in a spreadsheet with one heading per column, such as FirstName and Address. Save and close the data file.", "In Word, choose Mailings, select the recipients, insert matching merge fields, and use Preview Results. Finish the merge only after checking a few records."],
        example: "Create an invitation letter for a college event. Keep the date and venue in the main letter, then insert a name field so every recipient gets a personalised greeting.",
        output: "A set of personalised invitation letters created from one template and a clean recipient list.",
        tip: "Use simple column names and check spelling, blank fields, and addresses in your data before merging.",
        mistake: "Do not put multiple pieces of information in one spreadsheet column. A separate column for each merge field makes matching reliable."
      },
      project: {
        location: course.id === "word" ? "Start in a blank document; use Home, Insert, and Layout as needed" : course.id === "excel" ? "Start in a blank workbook; use the worksheet grid and Insert tab" : "Start with a blank presentation or a simple theme",
        reason: "A small project brings several lessons together and gives you something practical to use. Work in a simple order: plan, create, check, and save.",
        steps: ["Write down who the project is for and what they need to understand or do.", "Create the basic structure first: sections for a document, labelled columns for a spreadsheet, or a simple outline for slides.", "Add the details and formatting, review your work, and save a copy with a clear file name."],
        example: `Use the steps in this lesson to begin “${title}”. Start with the title and basic structure; add details only after the layout feels clear.`,
        output: `A first, editable draft of ${title.toLowerCase()} that you can improve and reuse.`,
        tip: "Save a separate practice copy before making a big change. Keep the content clear first and add decoration only when it helps.",
        mistake: "Trying to perfect every detail before the structure is finished can slow you down. Make a simple first draft, then review it."
      },
      shortcut: {
        location: "Use the keyboard while the document, worksheet, or slide is active",
        reason: "Keyboard shortcuts help you repeat common tasks quickly. They are optional: menus and ribbon buttons still work if you prefer them.",
        steps: ["Click the text, cell, or object you want to work with.", "Press the shortcut keys together. For example, hold Ctrl and tap S to save on Windows.", "Check that the action worked. On Mac, many Ctrl shortcuts use Command (⌘) instead; some shortcuts vary by app and version."],
        example: "In a practice file, type a short heading, select it, and press Ctrl+B to make it bold. Press Ctrl+B again to turn bold off.",
        output: "A faster way to complete common editing actions without leaving the keyboard.",
        tip: "Learn just one or two shortcuts at a time. Ctrl+Z undoes a recent action in the Windows desktop apps.",
        mistake: "The same key combination can do different things in different apps. Check which app is active before using a shortcut.",
        shortcuts: course.id === "word" ? [
          ["Ctrl + N", "New document", "Open a blank document."], ["Ctrl + S", "Save", "Save your latest changes."],
          ["Ctrl + B", "Bold", "Emphasise selected text."], ["Ctrl + I", "Italic", "Italicise selected text."],
          ["Ctrl + U", "Underline", "Underline selected text."], ["Ctrl + P", "Print", "Open print options."],
          ["Ctrl + H", "Find and replace", "Replace a repeated word."], ["Ctrl + Z", "Undo", "Reverse your last action."]
        ] : [
          ["Ctrl + C", "Copy", "Copy selected cells."], ["Ctrl + V", "Paste", "Paste copied cells."],
          ["Ctrl + X", "Cut", "Move selected cells."], ["Ctrl + Z", "Undo", "Reverse your last action."],
          ["Ctrl + S", "Save", "Save your workbook."], ["Ctrl + A", "Select all", "Select the current data area or sheet."],
          ["Ctrl + F", "Find", "Search for a value."], ["Ctrl + H", "Replace", "Replace matching values."],
          ["Ctrl + 1", "Format Cells", "Open number and cell formatting."], ["F2", "Edit active cell", "Edit the selected cell."],
          ["Alt + =", "AutoSum", "Insert a SUM formula."], ["Ctrl + Arrow", "Navigate data", "Jump to the edge of a data region."]
        ]
      },
      review: {
        location: "Review tab for checking and collaboration; Insert tab for notes and hyperlinks",
        reason: "Review tools help you improve accuracy, collaborate on edits, and make supporting information easy to find.",
        steps: ["Open the relevant document or presentation and save a copy before making major review changes.", "On the Review tab, choose the tool you need and follow its prompts. Turn on tracking before collaborative edits if you need to see who changed what.", "Read each suggestion or comment carefully, make a decision, then save the final version."],
        example: "Ask a classmate to review a practice assignment. Add a comment beside one unclear sentence and use a tracked edit to suggest a clearer version.",
        output: "A reviewed file with visible suggestions or supporting information, ready for a final check.",
        tip: "Comments and tracked edits are not the same as final text. Review and accept or reject proposed changes before sharing a finished copy.",
        mistake: "Do not assume that closing a comment accepts a tracked change. Check the review controls and the document text separately."
      }
    };
    const item = map[type] || map.basics;
    const difficulty = lesson.moduleIndex < 2 ? "Beginner" : lesson.moduleIndex < 6 ? "Intermediate" : "Advanced";
    const formula = type === "formula" && course.id === "excel" ? formulaReference(title) : null;
    const projectPlan = course.id === "powerpoint" && type === "project" ? presentationPlan(title) : null;
    let shortcuts = item.shortcuts;
    if (course.id === "excel" && type === "shortcut") {
      const start = title.startsWith("Copy") ? 0 : title.startsWith("Save") ? 4 : title.startsWith("Format") ? 8 : 10;
      shortcuts = shortcuts.slice(start, start + (start === 0 ? 4 : start === 4 ? 4 : 2));
    } else if (course.id === "word" && type === "shortcut") {
      if (title.startsWith("Editing")) shortcuts = shortcuts.slice(2, 5);
      else if (title.startsWith("Navigation")) shortcuts = shortcuts.slice(5);
    }
    return { ...item, difficulty, type, formula, shortcuts, projectPlan };
  }

  function formulaReference(title) {
    const formulas = {
      "Introduction to formulas": ["=B2+B3", "If B2 is 12 and B3 is 8, type =B2+B3.", "20"],
      "Addition, subtraction, multiplication, and division": ["=B2+B3, =B2-B3, =B2*B3, =B2/B3", "With B2 = 12 and B3 = 4, the four results are 16, 8, 48, and 3.", "16 · 8 · 48 · 3"],
      "SUM": ["=SUM(number1, [number2], …)", "If B2:B4 contain 10, 15, and 20, =SUM(B2:B4) adds them.", "45"],
      "AVERAGE": ["=AVERAGE(number1, [number2], …)", "If B2:B4 contain 70, 80, and 90, =AVERAGE(B2:B4) finds their mean.", "80"],
      "MIN and MAX": ["=MIN(range)  ·  =MAX(range)", "If B2:B4 contain 12, 35, and 20, use both formulas on B2:B4.", "12 · 35"],
      "COUNT and COUNTA": ["=COUNT(range)  ·  =COUNTA(range)", "If A2:A5 contain 10, 20, a blank, and “Done”, COUNT finds numbers and COUNTA finds non-empty cells.", "2 · 3"],
      "IF function": ["=IF(logical_test, value_if_true, value_if_false)", "If B2 contains 74, =IF(B2>=50,\"Pass\",\"Try again\") checks whether the mark is at least 50.", "Pass"],
      "SUMIF": ["=SUMIF(criteria_range, criteria, [sum_range])", "If A2:A4 are Books, Travel, Books and B2:B4 are 12, 8, 15, =SUMIF(A2:A4,\"Books\",B2:B4) adds book costs.", "27"],
      "COUNTIF": ["=COUNTIF(range, criteria)", "If B2:B5 contain 45, 70, 82, and 39, =COUNTIF(B2:B5,\">=50\") counts marks of 50 or more.", "2"],
      "VLOOKUP": ["=VLOOKUP(lookup_value, table_array, col_index_num, FALSE)", "In A2:C4, look up the ID in E2 and return its third-column value: =VLOOKUP(E2,A2:C4,3,FALSE).", "The matching value from column C"],
      "XLOOKUP": ["=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])", "Look up E2 in A2:A4 and return its matching result from C2:C4: =XLOOKUP(E2,A2:A4,C2:C4,\"Not found\").", "The matching value from column C"],
      "CONCAT and TEXTJOIN": ["=CONCAT(text1, text2, …)  ·  =TEXTJOIN(delimiter, ignore_empty, text1, …)", "If A2 is “Maya” and B2 is “Patel”, =CONCAT(A2,\" \",B2) joins the names. =TEXTJOIN(\", \",TRUE,A2:A3) joins a list.", "Maya Patel · comma-separated list"]
    };
    const [syntax, example, result] = formulas[title] || formulas["Introduction to formulas"];
    return { syntax, example, result };
  }

  function presentationPlan(title) {
    const plans = {
      "College introduction presentation": [
        ["Welcome", "Your name, course, and one friendly opening line."], ["A little about me", "Where you are from and what you enjoy learning."], ["My studies", "Your college, subject, and one thing you have learned."], ["Skills and interests", "Three skills or interests, each with a small icon."], ["My next goals", "One short-term goal and one longer-term goal."], ["Thank you", "A thank-you message and an invitation for questions."]
      ],
      "Environmental awareness presentation": [
        ["Protect our environment", "Introduce one local environmental issue."], ["What is happening?", "Explain the issue with one clear fact or picture."], ["Why it matters", "Describe two effects on people, animals, or nature."], ["What can we do?", "Share three realistic actions people can take."], ["A small action plan", "Suggest who can help and when to start."], ["Make a difference", "End with one memorable call to action."]
      ],
      "Science and technology presentation": [
        ["The big idea", "Name the science or technology topic and your main question."], ["Key concept", "Explain the core idea using a simple diagram."], ["How it works", "Show the process in three labelled steps."], ["Where we see it", "Give two everyday or real-world examples."], ["Benefits and challenges", "Compare one benefit with one limitation."], ["What we learned", "Summarise the key point and invite questions."]
      ],
      "Business proposal presentation": [
        ["Proposal title", "Name the idea, client, and presenter."], ["The opportunity", "Describe the customer need or problem with one useful fact."], ["Our solution", "Explain the product or service and how it helps."], ["Audience and value", "Describe who it is for and why it is different."], ["Plan and investment", "Show three milestones and a simple cost estimate."], ["The next step", "State the decision you need and how to get started."]
      ],
      "Personal portfolio presentation": [
        ["Portfolio", "Your name, role or area of study, and a short tagline."], ["About me", "Share a brief introduction and what you care about."], ["Skills", "Group your strongest skills into three clear categories."], ["Selected work", "Show two or three projects with your role and result."], ["Experience and goals", "Highlight an achievement and what you want to do next."], ["Get in touch", "Add your preferred professional contact details."]
      ],
      "Educational presentation about artificial intelligence": [
        ["Artificial intelligence", "Introduce AI and one question the audience will answer."], ["What does AI mean?", "Explain that AI describes computer systems doing tasks that usually need human judgement."], ["How does it learn?", "Show examples going into a model and a result coming out."], ["AI around us", "Give familiar examples such as translation or image suggestions."], ["Benefits and care", "Discuss helpful uses, mistakes, privacy, and human checking."], ["Key takeaway", "Summarise responsible use and invite questions."]
      ]
    };
    const slides = plans[title];
    return slides ? {
      slides,
      design: "Choose one built-in theme, use a large readable title, and keep each slide to a few short points. Use one relevant image or diagram when it explains an idea.",
      motion: "Use a simple Fade transition (about 0.4 seconds) between slides. If a slide has bullets, apply Appear to reveal them one at a time. Avoid sound, spinning text, and multiple effects."
    } : null;
  }

  function currentLesson() { return flatLessons(activeCourse)[activeLessonIndex]; }
  function renderModuleSidebar() {
    const done = state.completed;
    return activeCourse.modules.map((module, moduleIndex) => {
      const entries = module.slice(1).map((title, lessonIndex) => {
        const index = flatLessons(activeCourse).findIndex(item => item.moduleIndex === moduleIndex && item.lessonIndex === lessonIndex);
        const lesson = flatLessons(activeCourse)[index];
        const active = index === activeLessonIndex;
        const isDone = done.includes(lesson.id);
        return `<button class="lesson-link ${active ? "active" : ""} ${isDone ? "done" : ""}" data-lesson-index="${index}" title="${escapeHtml(title)}"><span class="lesson-check">${isDone ? "✓" : ""}</span><span>${escapeHtml(title)}</span></button>`;
      }).join("");
      return `<section class="module-group ${moduleIndex === currentLesson().moduleIndex ? "mobile-active" : ""}" data-module="${moduleIndex}">
        <button class="module-heading" data-toggle-module="${moduleIndex}"><span>${String(moduleIndex + 1).padStart(2, "0")}. ${escapeHtml(module[0])}<small>${module.length - 1} lessons</small></span><span class="chevron">⌄</span></button>
        <div class="module-lessons">${entries}</div></section>`;
    }).join("");
  }
  function renderCourse() {
    const details = lessonDetails(currentLesson());
    const lesson = currentLesson();
    const isComplete = state.completed.includes(lesson.id);
    const isSaved = state.bookmarks.includes(lesson.id);
    const courseLessons = flatLessons(activeCourse);
    const prev = activeLessonIndex > 0;
    const next = activeLessonIndex < courseLessons.length - 1;
    const pct = progressFor(activeCourse);
    const icon = activeCourse.icon;
    const completedModule = activeLessonIndex === courseLessons.length - 1 || courseLessons[activeLessonIndex + 1].moduleIndex !== lesson.moduleIndex;
    document.getElementById("overlay-root").innerHTML = `<div class="overlay" id="course-overlay" style="--course:${activeCourse.color};--course-dark:${activeCourse.dark};--course-tint:${activeCourse.tint};--course-border:${activeCourse.border};--course-shadow:${activeCourse.shadow}">
      <header class="overlay-header"><a class="brand" href="#" data-overlay-nav="home"><span class="brand-mark"><span></span><span></span><span></span></span><span>office<span class="brand-accent">master</span></span></a><div class="overlay-header-actions"><button class="back-home" data-overlay-nav="home">← Back to courses</button><button class="close-overlay" aria-label="Close course" data-overlay-nav="home">×</button></div></header>
      <section class="course-hero"><div class="course-hero-inner"><div><div class="eyebrow">${activeCourse.title.toUpperCase()} COURSE</div><h1>${activeCourse.fullTitle}</h1><p>${activeCourse.description}</p></div><div class="course-hero-progress"><div><span>Course progress</span><strong>${pct}%</strong></div><div class="progress-track"><span style="width:${pct}%;background:${activeCourse.color}"></span></div></div></div></section>
      <div class="course-workspace"><aside class="lesson-sidebar"><div class="sidebar-top"><span>COURSE CONTENT</span><span>${completedFor(activeCourse)}/${totalLessons(activeCourse)}</span></div><label class="sidebar-search"><span>⌕</span><input id="course-search" type="search" placeholder="Search lessons..." autocomplete="off" /></label><div id="module-list">${renderModuleSidebar()}</div><div id="course-search-results" class="lesson-search-results"></div></aside>
      <article class="lesson-content"><div class="breadcrumb">${activeCourse.title}<span>›</span>${escapeHtml(lesson.moduleTitle)}<span>›</span>Lesson ${lesson.lessonIndex + 1}</div>
        <div class="lesson-title-row"><div><h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(activeCourse.title)} · ${escapeHtml(lesson.moduleTitle)}</p></div><span class="difficulty">${details.difficulty}</span></div>
        <div class="lesson-illustration"><div class="lesson-visual-copy"><span>LESSON ${String(lesson.index + 1).padStart(2, "0")} · ABOUT 5 MIN</span><strong>${escapeHtml(lesson.title)}</strong><p>A practical skill you can use right away.</p></div><span class="lesson-big-icon">${icon}</span></div>
        <section class="lesson-section"><h3><span>✦</span> A simple introduction</h3><p>${escapeHtml(lesson.title)} is a useful feature in ${activeCourse.title}. ${escapeHtml(details.reason)} You can practise safely in a small sample file before using it for school, home, or work. The exact menu may look a little different in Microsoft 365, older desktop editions, and Office on the web, but the main idea stays the same.</p></section>
        <section class="lesson-section"><h3><span>⌖</span> Where to find it</h3><p>${escapeHtml(details.location)}. If the menus look different, use the Office search box to search for “${escapeHtml(lesson.title)}”.</p></section>
        <section class="lesson-section"><h3><span>1</span> Try it step by step</h3><ol>${details.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol></section>
        ${details.projectPlan ? `<section class="lesson-section project-plan"><h3><span>▤</span> Build the slides one by one</h3><div class="project-slides">${details.projectPlan.slides.map(([heading, content], index) => `<article><span>SLIDE ${index + 1}</span><strong>${escapeHtml(heading)}</strong><p>${escapeHtml(content)}</p></article>`).join("")}</div><div class="project-design"><p><strong>Design:</strong> ${escapeHtml(details.projectPlan.design)}</p><p><strong>Animation and transitions:</strong> ${escapeHtml(details.projectPlan.motion)}</p></div></section>` : ""}
        <section class="lesson-section example-box"><h3>✎ &nbsp;Practical example</h3><p>${escapeHtml(details.formula ? details.formula.example : details.example)}</p></section>
        ${details.formula ? `<section class="lesson-section formula-card"><h3>ƒx &nbsp;Formula syntax and expected result</h3><code>${escapeHtml(details.formula.syntax)}</code><p><strong>Expected result:</strong> ${escapeHtml(details.formula.result)}</p></section>` : ""}
        ${details.shortcuts ? `<section class="lesson-section shortcut-reference"><h3><span>⌨</span> Handy ${activeCourse.short} shortcuts</h3><div class="shortcut-table-wrap"><table><thead><tr><th>Shortcut</th><th>What it does</th><th>Try it</th></tr></thead><tbody>${details.shortcuts.map((shortcut, index) => `<tr><td><kbd class="shortcut-key key-${index % 4}">${escapeHtml(shortcut[0])}</kbd></td><td>${escapeHtml(shortcut[1])}</td><td>${escapeHtml(shortcut[2])}</td></tr>`).join("")}</tbody></table></div><p>On Mac, many Ctrl shortcuts use Command (⌘) instead. Key combinations can vary by version.</p></section>` : ""}
        <section class="lesson-section"><h3><span>✓</span> What you should see</h3><p>${escapeHtml(details.formula ? `Expected result: ${details.formula.result}` : details.output)}</p></section>
        <section class="lesson-section tip-box"><h3>✳ &nbsp;Tips and common mistakes</h3><ul><li><strong>Helpful tip:</strong> ${escapeHtml(details.tip)}</li><li><strong>Common mistake:</strong> ${escapeHtml(details.mistake)}</li></ul></section>
        <div class="lesson-actions"><div><button class="lesson-action-button ${isComplete ? "complete" : ""}" data-action="complete" data-lesson="${lesson.id}">${isComplete ? "✓ Completed" : "○ Mark complete"}</button><button class="lesson-action-button" data-action="bookmark" data-lesson="${lesson.id}">${isSaved ? "★ Saved" : "☆ Save lesson"}</button><button class="lesson-action-button" data-action="download" data-lesson="${lesson.id}">↓ Practice sheet</button>${completedModule ? `<button class="lesson-action-button" data-action="quiz" data-module="${lesson.moduleIndex}">✦ Module quiz</button>` : ""}${lesson.index === courseLessons.length - 1 ? `<button class="lesson-action-button" data-action="assessment">✓ Final assessment</button>` : ""}</div></div>
        <div class="lesson-nav"><button data-lesson-index="${activeLessonIndex - 1}" ${prev ? "" : "disabled"}>← Previous lesson</button><button data-lesson-index="${activeLessonIndex + 1}" ${next ? "" : "disabled"}>Next lesson →</button></div>
      </article></div></div>`;
    document.querySelectorAll(".lesson-link").forEach(button => button.classList.toggle("mobile-active", Number(button.dataset.lessonIndex) === activeLessonIndex));
    bindCourseControls();
  }

  function openCourse(id, lessonId) {
    activeCourse = courses.find(course => course.id === id);
    if (!activeCourse) return;
    activeView = "course";
    const lessons = flatLessons(activeCourse);
    const previousId = lessonId || state.lastLesson;
    const found = lessons.findIndex(lesson => lesson.id === previousId);
    activeLessonIndex = found >= 0 ? found : lessons.findIndex(lesson => !state.completed.includes(lesson.id));
    if (activeLessonIndex < 0) activeLessonIndex = 0;
    state.lastLesson = lessons[activeLessonIndex].id;
    renderCourse();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function bindCourseControls() {
    document.querySelectorAll("[data-lesson-index]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.lessonIndex);
        if (index >= 0 && index < flatLessons(activeCourse).length) {
          activeLessonIndex = index; state.lastLesson = currentLesson().id; saveState(); renderCourse();
          document.querySelector(".lesson-content").scrollIntoView({ block: "start", behavior: "smooth" });
        }
      });
    });
    document.querySelectorAll("[data-toggle-module]").forEach(button => button.addEventListener("click", () => button.parentElement.classList.toggle("collapsed")));
    const search = document.getElementById("course-search");
    search.addEventListener("input", () => renderCourseSearch(search.value));
    document.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", () => handleLessonAction(button)));
  }
  function renderCourseSearch(query) {
    const results = document.getElementById("course-search-results");
    const list = flatLessons(activeCourse);
    if (!query.trim()) { results.innerHTML = ""; document.querySelectorAll(".module-group").forEach(group => group.style.display = ""); return; }
    const q = query.trim().toLowerCase();
    const matches = list.filter(item => `${item.title} ${item.moduleTitle}`.toLowerCase().includes(q)).slice(0, 15);
    document.querySelectorAll(".module-group").forEach(group => group.style.display = "none");
    results.innerHTML = matches.length ? `<div class="sidebar-top">LESSON RESULTS <span>${matches.length}</span></div>${matches.map(item => `<button data-search-result="${item.index}">${escapeHtml(item.title)}<small>${escapeHtml(item.moduleTitle)}</small></button>`).join("")}` : `<p class="empty-state">No lessons match “${escapeHtml(query)}”.</p>`;
    results.querySelectorAll("[data-search-result]").forEach(button => button.addEventListener("click", () => {
      activeLessonIndex = Number(button.dataset.searchResult); state.lastLesson = currentLesson().id; saveState(); renderCourse();
    }));
  }
  function handleLessonAction(button) {
    const action = button.dataset.action;
    const lesson = currentLesson();
    if (action === "complete") {
      state.completed = state.completed.includes(lesson.id) ? state.completed.filter(id => id !== lesson.id) : [...state.completed, lesson.id];
      saveState(); renderCourse(); showToast(state.completed.includes(lesson.id) ? "Lesson marked complete. Nice work!" : "Lesson marked as not complete.");
    } else if (action === "bookmark") {
      state.bookmarks = state.bookmarks.includes(lesson.id) ? state.bookmarks.filter(id => id !== lesson.id) : [...state.bookmarks, lesson.id];
      saveState(); renderCourse(); showToast(state.bookmarks.includes(lesson.id) ? "Lesson saved to My Learning." : "Lesson removed from your saved list.");
    } else if (action === "download") downloadPracticeSheet(lesson);
    else if (action === "quiz") renderQuiz(Number(button.dataset.module), false);
    else if (action === "assessment") renderQuiz(null, true);
  }
  function downloadPracticeSheet(lesson) {
    const d = lessonDetails(lesson);
    const content = `${lesson.course.title} — Practice sheet\n${lesson.title}\n\nWHERE TO FIND IT\n${d.location}\n\nTRY THESE STEPS\n${d.steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}\n\nPRACTICE EXAMPLE\n${d.example}\n\nMY NOTES\n__________________________________________________\n__________________________________________________\n__________________________________________________\n`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${lesson.course.id}-${lesson.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-practice.txt`; anchor.click(); URL.revokeObjectURL(url);
    showToast("Your practice sheet has been downloaded.");
  }

  function renderQuiz(moduleIndex, assessment) {
    const course = activeCourse;
    const lessons = flatLessons(course);
    const selectedLessons = assessment ? lessons.slice(0, Math.min(5, lessons.length)) : lessons.filter(item => item.moduleIndex === moduleIndex).slice(0, 3);
    const courseQuestions = {
      word: [
        { q: "Which tab has common text formatting tools such as font size and bold?", options: ["Home", "Review", "Mailings"], answer: 0, why: "The Home tab includes the Font and Paragraph groups." },
        { q: "What does Ctrl+S usually do in the Windows desktop app?", options: ["Save the current file", "Start a slideshow", "Select the whole page"], answer: 0, why: "Ctrl+S saves your current work." },
        { q: "What should you do before sending a mail merge?", options: ["Preview a few results", "Delete the recipient list", "Turn off the ribbon"], answer: 0, why: "Previewing catches data and layout problems before you create all letters." },
        { q: "Which file type keeps a document layout easy to share and print?", options: ["PDF", "TXT only", "CSV"], answer: 0, why: "PDF is commonly used to share a layout that should look consistent." },
        { q: "Where do you normally add a table in Word?", options: ["Insert tab", "View tab", "Help menu"], answer: 0, why: "Use Insert, then Table, to add a table." }
      ],
      excel: [
        { q: "What character should an Excel formula start with?", options: ["=", "#", "&"], answer: 0, why: "The equals sign tells Excel to calculate a formula." },
        { q: "What result does =SUM(B2:B4) calculate?", options: ["Adds B2 through B4", "Counts words in B2", "Sorts B2 through B4"], answer: 0, why: "SUM adds the values in the cell range from B2 to B4." },
        { q: "Which chart is usually useful for showing a trend over time?", options: ["Line chart", "Pie chart", "Doughnut chart"], answer: 0, why: "A line chart is a common choice for showing values over time." },
        { q: "What does a cell reference like C5 identify?", options: ["Column C, row 5", "Worksheet 5", "The fifth workbook"], answer: 0, why: "A cell reference combines a column letter and row number." },
        { q: "Before creating a chart, what should you select?", options: ["Labels and the values", "Only the blank cells", "The file name"], answer: 0, why: "Selecting labels and values helps create a chart with readable categories." }
      ],
      powerpoint: [
        { q: "What is a slide layout?", options: ["A preset arrangement for slide content", "A way to save a file", "A type of animation"], answer: 0, why: "Layouts arrange placeholders for titles, text, and other content." },
        { q: "What should you use to keep slide designs consistent?", options: ["A theme or Slide Master", "Many unrelated fonts", "A different background on every slide"], answer: 0, why: "Themes and Slide Master help keep design choices consistent." },
        { q: "What does a slide transition affect?", options: ["How one slide changes to the next", "The spelling of a title", "The size of a picture"], answer: 0, why: "Transitions control the visual change between slides." },
        { q: "Where can you add notes to help you present?", options: ["Speaker Notes", "Slide number field", "Theme gallery"], answer: 0, why: "Speaker notes are private prompts for the presenter." },
        { q: "What is a useful way to make slides easier to read?", options: ["Keep each slide focused", "Put every detail on one slide", "Use tiny text"], answer: 0, why: "Focused slides with readable text are easier for an audience to follow." }
      ]
    };
    const allQuestions = courseQuestions[course.id];
    const quizItems = assessment ? allQuestions : allQuestions.slice((moduleIndex * 2) % 3, (moduleIndex * 2) % 3 + 3);
    const title = assessment ? `${course.short} final assessment` : `${course.modules[moduleIndex][0]} quiz`;
    const courseProgressComplete = completedFor(course) === totalLessons(course);
    const root = document.getElementById("overlay-root");
    root.innerHTML = `<div class="overlay" style="--course:${course.color};--course-dark:${course.dark};--course-tint:${course.tint};--course-border:${course.border}">
      <header class="overlay-header"><a class="brand" href="#" data-overlay-nav="home"><span class="brand-mark"><span></span><span></span><span></span></span><span>office<span class="brand-accent">master</span></span></a><div class="overlay-header-actions"><button class="back-home" data-return-course="1">← Return to lesson</button><button class="close-overlay" aria-label="Close quiz" data-return-course="1">×</button></div></header>
      <main class="quiz-view"><div class="eyebrow">${assessment ? "SHOW WHAT YOU KNOW" : "QUICK KNOWLEDGE CHECK"}</div><h2>${title}</h2><p class="empty-state">${assessment ? `Answer ${quizItems.length} questions. You need ${Math.ceil(quizItems.length * .8)} correct to pass and unlock your certificate.` : "Choose the best answer for each question. You can try again if you need to."}</p>
      ${assessment && !courseProgressComplete ? `<div class="quiz-feedback" style="color:#875a19;background:#fff3db">Complete all ${totalLessons(course)} lessons before taking the final assessment. Your progress is ${completedFor(course)} of ${totalLessons(course)} lessons.</div>` : ""}
      <form id="quiz-form">${quizItems.map((item, index) => `<section class="quiz-question"><h3>${index + 1}. ${item.q}</h3>${item.options.map((option, oi) => `<label class="quiz-option"><input type="radio" name="q${index}" value="${oi}" required ${assessment && !courseProgressComplete ? "disabled" : ""} /><span>${option}</span></label>`).join("")}</section>`).join("")}<button class="button button-primary" type="submit" ${assessment && !courseProgressComplete ? "disabled" : ""}>Check my answers <span>→</span></button></form><div id="quiz-result"></div></main></div>`;
    document.querySelector("[data-return-course]")?.addEventListener("click", renderCourse);
    document.querySelector("#quiz-form").addEventListener("submit", event => {
      event.preventDefault();
      const form = event.currentTarget;
      const answers = quizItems.map((_, index) => Number(new FormData(form).get(`q${index}`)));
      const score = answers.filter((answer, index) => answer === quizItems[index].answer).length;
      const passScore = Math.ceil(quizItems.length * .8);
      const passed = score >= passScore;
      const explanations = quizItems.map((item, index) => `<li>${answers[index] === item.answer ? "✓" : "↻"} ${escapeHtml(item.why)}</li>`).join("");
      if (passed) {
        const passId = assessment ? `${course.id}-final` : `${course.id}-module-${moduleIndex}`;
        if (!state.quizPasses.includes(passId)) state.quizPasses.push(passId);
        saveState();
      }
      document.getElementById("quiz-result").innerHTML = `<div class="quiz-feedback" style="${passed ? "" : "color:#855034;background:#fff1e8"}"><strong>${passed ? "Great work!" : "Keep practising"} You scored ${score} out of ${quizItems.length}${passed ? "." : ` — ${passScore} correct answers are needed to pass.`}</strong><ul>${explanations}</ul>${passed && assessment ? `<button class="button button-primary" id="certificate-button">Get my certificate <span>→</span></button>` : passed ? `<p>You passed this quiz. Your result is saved in My Learning.</p>` : ""}</div>`;
      document.getElementById("certificate-button")?.addEventListener("click", () => renderCertificate(course));
      document.getElementById("quiz-result").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
  function renderCertificate(course) {
    const name = state.displayName || window.prompt("What name would you like on your certificate?");
    if (!name || !name.trim()) { showToast("Enter a name to create your certificate."); return; }
    state.displayName = name.trim(); saveState();
    document.getElementById("overlay-root").innerHTML = `<div class="overlay"><header class="overlay-header"><a class="brand" href="#" data-overlay-nav="home"><span class="brand-mark"><span></span><span></span><span></span></span><span>office<span class="brand-accent">master</span></span></a><div class="overlay-header-actions"><button class="back-home" data-return-course="1">← Back to course</button><button class="close-overlay" data-return-course="1" aria-label="Close certificate">×</button></div></header><main class="quiz-view"><div class="certificate"><div class="brand-mark"><span></span><span></span><span></span></div><p>OFFICEMASTER · CERTIFICATE OF COMPLETION</p><h2>Congratulations!</h2><p>This certificate is proudly presented to</p><div class="cert-name">${escapeHtml(name.trim())}</div><p>for completing the <strong>${escapeHtml(course.title)}</strong> learning course and passing the final assessment.</p><small>Issued ${new Date().toLocaleDateString()}</small></div><button class="button button-primary" id="print-certificate">Print or save as PDF <span>→</span></button></main></div>`;
    document.querySelector("[data-return-course]")?.addEventListener("click", renderCourse);
    document.getElementById("print-certificate").addEventListener("click", () => window.print());
  }

  function renderLearning() {
    activeView = "learning";
    const completedCount = state.completed.length;
    const bookmarked = state.bookmarks.map(id => findLesson(id)).filter(Boolean);
    const passedCourses = courses.filter(course => state.quizPasses.includes(`${course.id}-final`)).length;
    document.getElementById("overlay-root").innerHTML = `<div class="overlay"><header class="overlay-header"><a class="brand" href="#" data-overlay-nav="home"><span class="brand-mark"><span></span><span></span><span></span></span><span>office<span class="brand-accent">master</span></span></a><div class="overlay-header-actions"><button class="back-home" data-overlay-nav="home">← Back to home</button><button class="close-overlay" data-overlay-nav="home" aria-label="Close learning dashboard">×</button></div></header><main class="learning-view">
      <div class="eyebrow">YOUR PERSONAL LEARNING SPACE</div><h1>My learning</h1><p>A little progress adds up. Here's where you are on your journey.</p>
      <div class="learning-summary"><div class="summary-card"><span class="summary-icon">✓</span><div><strong>${completedCount}</strong><small>Lessons completed</small></div></div><div class="summary-card"><span class="summary-icon">☆</span><div><strong>${bookmarked.length}</strong><small>Saved lessons</small></div></div><div class="summary-card"><span class="summary-icon">✦</span><div><strong>${passedCourses}</strong><small>Certificates earned</small></div></div></div>
      <div class="eyebrow">YOUR COURSES</div><div class="learning-courses">${courses.map(course => `<article class="learning-course" style="--course:${course.color}"><span class="app-icon ${course.id}">${course.icon}</span><div><h3>${course.title}</h3><p>${completedFor(course)} of ${totalLessons(course)} lessons · ${progressFor(course)}% complete</p><div class="course-progress-track"><span style="width:${progressFor(course)}%"></span></div></div><button data-resume="${course.id}">${progressFor(course) ? "Continue learning" : "Start learning"} →</button></article>`).join("")}</div>
      <div class="learning-lower"><section class="learning-panel"><h3>☆ &nbsp;Saved for later</h3>${bookmarked.length ? bookmarked.map(lesson => `<div class="saved-lesson" data-saved-lesson="${lesson.id}"><span>${escapeHtml(lesson.title)}</span><small>${lesson.course.short} →</small></div>`).join("") : `<p class="empty-state">Save a lesson with the ☆ button and it will appear here.</p>`}</section><section class="learning-panel"><h3>✓ &nbsp;Your progress stays with you</h3><p class="empty-state">Lessons, bookmarks, and quiz results are saved in this browser on this device. Use the same browser to continue where you left off.</p></section></div>
      <section class="learning-panel glossary-panel"><div class="glossary-heading"><h3>⌕ &nbsp;Office words, made simple</h3><label class="glossary-search"><span>⌕</span><input id="glossary-search" type="search" placeholder="Search the glossary..." /></label></div><div id="glossary-terms">${renderGlossary("")}</div></section></main></div>`;
    document.querySelectorAll("[data-resume]").forEach(button => button.addEventListener("click", () => openCourse(button.dataset.resume)));
    document.querySelectorAll("[data-saved-lesson]").forEach(button => button.addEventListener("click", () => { const lesson = findLesson(button.dataset.savedLesson); if (lesson) openCourse(lesson.course.id, lesson.id); }));
    document.getElementById("glossary-search").addEventListener("input", event => {
      document.getElementById("glossary-terms").innerHTML = renderGlossary(event.target.value);
    });
  }
  function renderGlossary(query) {
    const terms = [
      ["Cell", "One box in an Excel worksheet. A cell can hold a word, a number, a date, or a formula."],
      ["Cell reference", "A cell's address, made from its column letter and row number. B3 means column B, row 3."],
      ["DOCX", "The standard editable file format used by recent versions of Microsoft Word."],
      ["Formula", "An instruction that tells Excel to calculate a result. Formulas begin with an equals sign."],
      ["Function", "A ready-made Excel formula for a common task, such as SUM for adding values."],
      ["Mail merge", "A Word feature that combines one document with a list of people to create personalised copies."],
      ["PDF", "A file format commonly used to share a document while keeping its layout consistent."],
      ["Ribbon", "The strip of tabs and command buttons at the top of Word, Excel, and PowerPoint."],
      ["Slide", "One page or screen in a PowerPoint presentation."],
      ["Transition", "A visual effect that plays as a presentation moves from one slide to the next."],
      ["Workbook", "An Excel file. It can contain one or more worksheets."],
      ["Worksheet", "A single page of cells inside an Excel workbook."]
    ];
    const needle = query.trim().toLowerCase();
    const found = terms.filter(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(needle));
    if (!found.length) return `<p class="empty-state">No glossary terms match “${escapeHtml(query)}”.</p>`;
    return found.map(([term, definition]) => `<article class="glossary-term"><strong>${term}</strong><p>${definition}</p></article>`).join("");
  }
  function findLesson(id) { return courses.flatMap(flatLessons).find(lesson => lesson.id === id); }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
  }
  function navigate(view) {
    activeView = view;
    document.querySelector(".main-nav").classList.remove("open");
    document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.nav === view));
    if (view === "learning") { renderLearning(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    document.getElementById("overlay-root").innerHTML = "";
    if (view === "courses") document.getElementById("courses-view").scrollIntoView({ behavior: "smooth" });
    else if (view === "about") document.getElementById("about-view").scrollIntoView({ behavior: "smooth" });
    else if (view === "contact") document.getElementById("contact-view").scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function searchAll(query) {
    const root = document.getElementById("global-search-results");
    if (!query.trim()) { root.hidden = true; root.innerHTML = ""; return; }
    const q = query.trim().toLowerCase();
    const results = courses.flatMap(course => flatLessons(course).filter(lesson => `${lesson.title} ${lesson.moduleTitle} ${course.title}`.toLowerCase().includes(q)).map(lesson => ({ ...lesson, course }))).slice(0, 7);
    root.hidden = false;
    root.innerHTML = results.length ? results.map(lesson => `<button data-global-lesson="${lesson.id}"><span>${escapeHtml(lesson.title)}</span><small>${lesson.course.short} · ${escapeHtml(lesson.moduleTitle)}</small></button>`).join("") : `<button disabled>No lessons found for “${escapeHtml(query)}”</button>`;
    root.querySelectorAll("[data-global-lesson]").forEach(button => button.addEventListener("click", () => {
      const lesson = findLesson(button.dataset.globalLesson);
      if (lesson) { root.hidden = true; document.getElementById("global-search").value = ""; openCourse(lesson.course.id, lesson.id); }
    }));
  }

  document.addEventListener("click", event => {
    const nav = event.target.closest("[data-nav]");
    if (nav) { event.preventDefault(); navigate(nav.dataset.nav); return; }
    const courseButton = event.target.closest("[data-open-course]");
    if (courseButton) { openCourse(courseButton.dataset.openCourse); return; }
    const overlayNav = event.target.closest("[data-overlay-nav]");
    if (overlayNav) { event.preventDefault(); navigate(overlayNav.dataset.overlayNav); }
  });
  document.querySelector(".theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("officemaster-theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
  document.querySelector(".mobile-menu").addEventListener("click", () => document.querySelector(".main-nav").classList.toggle("open"));
  const globalSearch = document.getElementById("global-search");
  globalSearch.addEventListener("input", () => searchAll(globalSearch.value));
  globalSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") document.querySelector("#global-search-results button[data-global-lesson]")?.click();
    if (event.key === "Escape") { globalSearch.value = ""; searchAll(""); }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".global-search") && !event.target.closest("#global-search-results")) document.getElementById("global-search-results").hidden = true;
  });
  if (localStorage.getItem("officemaster-theme") === "dark") document.body.classList.add("dark");
  renderCourseGrid();
})();
