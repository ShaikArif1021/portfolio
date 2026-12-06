// Grounded Resume RAG (Retrieval-Augmented Generation) Knowledge Base & Retrieval Engine
// Source of truth: Naikoti Arif's verified resume PDF.

export const RESUME_PROFILE = {
  fullName: "Naikoti Arif",
  alias: "Shaik Arif",
  location: "Hyderabad, Telangana",
  phone: "+91 8688562916",
  email: "shaikarif21178@gmail.com",
  linkedin: "https://www.linkedin.com/in/shaik-arif-a35821314",
};

export const RESUME_CHUNKS = [
  {
    id: "identity_contact",
    source: "Resume • Header & Contact",
    title: "Identity & Contact Details",
    keywords: [
      "name", "who", "naikoti", "shaik", "arif", "contact", "phone", "mobile",
      "number", "call", "email", "mail", "gmail", "linkedin", "reach", "hire",
      "location", "city", "hyderabad", "telangana", "address", "where",
    ],
    content:
      "Naikoti Arif (LinkedIn: www.linkedin.com/in/shaik-arif-a35821314). Location: Hyderabad, Telangana. Phone: +91 8688562916. Email: shaikarif21178@gmail.com.",
    answer:
      "Name: Naikoti Arif\nLocation: Hyderabad, Telangana\nPhone: +91 8688562916\nEmail: shaikarif21178@gmail.com\nLinkedIn: linkedin.com/in/shaik-arif-a35821314",
  },
  {
    id: "summary",
    source: "Resume • Professional Summary",
    title: "Professional Summary",
    keywords: [
      "summary", "about", "profile", "overview", "bio", "introduce", "introduction",
      "background", "who", "strength", "strengths", "why", "hire", "developer",
      "debugging", "analytical", "problem",
    ],
    content:
      "Developer with hands-on practice in Python, JavaScript, SQL, Java, C, HTML, and CSS through structured technical training and project work. Skilled in ReactJS, Bootstrap, database design, relational data modelling, schema design, normalization, and SQL query development. Applied these skills in an Article Management System and continues to strengthen full-stack development skills through NxtWave MERN Stack training. Strong problem-solving, debugging, and analytical skills.",
    answer:
      "Naikoti Arif is a developer based in Hyderabad, Telangana with hands-on practice in Python, JavaScript, SQL, Java, C, HTML, and CSS. He is skilled in ReactJS, Bootstrap, relational database design, data modelling, schema normalization, and SQL query development—applied in his Article Management System project—and is currently strengthening his full-stack skills through NxtWave MERN Stack training.",
  },
  {
    id: "skills_frontend",
    source: "Resume • Technical Skills (Frontend)",
    title: "Frontend Skills",
    keywords: [
      "frontend", "front", "ui", "web", "react", "reactjs", "javascript", "js",
      "html", "css", "bootstrap", "responsive", "design", "skills", "stack",
    ],
    content:
      "Frontend: ReactJS, JavaScript, HTML, CSS, Bootstrap, Responsive Web Design.",
    answer:
      "Frontend Skills: ReactJS, JavaScript, HTML, CSS, Bootstrap, and Responsive Web Design.",
  },
  {
    id: "skills_backend_db",
    source: "Resume • Technical Skills (Backend & Database)",
    title: "Backend & Database Skills",
    keywords: [
      "backend", "back", "server", "node", "nodejs", "postgresql", "postgres",
      "sql", "dbms", "relational", "database", "mern", "progress", "skills", "stack",
    ],
    content:
      "Backend & Database: SQL, DBMS, Relational Database Design; Node.js and PostgreSQL (in progress via MERN training).",
    answer:
      "Backend & Database: SQL, DBMS, and Relational Database Design, with Node.js and PostgreSQL currently in progress via his MERN Stack training.",
  },
  {
    id: "skills_sql_design",
    source: "Resume • Technical Skills (Database Design & SQL)",
    title: "Database Design & SQL Expertise",
    keywords: [
      "database", "db", "sql", "modelling", "modeling", "schema", "normalization",
      "entity", "er", "primary", "foreign", "key", "keys", "relationships",
      "constraints", "integrity", "joins", "join", "subqueries", "subquery", "crud",
      "query", "queries", "optimization",
    ],
    content:
      "Database Design & SQL: Data Modelling, Schema Design, Database Normalization, Entity-Relationship (ER) Modelling, Primary and Foreign Keys, Table Relationships, Constraints, Data Integrity, Joins, Subqueries, CRUD Operations.",
    answer:
      "Database Design & SQL: Data Modelling, Schema Design, Database Normalization, Entity-Relationship (ER) Modelling, Primary & Foreign Keys, Table Relationships, Constraints, Data Integrity, Joins, Subqueries, and CRUD Operations.",
  },
  {
    id: "skills_languages",
    source: "Resume • Technical Skills (Languages)",
    title: "Programming Languages",
    keywords: [
      "programming", "language", "languages", "code", "coding", "python", "java",
      "c", "javascript", "js", "skills",
    ],
    content: "Programming Languages: Python, Java, C, JavaScript.",
    answer: "Programming Languages: Python, Java, C, and JavaScript.",
  },
  {
    id: "skills_tools",
    source: "Resume • Technical Skills (Tools)",
    title: "Analytics & Productivity Tools",
    keywords: [
      "tool", "tools", "power", "bi", "powerbi", "tableau", "excel", "word",
      "powerpoint", "ms", "office", "visualization", "analytics", "data",
    ],
    content: "Tools: Power BI, Tableau, MS Excel, MS Word, PowerPoint.",
    answer: "Tools: Power BI, Tableau, MS Excel, MS Word, and PowerPoint.",
  },
  {
    id: "skills_core_soft",
    source: "Resume • Technical Skills (Core CS & Soft Skills)",
    title: "Core CS & Soft Skills",
    keywords: [
      "core", "cs", "dsa", "data", "structures", "algorithms", "dbms", "soft",
      "communication", "team", "collaboration", "time", "management", "adaptability",
      "problem", "solving", "strengths",
    ],
    content:
      "Core CS: Data Structures & Algorithms, Database Management Systems. Soft Skills: Problem-Solving, Communication, Team Collaboration, Time Management, Adaptability.",
    answer:
      "Core CS: Data Structures & Algorithms, Database Management Systems.\nSoft Skills: Problem-Solving, Communication, Team Collaboration, Time Management, and Adaptability.",
  },
  {
    id: "project_article_mgmt",
    source: "Resume • Projects",
    title: "Article Management System Project",
    keywords: [
      "project", "projects", "work", "built", "portfolio", "article", "management",
      "system", "php", "sql", "filter", "date", "week", "month", "year", "crud",
    ],
    content:
      "Article Management System: Designed a normalized SQL database and PHP/JavaScript interface to store, filter, and retrieve articles by date, week, month, and year. Applied relational data modelling, schema design, and SQL queries to support structured article management and efficient retrieval. Technologies Used: SQL, HTML, CSS, JavaScript, PHP.",
    answer:
      "Project on Resume — Article Management System:\n• Designed a normalized SQL database and PHP/JavaScript interface to store, filter, and retrieve articles by date, week, month, and year.\n• Applied relational data modelling, schema design, and SQL queries for structured article management and efficient retrieval.\n• Technologies Used: SQL, HTML, CSS, JavaScript, PHP.",
  },
  {
    id: "edu_mern",
    source: "Resume • Education (MERN Training)",
    title: "Pursuing MERN Stack Development",
    keywords: [
      "mern", "nxtwave", "ccbp", "ccbpian", "training", "ongoing", "pursuing",
      "course", "bootcamp", "fullstack", "full", "stack", "education",
    ],
    content:
      "Pursuing MERN Stack Development at NxtWave CCBPian, Hyderabad.",
    answer:
      "Ongoing Technical Training: Pursuing MERN Stack Development at NxtWave CCBPian, Hyderabad (currently building Node.js and PostgreSQL alongside ReactJS and SQL).",
  },
  {
    id: "edu_mca",
    source: "Resume • Education (MCA)",
    title: "Master of Computer Applications (MCA)",
    keywords: [
      "mca", "master", "masters", "postgraduate", "pg", "ellenki", "patancheru",
      "2025", "2027", "pursuing", "education", "college", "degree",
    ],
    content:
      "Master of Computer Applications (MCA): Pursuing | Oct 2025 - Jun 2027 at Ellenki College of Engineering and Technology, Patancheru, Hyderabad.",
    answer:
      "Master of Computer Applications (MCA): Pursuing (Oct 2025 – Jun 2027) at Ellenki College of Engineering and Technology, Patancheru, Hyderabad.",
  },
  {
    id: "edu_bsc",
    source: "Resume • Education (B.Sc. MSCS)",
    title: "Bachelor of Science (MSCS)",
    keywords: [
      "bsc", "mscs", "bachelor", "degree", "undergraduate", "ug", "graduation",
      "college", "av", "himayatnagar", "70", "percentage", "marks", "score",
      "2022", "2025", "education",
    ],
    content:
      "Bachelor of Science (MSCS): Sep 2022 - Jun 2025 at AV College of Arts, Science and Commerce, Himayatnagar, Hyderabad | Percentage: 70%.",
    answer:
      "Bachelor of Science (MSCS): Sep 2022 – Jun 2025 at AV College of Arts, Science and Commerce, Himayatnagar, Hyderabad (Percentage: 70%).",
  },
  {
    id: "edu_inter",
    source: "Resume • Education (Intermediate)",
    title: "Intermediate (MEC)",
    keywords: [
      "intermediate", "inter", "12th", "mec", "junior", "college", "shree",
      "vardhan", "kukatpally", "81.6", "percentage", "marks", "score", "2020",
      "2022", "education",
    ],
    content:
      "Intermediate (MEC): Jun 2020 - May 2022 at Shree Vardhan Junior College, Kukatpally, Hyderabad | Percentage: 81.6%.",
    answer:
      "Intermediate (MEC): Jun 2020 – May 2022 at Shree Vardhan Junior College, Kukatpally, Hyderabad (Percentage: 81.6%).",
  },
  {
    id: "certifications",
    source: "Resume & Archive • Certifications & Achievements",
    title: "Certifications & Achievements",
    keywords: [
      "certification", "certifications", "certificate", "certificates", "cert",
      "achievements", "achievement", "award", "pantech", "power", "bi", "tableau",
      "responsive", "static", "website", "dubai", "prompters", "million", "ai",
      "prompt", "databases", "python", "nxtwave", "xpm", "30daysofcode", "coding",
      "challenge", "flexcoders", "webinar", "analytics", "2024", "2025", "2026",
    ],
    content:
      "Certifications & Achievements: 1) Programming Foundations with Python - NxtWave Intensive (Sep 21, 2026, ID: YDYUBJBTHE). 2) Introduction to Databases - NxtWave Intensive (May 24, 2026, ID: ZFPXHYUAXN; SQL, joins and query optimization). 3) XPM 4.0 Fundamentals - NxtWave CCBP 4.0 Intensive (May 23, 2026, ID: BXHGNAYLVT). 4) 1 Million Prompters Initiative - Dubai Centre for AI & Dubai Future Foundation; AI and prompt engineering. 5) Data Analytics Webinar - FlexCoders (Dec 17, 2025). 6) #30DaysOfCode Consistency Challenge - NxtWave CCBP 4.0. 7) Build Your Own Responsive Website - NxtWave Intensive (Nov 19, 2025, ID: TECCWAFQZM; Bootstrap, Flexbox). 8) Build Your Own Static Website - NxtWave Intensive (Oct 28, 2025, ID: OZKFWSBKBJ; HTML, CSS, Bootstrap). 9) Data Visualization with Power BI & Tableau - Pantech E-Learning (Jan 2024).",
    answer:
      "Verified Certifications & Achievements:\n1. Programming Foundations with Python — NxtWave Intensive (Sep 21, 2026)\n2. Introduction to Databases (SQL) — NxtWave Intensive (May 24, 2026)\n3. XPM 4.0 Fundamentals — NxtWave CCBP 4.0 Intensive (May 23, 2026)\n4. 1 Million Prompters Initiative — Dubai Centre for AI & Dubai Future Foundation\n5. Data Analytics Webinar — FlexCoders (Dec 17, 2025)\n6. #30DaysOfCode Consistency Challenge — NxtWave CCBP 4.0\n7. Build Your Own Responsive Website — NxtWave Intensive (Nov 19, 2025)\n8. Build Your Own Static Website — NxtWave Intensive (Oct 28, 2025)\n9. Data Visualization with Power BI & Tableau — Pantech E-Learning (Jan 2024)",
  },
  {
    id: "additional",
    source: "Resume • Additional Information",
    title: "Languages Known & Interests",
    keywords: [
      "additional", "languages", "speak", "spoken", "english", "hindi", "telugu",
      "interests", "interest", "hobbies", "hobby", "cooking", "travelling",
      "travel", "cricket", "kabaddi", "sports", "free", "personal",
    ],
    content:
      "Languages Known: English, Hindi, Telugu. Interests: Cooking, Travelling, Cricket, Kabaddi, Exploring Tech Tools.",
    answer:
      "Languages Known: English, Hindi, and Telugu.\nInterests: Cooking, Travelling, Cricket, Kabaddi, and Exploring Tech Tools.",
  },
];

