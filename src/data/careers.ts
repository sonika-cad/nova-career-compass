export interface CareerSkill {
  id: string;
  name: string;
  category: "Core" | "Tools" | "Soft";
  defaultHave: boolean;
  whyItMatters: string;
}

export interface TimetableItem {
  id: string;
  week: string;
  title: string;
  normalTask: string;
  busyWeekTask: string;
  baseMinutes: number;
}

export interface FreeResource {
  title: string;
  provider: string;
  type: "Course" | "Interactive" | "Guide" | "Playlist";
  url: string;
  duration: string;
}

export interface MiniProject {
  title: string;
  summary: string;
  skillsUsed: string[];
  resumeBullet: string;
}

export interface CareerTrack {
  id: string;
  title: string;
  tagline: string;
  matchTag: string;
  avgEntrySalary: string;
  timeToJobReady: string;
  codingLevel: "None" | "Light" | "Moderate" | "Heavy";
  creativityLevel: "Low" | "Medium" | "High";
  bestFor: string;
  keywords: string[];
  dayInTheLife: {
    morning: string;
    midday: string;
    afternoon: string;
    realityCheck: string;
  };
  skills: CareerSkill[];
  timetable: TimetableItem[];
  resources: FreeResource[];
  miniProjects: MiniProject[];
}

