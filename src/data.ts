export const name = "Cheedalla Pavan Pratheek";
export const role = "Software Developer | Full Stack & AI";
export const email = "pavanpratheek06@gmail.com";
export const resume = "/Cheedalla-Pavan-Pratheek-Resume.pdf";
export const github = "https://github.com/PratheekCH";
export const socials = {
  GitHub: github,
  LinkedIn: "https://www.linkedin.com/in/cheedalla-pavan-pratheek/",
  LeetCode: "https://leetcode.com/u/pavanpratheek/",
  CodeChef: "https://www.codechef.com/users/pratheek06",
  Codeforces: "https://codeforces.com/profile/23501a4406",
};
export const nav = [
  "Home",
  "About",
  "Projects",
  "Skills",
  "Experience",
  "Achievements",
  "Contact",
];
export const intro =
  "I build web applications and work on AI systems that help people find and use information. I’m based in Vijayawada, India.";
export type Project = {
  slug: string;
  title: string;
  category: string;
  year: number;
  team: boolean;
  focus: string;
  summary: string;
  problem: string;
  contribution: string;
  features: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  images: [string, string][];
};
export const projects: Project[] = [
  {
    slug: "security-alert-assistant",
    focus: "Document indexing and retrieval in ChromaDB",
    title: "AI Security Alert Assistant",
    category: "Generative AI",
    year: 2026,
    team: true,
    summary:
      "A retrieval tool that turns security alerts into plain-language explanations, supporting evidence and suggested next steps.",
    problem:
      "Investigating an alert can mean searching through several documents and log files. Our team built a single query interface for looking up relevant context and summarizing an incident.",
    contribution:
      "I built the document chunking and indexing pipeline and worked on retrieval in ChromaDB. Splitting documents into smaller passages lets the assistant retrieve the sections most relevant to a question.",
    features: [
      "The pipeline processes PDF and CSV material and indexes vector embeddings in ChromaDB.",
      "Retrieval combines similarity search with rule-based evidence filtering.",
      "LangChain connects the retrieved context to an LLM through Groq. The response explains the alert, why it matters and possible next steps.",
    ],
    stack: [
      "Python",
      "LangChain",
      "ChromaDB",
      "Groq API",
      "RAG",
      "REST APIs",
      "Docker",
    ],
    repo: github + "/AI-Powered-Alert-Analysis-and-Response-Assistant",
    images: [
      [
        "alert",
        "The assistant explains a sample alert and suggests follow-up actions.",
      ],
      [
        "evidence",
        "A second query shows how the response groups context, impact and next steps.",
      ],
    ],
  },
  {
    slug: "timetide",
    focus: "MongoDB schema design, data modeling and queries",
    title: "TimeTide",
    category: "Full-stack development",
    year: 2025,
    team: true,
    summary:
      "A Pomodoro app that brings focus sessions, tasks and productivity trends into one dashboard.",
    problem:
      "A timer tells you how long you worked today. Our team wanted people to see how individual sessions add up over time and which tasks get their attention.",
    contribution:
      "I designed MongoDB schemas, modeled the application data and wrote queries. My work supported the storage and retrieval of focus sessions and their history.",
    features: [
      "Start a timed focus session, associate it with a task and track streaks.",
      "Review recent sessions, weekly progress and analytics across different time ranges.",
      "The React interface uses WebSockets for timer updates. The Express API uses JWT authentication and bcrypt password hashing.",
      "The team deployed the frontend on Vercel and the backend on Render.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "WebSockets",
      "JWT",
      "Vercel",
      "Render",
    ],
    repo: github + "/Time-Tide-Pomodoro",
    demo: "https://time-tide-pomodoro.vercel.app/",
    images: [
      ["timer", "The Pomodoro timer and task entry screen."],
      ["progress", "Weekly progress and recent focus sessions."],
      [
        "analytics",
        "Time filters and summary statistics on the analytics dashboard.",
      ],
    ],
  },
  {
    slug: "pantry-management",
    focus: "Backend development with Node.js and MongoDB",
    title: "AI Pantry Manager",
    category: "Full-stack development",
    year: 2025,
    team: true,
    summary:
      "A pantry app that suggests recipes from ingredients on hand and helps people plan their shopping.",
    problem:
      "It is easy to forget what is already in the kitchen when planning meals. We wanted to make existing ingredients the starting point for recipe ideas and shopping lists.",
    contribution:
      "I contributed to the application backend using Node.js and MongoDB. Other team members handled the AI integration.",
    features: [
      "Keep track of available pantry ingredients.",
      "Get recipe recommendations based on those ingredients through the Groq API.",
      "Plan shopping lists around what is already available to help reduce food waste.",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Groq API"],
    repo: github + "/Pantry-Management-App",
    images: [],
  },
  {
    slug: "hr-letter-bot",
    focus: "Independent development of the Zoho bot",
    title: "HR Letter Generator Bot",
    category: "Workflow automation",
    year: 2026,
    team: false,
    summary:
      "A Zoho Cliq bot that turns HR information from emails and files into professional letters.",
    problem:
      "Preparing routine HR letters involves gathering details from messages and files and entering them into documents. I built a conversational way to request those letters during a Zoho student program.",
    contribution:
      "I built the bot independently using Zoho Cliq, Deluge and Zoho Writer. I connected the chat request to the document generation workflow.",
    features: [
      "Request a letter through a Zoho Cliq message or command.",
      "Use HR details supplied in emails or files.",
      "Generate offer, experience and leave letters with Zoho Writer.",
    ],
    stack: ["Zoho Cliq", "Deluge", "Zoho Writer"],
    images: [],
  },
];
export const skills = [
  ["Programming languages", "Java", "Python", "JavaScript", "C", "SQL"],
  ["Frontend", "React", "HTML5", "CSS3"],
  [
    "Backend",
    "Node.js",
    "Express",
    "FastAPI",
    "REST APIs",
    "WebSockets",
    "JWT authentication",
  ],
  ["Databases and storage", "MongoDB", "MySQL", "ChromaDB", "PL/SQL"],
  [
    "AI and machine learning",
    "Generative AI",
    "RAG",
    "LangChain",
    "Hugging Face Transformers",
    "Vector embeddings",
  ],
  [
    "Tools and platforms",
    "Git",
    "GitHub",
    "Docker",
    "Postman",
    "Vercel",
    "Render",
    "VS Code",
    "Google Colab",
  ],
  [
    "Computer science",
    "Data structures and algorithms",
    "Object-oriented programming",
    "Database systems",
    "Computer networks",
    "Operating systems",
  ],
];
export const education = [
  [
    "2023–2027",
    "B.Tech in Computer Science and Engineering (Data Science)",
    "Prasad V. Potluri Siddhartha Institute of Technology",
    "9.04 / 10 CGPA · Expected 2027",
  ],
  [
    "2021–2023",
    "Intermediate · Mathematics, Physics and Chemistry",
    "Narayana Junior College",
    "947 / 1,000 · 94.7%",
  ],
  [
    "2021",
    "Secondary School Certificate",
    "Sri Vijnana Vihara English Medium High School",
    "559 / 600 · 93.17%",
  ],
];
export const internships = [
  ["Data Engineering", "Curriculum by AWS Academy", "aws"],
  [
    "AI and Machine Learning",
    "Supported by Google for Developers · India Edu Program",
    "ai",
  ],
  [
    "Android Development",
    "Supported by Google for Developers · India Edu Program",
    "android",
  ],
];
const drive = (id: string) =>
  "https://drive.google.com/file/d/" + id + "/view?usp=sharing";
export const certificates = [
  [
    "Programming in Java",
    "NPTEL · IIT Kharagpur",
    drive("1h8d66VBwLn-glyI2kO3HqnPDZDChorgW"),
  ],
  [
    "Database Management Systems",
    "NPTEL · IIT Kharagpur",
    drive("1Ox7tj9gP190-HdkmeIJ7DI6oRdyFBBt_"),
  ],
  [
    "Foundations of R Software",
    "NPTEL · IIT Kanpur",
    drive("1VMtsSVn7ObPaNLmftXaYWEtJXt8UuNkQ"),
  ],
  ["MongoDB Node.js Developer Path", "MongoDB", ""],
  [
    "CCNA: Introduction to Networks",
    "Cisco Networking Academy",
    "/certificates/ccna-introduction-to-networks.pdf",
  ],
  [
    "Introduction to Data Science",
    "Cisco Networking Academy",
    "/certificates/cisco-introduction-to-data-science.pdf",
  ],
  [
    "Apply AI: Analyze Customer Reviews",
    "Cisco Networking Academy",
    "/certificates/apply-ai-analyze-customer-reviews.pdf",
  ],
  [
    "Linux Training",
    "EduPyramids · SINE, IIT Bombay",
    "/certificates/linux-training.pdf",
  ],
];
export const awards = [
  [
    "1st place",
    "8-hour GenAI Hackathon",
    "Our team built an AI system for analyzing cybersecurity alerts using retrieval and language models.",
  ],
  [
    "2nd place",
    "8-hour Full Stack Web Development Competition",
    "Our team built a web application within the eight-hour competition window.",
  ],
  [
    "Winner",
    "Trailing Quest · SAHE Fest",
    "Competed against more than 25 teams in algorithmic problem solving.",
  ],
];