// Synonym expansion map for natural visitor/recruiter queries
const SYNONYMS = {
  phone: ["contact", "phone", "number"],
  mobile: ["contact", "phone", "number"],
  call: ["contact", "phone", "number"],
  whatsapp: ["contact", "phone", "number"],
  num: ["phone", "number"],
  no: ["phone", "number"],
  email: ["contact", "email", "gmail"],
  mail: ["contact", "email", "gmail"],
  gmail: ["contact", "email"],
  reach: ["contact", "email", "phone", "linkedin"],
  hire: ["summary", "contact", "skills"],
  city: ["location", "hyderabad"],
  live: ["location", "hyderabad"],
  from: ["location", "hyderabad"],
  address: ["location", "hyderabad"],
  college: ["mca", "bsc", "intermediate", "education"],
  university: ["mca", "bsc", "education"],
  school: ["intermediate", "education"],
  study: ["mca", "bsc", "mern", "education"],
  studies: ["mca", "bsc", "mern", "education"],
  qualification: ["mca", "bsc", "intermediate", "education"],
  qualifications: ["mca", "bsc", "intermediate", "education"],
  masters: ["mca", "education"],
  master: ["mca", "education"],
  postgrad: ["mca", "education"],
  pg: ["mca", "education"],
  bachelor: ["bsc", "education"],
  bachelors: ["bsc", "education"],
  grad: ["bsc", "education"],
  graduated: ["bsc", "education"],
  graduation: ["bsc", "education"],
  degree: ["bsc", "mca", "education"],
  ug: ["bsc", "education"],
  "12th": ["intermediate", "mec", "education"],
  twelfth: ["intermediate", "mec", "education"],
  inter: ["intermediate", "mec", "education"],
  marks: ["percentage", "bsc", "intermediate"],
  score: ["percentage", "bsc", "intermediate"],
  cgpa: ["percentage", "bsc", "intermediate"],
  gpa: ["percentage", "bsc", "intermediate"],
  percent: ["percentage", "bsc", "intermediate"],
  ongoing: ["mern", "mca", "pursuing"],
  current: ["mern", "mca", "pursuing"],
  currently: ["mern", "mca", "pursuing"],
  training: ["mern", "nxtwave"],
  course: ["mern", "nxtwave", "certifications"],
  courses: ["mern", "nxtwave", "certifications"],
  cert: ["certifications"],
  certs: ["certifications"],
  certificate: ["certifications"],
  certificates: ["certifications"],
  awards: ["certifications"],
  tech: ["skills", "stack", "frontend", "backend", "languages", "tools"],
  stack: ["skills", "frontend", "backend", "mern"],
  technologies: ["skills", "frontend", "backend", "languages", "tools"],
  technology: ["skills", "frontend", "backend", "languages", "tools"],
  js: ["javascript"],
  reactjs: ["react", "reactjs"],
  react: ["react", "reactjs", "frontend"],
  node: ["node", "nodejs", "backend"],
  nodejs: ["node", "nodejs", "backend"],
  postgres: ["postgres", "postgresql", "backend"],
  postgresql: ["postgres", "postgresql", "backend"],
  db: ["database", "sql", "dbms"],
  databases: ["database", "sql", "dbms"],
  rdbms: ["database", "sql", "relational", "dbms"],
  er: ["er", "entity", "database"],
  dsa: ["dsa", "algorithms", "structures"],
  powerbi: ["power", "bi", "tools"],
  bi: ["power", "bi", "tools"],
  excel: ["excel", "tools"],
  ppt: ["powerpoint", "tools"],
  speak: ["spoken", "languages", "english", "hindi", "telugu"],
  speaks: ["spoken", "languages", "english", "hindi", "telugu"],
  tongue: ["languages", "english", "hindi", "telugu"],
  hobby: ["hobbies", "interests"],
  hobbies: ["hobbies", "interests"],
  sports: ["cricket", "kabaddi", "interests"],
  built: ["project", "article"],
  work: ["project", "summary"],
  experience: ["summary", "project", "mern"],
  bio: ["summary", "identity"],
  resume: ["summary", "skills", "education"],
  cv: ["summary", "skills", "education"],
};