export const EXAMPLE_PROMPTS = [
  "I'm confused about my career — I like both creativity and tech",
  "I want to become a Data Analyst in 4 months",
  "Help me build a roadmap for Web Developer",
  "I'm aiming for UI/UX Designer and already know basic Figma",
] as const;

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    tagline: "Turn messy spreadsheets and databases into clear business decisions.",
    matchTag: "High Demand • Structured Thinking",
    avgEntrySalary: "$62k – $82k",
    timeToJobReady: "3–5 months",
    codingLevel: "Light",
    creativityLevel: "Medium",
    bestFor: "Curious problem-solvers who love spotting patterns and explaining insights.",
    keywords: ["data analyst", "data analytics", "analytics", "sql", "excel", "tableau", "power bi", "bi analyst", "data"],
    dayInTheLife: {
      morning: "Check automated KPI dashboards, catch a sudden drop in sign-ups, and run quick SQL queries to isolate the cause.",
      midday: "Sync with the product or marketing team to translate their vague question into concrete metrics and data slices.",
      afternoon: "Clean a raw CSV export, build a crisp visual chart, and write a 4-bullet summary stakeholders can act on immediately.",
      realityCheck: "About 60% of the job is cleaning messy data and clarifying questions — not fancy AI models. If you enjoy detective work and clarity, you will thrive.",
    },
    skills: [
      { id: "da-excel", name: "Excel / Google Sheets", category: "Tools", defaultHave: true, whyItMatters: "Pivot tables, XLOOKUP, and quick sanity checks happen here daily." },
      { id: "da-comm", name: "Storytelling with Numbers", category: "Soft", defaultHave: true, whyItMatters: "Executives care about the 'so what', not just the raw table." },
      { id: "da-sql", name: "SQL (Joins & Window Functions)", category: "Core", defaultHave: false, whyItMatters: "The #1 technical interview filter for almost every analyst role." },
      { id: "da-bi", name: "Power BI or Tableau", category: "Tools", defaultHave: false, whyItMatters: "Lets non-technical teams explore your metrics live." },
      { id: "da-python", name: "Python (Pandas Basics)", category: "Core", defaultHave: false, whyItMatters: "Automates repetitive cleaning on datasets too large for Excel." },
      { id: "da-stats", name: "Applied Statistics & A/B Tests", category: "Core", defaultHave: false, whyItMatters: "Separates real user trends from random weekly noise." },
    ],
    timetable: [
      { id: "da-t1", week: "Week 1–2", title: "Spreadsheet Mastery & Business Metrics", normalTask: "Build a clean sales tracker using Pivot Tables, XLOOKUP, and conditional formatting.", busyWeekTask: "Watch one 15-min Pivot Table walkthrough and practice 3 formulas.", baseMinutes: 60 },
      { id: "da-t2", week: "Week 3–5", title: "SQL Foundations & Real Queries", normalTask: "Complete 10 SQLBolt/Mode exercises covering SELECT, GROUP BY, and JOINs.", busyWeekTask: "Solve just 2 short SQL SELECT/WHERE warm-up questions.", baseMinutes: 75 },
      { id: "da-t3", week: "Week 6–8", title: "Dashboarding in Power BI / Tableau", normalTask: "Connect a public Kaggle dataset and design a 3-chart executive dashboard.", busyWeekTask: "Sketch a 1-page dashboard layout on paper and pick 3 KPIs.", baseMinutes: 75 },
      { id: "da-t4", week: "Week 9–11", title: "Python Pandas for Data Cleaning", normalTask: "Clean missing values, merge two CSVs, and plot trends in a Jupyter Notebook.", busyWeekTask: "Read 1 short Pandas cheat-sheet section and run 3 lines of code.", baseMinutes: 60 },
      { id: "da-t5", week: "Week 12–14", title: "Portfolio Case Study & Mock Interviews", normalTask: "Publish 2 end-to-end case studies on GitHub/Notion and practice 5 SQL interview prompts.", busyWeekTask: "Polish 2 resume bullet points from your latest project.", baseMinutes: 60 },
    ],
    resources: [
      { title: "SQLBolt Interactive Lessons", provider: "SQLBolt", type: "Interactive", url: "https://sqlbolt.com/", duration: "6 hrs" },
      { title: "Data Analysis with Python", provider: "freeCodeCamp", type: "Course", url: "https://www.freecodecamp.org/learn/data-analysis-with-python/", duration: "25 hrs" },
      { title: "Alex The Analyst Bootcamp", provider: "YouTube", type: "Playlist", url: "https://www.youtube.com/@AlexTheAnalyst", duration: "20 hrs" },
      { title: "Kaggle Learn: Intro to SQL & Pandas", provider: "Kaggle", type: "Interactive", url: "https://www.kaggle.com/learn", duration: "8 hrs" },
    ],
    miniProjects: [
      { title: "SaaS Churn & Retention Audit", summary: "Query 5,000 customer records in SQL to uncover which onboarding step predicts 60-day churn.", skillsUsed: ["SQL", "Excel", "Data Storytelling"], resumeBullet: "Analyzed 5,000+ subscription records with SQL window functions to identify 3 churn drivers, proposing onboarding fixes projected to lift retention by 8%." },
      { title: "E-Commerce Executive Dashboard", summary: "Transform raw order CSVs into an interactive Power BI / Tableau dashboard tracking margin and regional growth.", skillsUsed: ["Power BI", "Data Cleaning", "KPI Design"], resumeBullet: "Built an interactive Power BI revenue dashboard across 4 regions, cutting manual weekly reporting time from 4 hours to 15 minutes." },
    ],
  },
  {
    id: "web-developer",
    title: "Web Developer",
    tagline: "Build fast, interactive web applications people use every single day.",
    matchTag: "Builder Energy • Instant Feedback",
    avgEntrySalary: "$68k – $95k",
    timeToJobReady: "4–6 months",
    codingLevel: "Heavy",
    creativityLevel: "Medium",
    bestFor: "Hands-on builders who enjoy seeing their ideas come alive in the browser.",
    keywords: ["web developer", "web dev", "frontend", "front-end", "backend", "full stack", "fullstack", "react", "javascript", "software engineer", "coding"],
    dayInTheLife: {
      morning: "Pull the latest code, review a teammate's pull request, and plan the UI component or API endpoint for today's ticket.",
      midday: "Deep-focus coding session in TypeScript and React — wiring real data, fixing edge cases, and testing mobile layouts.",
      afternoon: "Debug a tricky state bug with browser DevTools, push a clean commit, and demo the working feature in Slack.",
      realityCheck: "You will get stuck on error messages every single day — even senior engineers Google things constantly. Persistence beats memorization.",
    },
    skills: [
      { id: "wd-html", name: "HTML5 & Modern CSS", category: "Core", defaultHave: true, whyItMatters: "The structural and visual foundation of everything on the web." },
      { id: "wd-debug", name: "Logical Problem Solving", category: "Soft", defaultHave: true, whyItMatters: "Breaking a scary feature into small, testable steps is the whole craft." },
      { id: "wd-js", name: "JavaScript & TypeScript", category: "Core", defaultHave: false, whyItMatters: "Powers interactivity, API calls, and type-safe production apps." },
      { id: "wd-react", name: "React & Component State", category: "Core", defaultHave: false, whyItMatters: "The most widely hired frontend ecosystem across startups and tech giants." },
      { id: "wd-git", name: "Git, GitHub & Deployment", category: "Tools", defaultHave: false, whyItMatters: "Teams collaborate via branches, pull requests, and live preview URLs." },
      { id: "wd-api", name: "REST APIs & Databases", category: "Core", defaultHave: false, whyItMatters: "Turns static pages into real full-stack products that save user data." },
    ],
    timetable: [
      { id: "wd-t1", week: "Week 1–2", title: "Responsive Layouts with Flexbox & Grid", normalTask: "Clone 2 clean landing pages from scratch so they look crisp on phone and desktop.", busyWeekTask: "Complete 3 Flexbox Froggy levels (15 mins).", baseMinutes: 75 },
      { id: "wd-t2", week: "Week 3–5", title: "Modern JavaScript & Async Fetch", normalTask: "Build a live weather or movie search widget using fetch() and clean DOM updates.", busyWeekTask: "Review 1 array method (.map / .filter) with 2 tiny console examples.", baseMinutes: 90 },
      { id: "wd-t3", week: "Week 6–9", title: "React + TypeScript Fundamentals", normalTask: "Create a multi-view task or budget tracker with components, props, and localStorage.", busyWeekTask: "Read one short React docs page and refactor 1 small component.", baseMinutes: 90 },
      { id: "wd-t4", week: "Week 10–12", title: "APIs, Auth & Full-Stack Persistence", normalTask: "Connect your React app to a real backend database with CRUD operations.", busyWeekTask: "Sketch your app's data table columns in a notebook (15 mins).", baseMinutes: 75 },
      { id: "wd-t5", week: "Week 13–16", title: "Deploy Portfolio & Technical Prep", normalTask: "Ship 2 live deployed apps with clean READMEs and practice 10 JS interview questions.", busyWeekTask: "Add live demo links and screenshots to 1 GitHub README.", baseMinutes: 60 },
    ],
    resources: [
      { title: "The Odin Project — Full Stack JS", provider: "The Odin Project", type: "Course", url: "https://www.theodinproject.com/", duration: "Self-paced" },
      { title: "Official React Learn Docs", provider: "React.dev", type: "Guide", url: "https://react.dev/learn", duration: "12 hrs" },
      { title: "MDN Web Docs: JavaScript Guide", provider: "Mozilla", type: "Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", duration: "Reference" },
      { title: "Full Stack Open", provider: "Univ. of Helsinki", type: "Course", url: "https://fullstackopen.com/en/", duration: "40 hrs" },
    ],
    miniProjects: [
      { title: "Campus Study Room Finder", summary: "Responsive React + TypeScript web app with real-time filtering, availability slots, and booking state.", skillsUsed: ["React", "TypeScript", "Tailwind CSS"], resumeBullet: "Engineered a responsive React + TypeScript booking app with instant filter state and accessible keyboard navigation, cutting booking clicks by 40%." },
      { title: "Personal Finance & Goal Tracker", summary: "Full-stack expense dashboard with category totals, CSV export, and persistent storage.", skillsUsed: ["TypeScript", "REST APIs", "Charts"], resumeBullet: "Developed a full-stack expense tracker with interactive category analytics and CSV export, validated with automated unit tests." },
    ],
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    tagline: "Design intuitive, human-centered interfaces that feel effortless to use.",
    matchTag: "Creative + Empathy • Visual Craft",
    avgEntrySalary: "$65k – $90k",
    timeToJobReady: "3–5 months",
    codingLevel: "None",
    creativityLevel: "High",
    bestFor: "Empathetic visual thinkers who notice clunky apps and love making them clearer.",
    keywords: ["ui/ux", "ui ux", "ux designer", "ui designer", "product designer", "figma", "design", "wireframe", "creative"],
    dayInTheLife: {
      morning: "Listen to a 20-minute user interview recording and highlight where people hesitated or got confused in the signup flow.",
      midday: "Explore 3 wireframe directions in Figma, then refine spacing, typography, and component variants in the design system.",
      afternoon: "Walk engineers through an interactive Figma prototype, answer edge-case questions, and iterate based on team feedback.",
      realityCheck: "Great UX isn't just making screens look pretty — it's defending user clarity when stakeholders want to cram 10 buttons onto one page.",
    },
    skills: [
      { id: "ux-empathy", name: "User Empathy & Observation", category: "Soft", defaultHave: true, whyItMatters: "Every strong design starts by understanding real human friction." },
      { id: "ux-visual", name: "Visual Taste & Layout Sense", category: "Core", defaultHave: true, whyItMatters: "Gives you an instinct for hierarchy, breathing room, and polish." },
      { id: "ux-figma", name: "Figma (Auto Layout & Components)", category: "Tools", defaultHave: false, whyItMatters: "The universal industry tool for UI design and developer handoff." },
      { id: "ux-research", name: "User Flows & Usability Testing", category: "Core", defaultHave: false, whyItMatters: "Proves your design actually works with real people before code is written." },
      { id: "ux-systems", name: "Design Systems & Accessibility", category: "Core", defaultHave: false, whyItMatters: "Ensures consistent components, crisp contrast, and WCAG compliance." },
      { id: "ux-case", name: "Case Study Storytelling", category: "Soft", defaultHave: false, whyItMatters: "Hiring managers hire on your process story, not isolated Dribbble shots." },
    ],
    timetable: [
      { id: "ux-t1", week: "Week 1–2", title: "Figma Core & Auto Layout Fluency", normalTask: "Recreate 3 screens from apps you love using Auto Layout and clean typography scales.", busyWeekTask: "Practice Auto Layout on 1 single card component (15 mins).", baseMinutes: 60 },
      { id: "ux-t2", week: "Week 3–4", title: "UX Principles & Heuristic Teardowns", normalTask: "Audit a frustrating campus or local app and list 5 concrete usability fixes.", busyWeekTask: "Screenshot 1 confusing screen on your phone and note 2 quick fixes.", baseMinutes: 60 },
      { id: "ux-t3", week: "Week 5–7", title: "Wireframing & Interactive Prototyping", normalTask: "Map a complete 6-screen user flow and wire clickable Figma transitions.", busyWeekTask: "Sketch 3 rough low-fidelity screens on paper (15 mins).", baseMinutes: 75 },
      { id: "ux-t4", week: "Week 8–10", title: "Mini Design System & Accessibility", normalTask: "Build reusable button, input, and badge variants with verified color contrast.", busyWeekTask: "Check contrast ratios on 3 color pairs using a free contrast tool.", baseMinutes: 60 },
      { id: "ux-t5", week: "Week 11–13", title: "Portfolio Case Studies & Critiques", normalTask: "Write 2 problem-to-solution case studies showing before/after user testing results.", busyWeekTask: "Draft the 3-sentence problem statement for Case Study #1.", baseMinutes: 60 },
    ],
    resources: [
      { title: "Figma for Beginners Official Series", provider: "Figma", type: "Playlist", url: "https://www.figma.com/resource-library/design-basics/", duration: "5 hrs" },
      { title: "Laws of UX", provider: "Jon Yablonski", type: "Guide", url: "https://lawsofux.com/", duration: "3 hrs" },
      { title: "Refactoring UI / Design Tips", provider: "Nielsen Norman Group", type: "Guide", url: "https://www.nngroup.com/articles/", duration: "Reference" },
      { title: "Google UX Design Audit (Free Audit)", provider: "Coursera", type: "Course", url: "https://www.coursera.org/professional-certificates/google-ux-design", duration: "Self-paced" },
    ],
    miniProjects: [
      { title: "Transit App Checkout Redesign", summary: "Interview 5 commuters, redesign the ticket purchase flow in Figma, and cut steps from 6 to 3.", skillsUsed: ["User Research", "Figma Prototyping", "Accessibility"], resumeBullet: "Redesigned mobile transit checkout after 5 usability tests, reducing average task completion time by 45% in clickable prototype testing." },
      { title: "Accessible Student Habit App", summary: "End-to-end mobile UI with a reusable Figma component library and WCAG AA dark/light contrast tokens.", skillsUsed: ["Design Systems", "Auto Layout", "UI Polish"], resumeBullet: "Created a 24-component Figma design system with WCAG AA contrast tokens for a student habit tracker, ready for engineer handoff." },
    ],
  },
  {
    id: "product-manager",
    title: "Product Manager",
    tagline: "Guide what gets built next by connecting user needs, business goals, and tech.",
    matchTag: "Leadership • Strategy + People",
    avgEntrySalary: "$75k – $105k",
    timeToJobReady: "4–6 months",
    codingLevel: "None",
    creativityLevel: "Medium",
    bestFor: "Big-picture communicators who love organizing teams and deciding 'why' before 'how'.",
    keywords: ["product manager", "product management", "pm", "apm", "strategy", "business", "leadership", "management"],
    dayInTheLife: {
      morning: "Review user feedback and funnel metrics to decide which single problem is worth the team's next two weeks.",
      midday: "Lead a crisp 30-minute alignment meeting with a designer and two engineers to clarify scope and edge cases.",
      afternoon: "Write a clear 1-page Product Requirements Doc (PRD) and test a staging build before launch.",
      realityCheck: "You have responsibility without formal authority — your superpower is clear writing, listening well, and saying 'not now' kindly.",
    },
    skills: [
      { id: "pm-comm", name: "Clear Writing & Alignment", category: "Soft", defaultHave: true, whyItMatters: "Great PRDs prevent weeks of wasted engineering effort." },
      { id: "pm-empathy", name: "Customer Discovery", category: "Soft", defaultHave: true, whyItMatters: "Helps you separate polite compliments from real urgent pain." },
      { id: "pm-metrics", name: "Product Metrics & Funnels", category: "Core", defaultHave: false, whyItMatters: "Defines how you prove a launch actually helped users." },
      { id: "pm-prioritize", name: "Prioritization (RICE / Impact)", category: "Core", defaultHave: false, whyItMatters: "Every roadmap has 50 ideas and time for 3." },
      { id: "pm-tech", name: "Technical Fluency (APIs & Agile)", category: "Core", defaultHave: false, whyItMatters: "Lets you collaborate smoothly with engineers without writing production code." },
      { id: "pm-wire", name: "Quick Wireframing & Specs", category: "Tools", defaultHave: false, whyItMatters: "A rough sketch saves 1,000 words of confusion." },
    ],
    timetable: [
      { id: "pm-t1", week: "Week 1–2", title: "Product Sense & Teardowns", normalTask: "Write 2 one-page teardowns of apps you use daily: user goal, friction, and 1 high-impact fix.", busyWeekTask: "Jot down 3 bullet points on why one favorite feature works so well.", baseMinutes: 60 },
      { id: "pm-t2", week: "Week 3–5", title: "Writing Clean PRDs & User Stories", normalTask: "Draft a full 1-page PRD with problem statement, success metrics, and out-of-scope list.", busyWeekTask: "Write just the 4-line Problem Statement section (15 mins).", baseMinutes: 60 },
      { id: "pm-t3", week: "Week 6–8", title: "Product Analytics & Experimentation", normalTask: "Map an AARRR funnel and design 1 A/B test hypothesis with primary & guardrail metrics.", busyWeekTask: "Pick 1 North Star metric for Spotify or Duolingo and explain why.", baseMinutes: 60 },
      { id: "pm-t4", week: "Week 9–12", title: "Mock APM Interviews & Portfolio", normalTask: "Practice 6 product-design and estimation prompts aloud and publish your PM portfolio.", busyWeekTask: "Outline one 5-minute product sense answer on paper.", baseMinutes: 60 },
    ],
    resources: [
      { title: "Product School Free Guides", provider: "Product School", type: "Guide", url: "https://productschool.com/resources", duration: "Self-paced" },
      { title: "Lenny's Podcast Highlights", provider: "YouTube", type: "Playlist", url: "https://www.youtube.com/@LennysPodcast", duration: "Ongoing" },
      { title: "Exponent Free PM Interview Prep", provider: "Exponent", type: "Guide", url: "https://www.tryexponent.com/guides/pm", duration: "10 hrs" },
    ],
    miniProjects: [
      { title: "Feature Launch PRD + Prototype", summary: "Identify a retention gap in a student app, interview 6 users, and author a complete launch spec.", skillsUsed: ["PRD Writing", "Prioritization", "Metrics"], resumeBullet: "Authored an end-to-end PRD and RICE roadmap after 6 user interviews, defining success KPIs and MVP scope for a student collaboration feature." },
    ],
  },
  {
    id: "ai-ml-engineer",
    title: "AI / ML Engineer",
    tagline: "Build intelligent systems, LLM workflows, and predictive models that scale.",
    matchTag: "Frontier Tech • Deep Problem Solving",
    avgEntrySalary: "$85k – $120k",
    timeToJobReady: "5–8 months",
    codingLevel: "Heavy",
    creativityLevel: "Medium",
    bestFor: "Analytical builders excited by Python, math intuition, and applied AI apps.",
    keywords: ["ai", "ml", "machine learning", "artificial intelligence", "deep learning", "llm", "data scientist", "python"],
    dayInTheLife: {
      morning: "Evaluate last night's model run or LLM prompt benchmark — check accuracy, latency, and failure cases.",
      midday: "Write Python data pipelines, refine retrieval/embedding quality, and test new features on a validation set.",
      afternoon: "Wrap the model behind a clean API endpoint and collaborate with product engineers to ship it safely.",
      realityCheck: "Real AI work is 80% data quality, evaluation harnesses, and software engineering — and 20% model tuning.",
    },
    skills: [
      { id: "ai-python", name: "Python Programming", category: "Core", defaultHave: true, whyItMatters: "The native language of virtually all ML libraries and AI tooling." },
      { id: "ai-math", name: "Linear Algebra & Probability Intuition", category: "Core", defaultHave: false, whyItMatters: "Helps you diagnose why a model overfits or drifts." },
      { id: "ai-ml", name: "Scikit-Learn & Classical ML", category: "Core", defaultHave: false, whyItMatters: "Many real business problems are solved best with gradient boosting, not giant neural nets." },
      { id: "ai-dl", name: "PyTorch & Neural Networks", category: "Tools", defaultHave: false, whyItMatters: "Essential for deep learning, vision, and modern transformers." },
      { id: "ai-llm", name: "LLM Apps, RAG & Evals", category: "Core", defaultHave: false, whyItMatters: "The fastest-growing hiring skill for applied AI engineers in 2026." },
    ],
    timetable: [
      { id: "ai-t1", week: "Week 1–3", title: "Python, NumPy & Pandas Fluency", normalTask: "Clean 2 datasets and visualize feature distributions in Jupyter.", busyWeekTask: "Practice 3 NumPy array slicing exercises (15 mins).", baseMinutes: 90 },
      { id: "ai-t2", week: "Week 4–7", title: "Classical ML with Scikit-Learn", normalTask: "Train, cross-validate, and compare Logistic Regression vs Random Forest on a real dataset.", busyWeekTask: "Review precision vs recall with one 10-min visual guide.", baseMinutes: 90 },
      { id: "ai-t3", week: "Week 8–12", title: "Deep Learning & Applied LLM Systems", normalTask: "Build a small RAG Q&A assistant over study notes with an evaluation test set.", busyWeekTask: "Write 5 test questions for your evaluation set (15 mins).", baseMinutes: 90 },
      { id: "ai-t4", week: "Week 13–16", title: "Ship & Document AI Portfolio", normalTask: "Deploy an interactive demo on Hugging Face Spaces with clear metrics.", busyWeekTask: "Document model limitations and latency metrics in your README.", baseMinutes: 75 },
    ],
    resources: [
      { title: "fast.ai Practical Deep Learning", provider: "fast.ai", type: "Course", url: "https://course.fast.ai/", duration: "30 hrs" },
      { title: "Andrej Karpathy — Neural Networks Zero to Hero", provider: "YouTube", type: "Playlist", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", duration: "16 hrs" },
      { title: "Kaggle Intro to Machine Learning", provider: "Kaggle", type: "Interactive", url: "https://www.kaggle.com/learn/intro-to-machine-learning", duration: "5 hrs" },
    ],
    miniProjects: [
      { title: "Course Notes RAG Study Assistant", summary: "Index lecture PDFs with embeddings, build semantic search, and measure answer faithfulness across 30 test queries.", skillsUsed: ["Python", "Embeddings", "Evaluation"], resumeBullet: "Built a semantic RAG assistant over 120+ lecture slides with a 30-query eval harness, improving citation accuracy from 64% to 91%." },
    ],
  },
];

export function getCareerById(id: string): CareerTrack | undefined {
  return CAREER_TRACKS.find((track) => track.id === id);
}