const STOPWORDS = new Set([
  "what", "is", "are", "was", "were", "the", "a", "an", "of", "in", "on", "at",
  "to", "for", "with", "and", "or", "does", "do", "did", "can", "could", "would",
  "should", "has", "have", "had", "he", "his", "him", "she", "her", "you", "your",
  "me", "my", "tell", "give", "show", "know", "knows", "about", "any", "some",
  "please", "arif", "shaik", "naikoti", "from", "there", "how", "which", "where",
  "when", "who", "whom", "all", "list",
]);

// Known technologies & entities for grounded "Does he know X?" checks
const VERIFIED_SKILLS_LOOKUP = [
  { names: ["python"], label: "Python", note: "Listed under Programming Languages & NxtWave Python certification (Sep 2026)" },
  { names: ["java"], label: "Java", note: "Listed under Programming Languages" },
  { names: ["c"], label: "C", note: "Listed under Programming Languages" },
  { names: ["javascript", "js"], label: "JavaScript", note: "Listed under Frontend & Programming Languages, and used in Article Management System" },
  { names: ["react", "reactjs"], label: "ReactJS", note: "Listed under Frontend skills" },
  { names: ["html", "html5"], label: "HTML", note: "Listed under Frontend skills & Responsive Website Development certification" },
  { names: ["css", "css3"], label: "CSS", note: "Listed under Frontend skills & Responsive Website Development certification" },
  { names: ["bootstrap"], label: "Bootstrap", note: "Listed under Frontend skills & Responsive Website Development certification" },
  { names: ["sql"], label: "SQL", note: "Strong focus in Database Design & SQL (Joins, Subqueries, Normalization, ER Modelling, CRUD) + NxtWave Databases certification" },
  { names: ["dbms", "database", "databases"], label: "DBMS / Database Design", note: "Data Modelling, Schema Design, Normalization, ER Modelling, Primary & Foreign Keys, Constraints, Data Integrity" },
  { names: ["php"], label: "PHP", note: "Used alongside SQL/JS/HTML/CSS in his Article Management System project" },
  { names: ["power bi", "powerbi"], label: "Power BI", note: "Listed under Tools & Pantech E-Learning certification (Jan 2024)" },
  { names: ["tableau"], label: "Tableau", note: "Listed under Tools & Pantech E-Learning certification (Jan 2024)" },
  { names: ["excel", "ms excel"], label: "MS Excel", note: "Listed under Tools" },
  { names: ["word", "ms word"], label: "MS Word", note: "Listed under Tools" },
  { names: ["powerpoint", "ppt"], label: "PowerPoint", note: "Listed under Tools" },
  { names: ["dsa", "data structures", "algorithms"], label: "Data Structures & Algorithms", note: "Listed under Core CS" },
  { names: ["prompt engineering", "ai", "prompters"], label: "AI & Prompt Engineering", note: "1 Million Prompters Initiative (Dubai Centre for AI & Dubai Future Foundation)" },
];

const IN_PROGRESS_SKILLS_LOOKUP = [
  { names: ["node", "nodejs", "node.js"], label: "Node.js", note: "Currently in progress via NxtWave MERN Stack training" },
  { names: ["postgres", "postgresql"], label: "PostgreSQL", note: "Currently in progress via NxtWave MERN Stack training" },
  { names: ["mern"], label: "MERN Stack", note: "Currently pursuing MERN Stack Development at NxtWave CCBPian, Hyderabad" },
];

const UNLISTED_TECH_TERMS = [
  "docker", "kubernetes", "k8s", "aws", "azure", "gcp", "terraform", "rust",
  "golang", "go", "ruby", "rails", "angular", "vue", "svelte", "flutter",
  "kotlin", "swift", "django", "flask", "fastapi", "spring", "springboot",
  "graphql", "redis", "kafka", "elasticsearch", "typescript", "nextjs", "next.js",
  "mongodb", "express", "expressjs", "tailwind", "c++", "cpp", "csharp", "c#",
  "dotnet", ".net", "laravel", "pytorch", "tensorflow", "machine learning",
];

function tokenize(text) {
  const raw = text
    .toLowerCase()
    .replace(/c\+\+/g, "cpp")
    .replace(/c#/g, "csharp")
    .replace(/node\.js/g, "nodejs")
    .replace(/next\.js/g, "nextjs")
    .replace(/[^a-z0-9.+%\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const expanded = [];
  for (const token of raw) {
    const clean = token.replace(/^\.+|\.+$/g, "");
    if (!clean) continue;
    expanded.push(clean);
    if (SYNONYMS[clean]) {
      expanded.push(...SYNONYMS[clean]);
    }
  }
  return { raw, expanded };
}

function buildIdfMap() {
  const docCount = RESUME_CHUNKS.length;
  const df = new Map();
  for (const chunk of RESUME_CHUNKS) {
    const uniqueTerms = new Set([
      ...chunk.keywords,
      ...chunk.title.toLowerCase().split(/\W+/),
      ...chunk.content.toLowerCase().split(/\W+/),
    ]);
    for (const term of uniqueTerms) {
      if (!term) continue;
      df.set(term, (df.get(term) || 0) + 1);
    }
  }
  const idf = new Map();
  for (const [term, freq] of df.entries()) {
    idf.set(term, Math.log(1 + (docCount - freq + 0.5) / (freq + 0.5)));
  }
  return idf;
}

const IDF_MAP = buildIdfMap();

function scoreChunks(query) {
  const { raw, expanded } = tokenize(query);
  const meaningful = expanded.filter((t) => !STOPWORDS.has(t));
  const queryTerms = meaningful.length > 0 ? meaningful : raw;
  const lowerQuery = query.toLowerCase();

  const scored = RESUME_CHUNKS.map((chunk) => {
    let score = 0;
    const kwSet = new Set(chunk.keywords);
    const titleWords = new Set(chunk.title.toLowerCase().split(/\W+/).filter(Boolean));
    const contentWords = chunk.content.toLowerCase().split(/\W+/).filter(Boolean);
    const contentCounts = new Map();
    for (const w of contentWords) {
      contentCounts.set(w, (contentCounts.get(w) || 0) + 1);
    }

    for (const term of queryTerms) {
      const idf = IDF_MAP.get(term) || 1.2;
      if (kwSet.has(term)) {
        score += 3.2 * idf;
      }
      if (titleWords.has(term)) {
        score += 2.6 * idf;
      }
      const tf = contentCounts.get(term) || 0;
      if (tf > 0) {
        score += (1.8 * tf) / (tf + 0.8) * idf;
      }
    }

    // Exact multi-word phrase boosts
    if (lowerQuery.includes("power bi") && (chunk.id === "skills_tools" || chunk.id === "certifications")) {
      score += 5;
    }
    if (lowerQuery.includes("article management") && chunk.id === "project_article_mgmt") {
      score += 8;
    }
    if ((lowerQuery.includes("all skills") || lowerQuery === "skills" || lowerQuery.includes("technical skills")) && chunk.id.startsWith("skills_")) {
      score += 4;
    }
    if ((lowerQuery.includes("education") || lowerQuery.includes("qualification") || lowerQuery.includes("college")) && chunk.id.startsWith("edu_")) {
      score += 3.5;
    }
    // Focused single-degree boosts so specific college/degree questions don't pull unrelated degrees
    if (/\b(mca|masters?|ellenki|patancheru)\b/i.test(lowerQuery) && chunk.id === "edu_mca") {
      score += 10;
    }
    if (/\b(bsc|mscs|bachelors?|av college|himayatnagar)\b/i.test(lowerQuery) && chunk.id === "edu_bsc") {
      score += 10;
    }
    if (/\b(intermediate|inter|12th|mec|vardhan|kukatpally)\b/i.test(lowerQuery) && chunk.id === "edu_inter") {
      score += 10;
    }
    if (/\b(mern|nxtwave|ccbp|ccbpian)\b/i.test(lowerQuery) && chunk.id === "edu_mern") {
      score += 8;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function detectSpecificSkillProbe(query) {
  const lower = query
    .toLowerCase()
    .replace(/node\.js/g, "nodejs")
    .replace(/next\.js/g, "nextjs");
  const isQuestionAboutSkill =
    /\b(know|knows|known|familiar|experience|experienced|work|worked|use|used|skill|skills|can|does|good at|proficient|has)\b/.test(lower) ||
    lower.trim().split(/\s+/).length <= 3;

  if (!isQuestionAboutSkill) return null;

  const verifiedHits = [];
  for (const item of VERIFIED_SKILLS_LOOKUP) {
    if (item.names.some((n) => new RegExp(`(^|\\W)${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\W|$)`, "i").test(lower))) {
      verifiedHits.push(item);
    }
  }

  const progressHits = [];
  for (const item of IN_PROGRESS_SKILLS_LOOKUP) {
    if (item.names.some((n) => new RegExp(`(^|\\W)${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\W|$)`, "i").test(lower))) {
      progressHits.push(item);
    }
  }

  const unlistedHits = [];
  for (const term of UNLISTED_TECH_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`(^|\\W)${escaped}(\\W|$)`, "i").test(lower)) {
      unlistedHits.push(term);
    }
  }

  if (verifiedHits.length === 0 && progressHits.length === 0 && unlistedHits.length === 0) {
    return null;
  }

  return { verifiedHits, progressHits, unlistedHits };
}

export function queryResumeRag(rawQuery) {
  const query = (rawQuery || "").trim();
  if (!query) {
    return {
      answer:
        "Please ask a question about Naikoti Arif's resume—such as his skills, education, certifications, project, or contact details.",
      sources: ["Resume • Overview"],
      matched: false,
    };
  }

  const lower = query.toLowerCase();

  // 1. Friendly conversational greetings / thanks
  if (/^(hi|hello|hey|hii|yo|namaste|good morning|good afternoon|good evening)[!.\s]*$/i.test(lower)) {
    return {
      answer:
        "Hello! I'm AURA, trained on Naikoti Arif's resume. Ask me anything about his technical skills, education (MCA / B.Sc. / Intermediate), NxtWave MERN Stack training, Article Management System project, certifications, languages, or contact details!",
      sources: ["Resume • Header & Summary"],
      matched: true,
    };
  }
  if (/^(thanks|thank you|thx|ok|okay|cool|great|awesome)[!.\s]*$/i.test(lower)) {
    return {
      answer:
        "You're welcome! Let me know if you'd like to check anything else from Naikoti Arif's resume or reach him at shaikarif21178@gmail.com / +91 8688562916.",
      sources: ["Resume • Header & Contact"],
      matched: true,
    };
  }

  // 2. Broad category shortcuts when visitor asks for full education or all skills
  const asksAllEducation =
    /\b(education|academic|academics|qualifications|qualification|studies|study|degrees|college|colleges|percentages?)\b/i.test(lower) &&
    !/\b(mca|master|ellenki|bsc|mscs|av college|intermediate|inter|12th|mec|vardhan)\b/i.test(lower);

  if (asksAllEducation) {
    const eduChunks = RESUME_CHUNKS.filter((c) => c.id.startsWith("edu_"));
    return {
      answer:
        "Education & Ongoing Training from Naikoti Arif's resume:\n" +
        eduChunks.map((c) => `• ${c.answer}`).join("\n"),
      sources: eduChunks.map((c) => c.source),
      matched: true,
    };
  }

  const asksAllSkills =
    /\b(skills?|tech stack|technologies|capabilities|what can he do)\b/i.test(lower) &&
    !/\b(soft|tool|tools|power bi|tableau|excel|php|c\b|java\b|python\b)\b/i.test(lower) &&
    !detectSpecificSkillProbe(query)?.unlistedHits?.length;

  if (asksAllSkills) {
    const skillChunks = RESUME_CHUNKS.filter((c) => c.id.startsWith("skills_"));
    return {
      answer:
        "Technical & Soft Skills listed on Naikoti Arif's resume:\n" +
        skillChunks.map((c) => `• ${c.answer}`).join("\n"),
      sources: skillChunks.map((c) => c.source),
      matched: true,
    };
  }

  // 3. Specific "Does he know X?" grounded probe
  const probe = detectSpecificSkillProbe(query);
  if (probe && (probe.unlistedHits.length > 0 || probe.verifiedHits.length > 0 || probe.progressHits.length > 0)) {
    const lines = [];
    const sources = new Set();

    for (const hit of probe.verifiedHits) {
      lines.push(`Yes — ${hit.label} is on Arif's resume (${hit.note}).`);
      sources.add("Resume • Technical Skills");
    }
    for (const hit of probe.progressHits) {
      lines.push(`In progress — ${hit.label}: ${hit.note}.`);
      sources.add("Resume • Backend & MERN Training");
    }
    if (probe.unlistedHits.length > 0) {
      const unlistedDisplay = probe.unlistedHits.map((t) => t.toUpperCase()).join(", ");
      const mernRelated = probe.unlistedHits.some((t) => t === "mongodb" || t === "express" || t === "expressjs");
      if (mernRelated) {
        lines.push(
          `${unlistedDisplay} is not listed separately as a completed skill on his resume yet, though he is currently pursuing MERN Stack Development at NxtWave CCBPian (with Node.js and PostgreSQL noted as in progress).`
        );
        sources.add("Resume • Education (MERN Training)");
      } else {
        lines.push(
          `${unlistedDisplay} is not listed on Naikoti Arif's current resume. His verified skills include Python, Java, C, JavaScript, ReactJS, Bootstrap, HTML, CSS, SQL/DBMS, Power BI, and Tableau (with Node.js & PostgreSQL in progress).`
        );
        sources.add("Resume • Technical Skills");
      }
    }

    if (lines.length > 0) {
      return {
        answer: lines.join("\n\n"),
        sources: Array.from(sources),
        matched: probe.verifiedHits.length > 0 || probe.progressHits.length > 0,
      };
    }
  }

  // 4. General BM25 / weighted chunk retrieval
  const scored = scoreChunks(query);
  const topScore = scored[0]?.score || 0;

  if (topScore < 1.8) {
    // Check if query asks about unmentioned personal/HR facts (salary, age, years of experience, etc.)
    if (/\b(salary|ctc|pay|compensation|age|dob|birth|married|visa|years of experience|yoe)\b/i.test(lower)) {
      return {
        answer:
          "That detail isn't included on Naikoti Arif's resume. For hiring or role-specific discussions, you can contact him directly at shaikarif21178@gmail.com or +91 8688562916.",
        sources: ["Resume • Header & Contact"],
        matched: false,
      };
    }

    return {
      answer:
        "I checked Naikoti Arif's resume, and I couldn't find an exact match for that question. Here's a quick overview: he is an MCA student (2025–2027) in Hyderabad pursuing MERN Stack Development at NxtWave, skilled in Python, JavaScript, ReactJS, SQL/DBMS, Java, C, Power BI, and Tableau, with an Article Management System project. You can also reach him at shaikarif21178@gmail.com or +91 8688562916.",
      sources: ["Resume • Professional Summary", "Resume • Contact"],
      matched: false,
    };
  }

  // Assemble top 1–3 high-relevance chunks above threshold
  const threshold = Math.max(2.0, topScore * 0.58);
  const selected = scored.filter((item) => item.score >= threshold).slice(0, 3);

  const answer =
    selected.length === 1
      ? selected[0].chunk.answer
      : selected.map((item) => item.chunk.answer).join("\n\n");

  return {
    answer,
    sources: selected.map((item) => item.chunk.source),
    matched: true,
  };
}
