// ─────────────────────────────────────────────────────────────
//  All of Faza's portfolio content lives in this one file.
//  Edit text, links and image paths here — the UI updates itself.
//  Images live in /public (e.g. /public/projects, /public/certificates).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Faza E Badar",
  shortName: "Faza",
  initials: "FB",
  role: "AI Engineer & Researcher",
  location: "Lahore, Punjab, Pakistan",
  status: "Open to Research & AI Roles · Lahore, Pakistan",
  headline: { lead: "AI Engineer &", highlight: "Research", tail: "-Driven Developer" },
  rotatingRoles: [
    "Agentic AI Systems",
    "Machine Learning",
    "Generative AI",
    "Computer Vision",
    "Trustworthy AI Research",
  ],
  summary:
    "Software Engineering graduate (CGPA 3.61/4.00) building intelligent, trustworthy AI systems — from multi-agent pipelines and deep reinforcement learning to research on software-repair evidence integrity born at the IBM Bob 2.0 Hackathon.",
  tags: ["AI / ML", "Generative AI", "Agentic Systems", "Computer Vision", "Research"],
  // Replace /public/profile.webp with Faza's real photo (square, ≥ 800×800) — keep the same name.
  photo: "/profile.webp",
  resume: "/Faza_E_Badar_CV.pdf",
  email: "fazaebadar@gmail.com",
  phone: "+92 303 4145112",
  whatsapp: "923034145112",
  facultyProfile: "https://sai.umt.edu.pk/ai/Academics/Faculty/Faza-E-Badar.aspx",
  socials: {
    github: "https://github.com/fazaebadar",
    linkedin: "https://www.linkedin.com/in/faza-e-badar",
    kaggle: "https://www.kaggle.com/fazaebadar",
    leetcode: "https://leetcode.com/u/fazaebadar/",
    discord: "https://discordapp.com/users/1552377888911921336",
  },
  linkedinExperience: "https://www.linkedin.com/in/faza-e-badar/details/experience/",
  mapEmbed:
    "https://www.google.com/maps?q=University+of+Management+and+Technology+Lahore&z=12&output=embed",
};

export const stats = [
  { value: 3.61, decimals: 2, suffix: "", label: "CGPA / 4.00", icon: "graduation" },
  { value: 3, decimals: 0, suffix: "", label: "Research Papers", icon: "flask" },
  { value: 7, decimals: 0, suffix: "+", label: "AI Projects Built", icon: "code" },
  { value: 15, decimals: 0, suffix: "+", label: "Certifications & Badges", icon: "award" },
] as const;

// Tech marquee rows (icon keys map to icons in components/icons.tsx)
export const marqueeRows: string[][] = [
  ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "OpenAI GPT", "LangChain", "Pinecone", "Hugging Face", "YOLO", "OpenCV", "Keras", "Streamlit"],
  ["FastAPI", "Pydantic", "Pandas", "NumPy", "Plotly", "Jupyter", "Google Colab", "Kaggle", "n8n", "Docker", "GitHub Actions", "Next.js", "TypeScript", "Solidity"],
];

export const skillTabs: { id: string; label: string; items: string[] }[] = [
  { id: "ml", label: "Machine & Deep Learning", items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "CNNs", "LSTMs", "Transfer Learning", "Deep RL (DQN)"] },
  { id: "genai", label: "Generative & Agentic AI", items: ["OpenAI GPT", "LangChain", "Multi-Agent Systems", "RAG", "Pinecone", "Prompt Engineering", "Text-to-Speech", "n8n"] },
  { id: "cv", label: "Computer Vision", items: ["OpenCV", "YOLO", "Image Processing", "Object Detection", "Segmentation", "Video Analysis"] },
  { id: "nlp", label: "NLP", items: ["Text Preprocessing", "Sentiment Analysis", "Hugging Face", "Prompt Engineering", "LLM Evaluation"] },
  { id: "lang", label: "Programming", items: ["Python", "C++", "Java", "SQL", "TypeScript", "Solidity"] },
  { id: "backend", label: "Backend & APIs", items: ["FastAPI", "Pydantic", "Flask", "Streamlit", "REST APIs", "SQLite", "Docker", "Postman"] },
  { id: "data", label: "Data & Visualization", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Excel"] },
  { id: "tools", label: "Tools & Platforms", items: ["Jupyter", "Google Colab", "GitHub", "VS Code", "PyCharm", "Streamlit", "Docker", "Kaggle", "LeetCode"] },
];

// About Me section
export const about = {
  photo: "/gallery/graduation-5.webp",
  photoAlt: "Faza receiving her Bachelor of Software Engineering degree on stage at the UMT convocation",
  caption: "Receiving my degree · UMT Convocation 2026",
  intro: "Hi, I'm Faza — an AI engineer, researcher and educator from Lahore.",
  paragraphs: [
    "I graduated in Software Engineering from the University of Management and Technology with a CGPA of 3.61, finishing my last two semesters at 3.90 and 3.86 — on a 50% merit scholarship I kept all the way through.",
    "Today I work as a Lab Engineer at UMT's School of AI, guiding students through machine learning, computer vision and image processing in Python. Outside the lab I build multi-agent systems at international hackathons, and I co-authored a paper on verifying AI-assisted code repairs that is now submitted to the Journal of Systems and Software.",
    "What drives me is simple: AI should be trustworthy, not just impressive — and the best way to learn it is to build it, test it honestly and teach it to others.",
  ],
  facts: [
    { label: "Based in", value: "Lahore, Pakistan" },
    { label: "Currently", value: "Lab Engineer · UMT School of AI" },
    { label: "Degree", value: "BS Software Engineering · CGPA 3.61" },
    { label: "Focus", value: "Trustworthy AI · Agents · ML" },
    { label: "Open to", value: "Graduate study, research & AI roles" },
    { label: "Research", value: "1 journal submission · 2 manuscripts" },
  ],
};

export const journey =
  "Software Engineering graduate from UMT with hands-on experience in Artificial Intelligence, Machine Learning, Generative AI and Agentic Systems. I build multi-agent tools, train reinforcement-learning agents, teach AI and Computer Vision labs as a Lab Engineer, and contribute to research on trustworthy software repair. My goal: develop impactful, intelligent technologies that solve complex real-world problems and push scientific innovation forward.";

export const experience = [
  {
    role: "Lab Engineer",
    org: "University of Management and Technology (UMT)",
    period: "Oct 2026 — Present",
    place: "Onsite · Lahore",
    link: "https://sai.umt.edu.pk/ai/Academics/Faculty/Faza-E-Badar.aspx",
    linkLabel: "Faculty profile",
    points: [
      "Conduct lab sessions in Artificial Intelligence, Computer Vision, Programming Fundamentals, OOP and DSA.",
      "Guide students implementing AI/ML algorithms, computer-vision and image-processing applications in Python.",
      "Run robotics labs in simulation environments and design hands-on exercises across AI, ML, CV, DSA and OOP.",
    ],
  },
  {
    role: "Teacher Assistant",
    org: "University of Management and Technology (UMT)",
    period: "Until Apr 2026",
    place: "Onsite · Lahore",
    points: [
      "Assisted teaching Data Structures & Algorithms and ICT — arrays, linked lists, networks, data communication.",
      "Helped students debug, optimise and improve the efficiency of their C++ solutions.",
      "Managed labs, prepared quizzes and activities, and gave feedback to build technical confidence.",
    ],
  },
  {
    role: "Vice President — Women in Engineering",
    org: "IEEE Student Branch, UMT",
    period: "Oct 2024 — Oct 2026",
    place: "Leadership",
    link: "https://www.linkedin.com/posts/faza-e-badar_ieee-volunteering-activity-7365711082000203776-ETZX",
    linkLabel: "IEEE volunteering certificate",
    points: [
      "Led initiatives promoting women's participation in engineering and technology.",
      "Organised technical workshops, networking events, and the annual WIE student conferences and seminars.",
      "Coordinated with IEEE national and international chapters on collaborative events.",
    ],
  },
  {
    role: "Trainer",
    org: "iCodeGuru",
    period: "Flexible",
    place: "Mentoring",
    link: "https://docs.google.com/spreadsheets/d/1bufzoOMDxI8pF-lmkp0q_1c5yt7iI4phUXk8C9hiP6s/edit?usp=drive_link",
    points: [
      "Ran interactive LeetCode problem-solving sessions on arrays, linked lists and trees.",
      "Mentored students for technical interviews, improving their problem-solving speed and confidence.",
    ],
  },
  {
    role: "Peer Tutor — Machine Learning",
    org: "University of Management and Technology (UMT)",
    period: "Mar 2025 — Jun 2025",
    place: "Tutoring",
    linkLabel: "Star Peer Tutor certificate",
    link: "https://www.linkedin.com/posts/faza-e-badar_peertutoring-machinelearning-ai-activity-7378522019702747136-G1do",
    points: [
      "Taught supervised and unsupervised learning, neural networks, model training and evaluation.",
      "Helped peers build ML projects with scikit-learn, NumPy and Pandas.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Software Engineering",
  school: "University of Management and Technology (UMT), Lahore",
  period: "Oct 2022 — Sep 2026",
  cgpa: "3.61 / 4.00",
  fyp: "Fully Automated AI-Powered Business Client Hunting & Outreach Automation for Freelancers and Agencies",
  link: "https://www.linkedin.com/school/umt-official/",
  creditHours: 132,
  // From the official UMT transcript: semester GPA (sgpa) and cumulative GPA (cgpa)
  semesters: [
    { term: "Fall 22", sgpa: 3.52, cgpa: 3.52 },
    { term: "Spr 23", sgpa: 3.62, cgpa: 3.57 },
    { term: "Fall 23", sgpa: 3.36, cgpa: 3.5 },
    { term: "Spr 24", sgpa: 3.66, cgpa: 3.54 },
    { term: "Fall 24", sgpa: 3.58, cgpa: 3.55 },
    { term: "Spr 25", sgpa: 3.43, cgpa: 3.53 },
    { term: "Fall 25", sgpa: 3.9, cgpa: 3.58 },
    { term: "Spr 26", sgpa: 3.86, cgpa: 3.61 },
  ],
  coursework: [
    { name: "Natural Language Processing", grade: "A" },
    { name: "Machine Learning", grade: "A-" },
    { name: "Data Science Tools", grade: "A-" },
    { name: "Data Mining", grade: "A-" },
    { name: "Final Year Project I & II", grade: "A" },
    { name: "Software Quality Engineering", grade: "A" },
    { name: "Formal Methods in SE", grade: "A" },
    { name: "Probability & Statistics", grade: "A" },
    { name: "Linear Algebra", grade: "A" },
    { name: "Operations Research", grade: "A" },
  ],
};

// Graduation & life moments (shown as a photo gallery)
export const gallery = {
  title: "Graduation Day",
  subtitle: "Bachelor of Software Engineering · UMT Lahore · Class of 2026",
  photos: [
    { src: "/gallery/graduation-2.webp", alt: "Faza tossing her graduation cap" },
    { src: "/gallery/graduation-1.webp", alt: "Faza in her UMT graduation gown" },
    { src: "/gallery/graduation-4.webp", alt: "Faza wearing her graduation sash and medals" },
    { src: "/gallery/graduation-3.webp", alt: "Faza holding her graduation cap" },
  ],
};

// "Learning in public" — LinkedIn posts / learning milestones
export const updates = [
  {
    title: "Learning Never Stops — Exploring Pydantic with FastAPI",
    date: "2026",
    image: "/certificates/pydantic-fastapi.webp",
    summary:
      "Another milestone in my backend development journey: I learned Pydantic — the data-validation library at the heart of FastAPI — and practised every concept through hands-on assignments and coding exercises.",
    learned: ["Pydantic fundamentals", "Data validation & parsing", "Field validators", "Model validators", "Computed fields", "Nested models", "Serialization"],
    gained: [
      "Cleaner, more structured code",
      "Efficient validation of API requests & responses",
      "Reusable, scalable data models",
      "Custom validation rules for real-world scenarios",
      "Production-ready FastAPI applications",
    ],
    tags: ["Python", "FastAPI", "Pydantic", "Backend Development", "APIs", "Learning In Public"],
    link: "https://www.linkedin.com/in/faza-e-badar/recent-activity/all/",
  },
];

export const researchInterests = [
  "Trustworthy & Verifiable AI",
  "Agentic & Multi-Agent Systems",
  "AI-Assisted Software Repair",
  "Generative AI & LLM Evaluation",
  "Computer Vision",
  "Reinforcement Learning",
  "AI for Social Good & Climate",
];

export const research = [
  {
    title: "Beyond Regression Tests: Evidence Integrity and Specification-Based Repair Validation",
    status: "Submitted · Journal of Systems and Software",
    venue: "Submitted to the Journal of Systems and Software (Elsevier) on 21 November 2026",
    image: "/projects/proofpatch-lablab.webp",
    authors: "Mohammad Aazam (Nazarbayev University), Mirza Yasir Abdullah Baig (University of Lahore), Faza E Badar (UMT)",
    summary:
      "Grew out of ProofPatch at the IBM Bob 2.0 Hackathon. The paper separates artifact integrity from oracle adequacy: consistent evidence and passing tests do not prove a repair covers every relevant behaviour. Phase 1 replayed 55 BugsInPy cases (46 reproducible pairs, 460 ablation observations); Phase 2 attempted 41 cases across three more projects (18 pairs, 180 observations).",
    metrics: [
      { k: "96", v: "BugsInPy cases" },
      { k: "64", v: "Repair pairs" },
      { k: "640", v: "Observations" },
    ],
    contribution: "Co-author — checked and validated the ProofPatch software and the evidence that the repair preserves the lost record",
    link: "https://github.com/aazamcs/proofpatch",
    linkLabel: "Code & artifact",
    extra: { href: "https://lablab.build/ai-hackathons/ibm-bob-2-hackathon/proofpatch/proofpatch-fix-bugs-show-proof", label: "Hackathon demo" },
  },
  {
    title: "Audit-Grounded Outreach: Design and Controlled Evaluation of AI Client Hunter",
    status: "Manuscript",
    venue: "Final Year Project research · UMT",
    image: "/projects/client-hunter.webp",
    authors: "Faza E Badar et al. (UMT)",
    summary:
      "Design and controlled evaluation of an AI platform that discovers businesses, audits their websites across six technical dimensions, and grounds personalised LLM outreach in real audit evidence.",
    metrics: [
      { k: "6", v: "Audit dimensions" },
      { k: "LLM", v: "Outreach engine" },
    ],
    contribution: "Built the website-audit module; authored the manuscript",
    link: "https://drive.google.com/file/d/11LFfYUexHlv5gCyD2-x8P7t6LR8TTies/view?usp=drive_link",
    linkLabel: "Read paper",
    extra: { href: "https://fyp-pied-seven.vercel.app/", label: "Live app" },
  },
  {
    title: "pakPOL: Manages Crime, So You Don't Have To!",
    status: "Manuscript",
    venue: "Crime-management platform paper",
    image: "/projects/pakpol-cover.webp",
    authors: "pakPOL team",
    summary:
      "A crime-management platform paper — project documentation transformed into a structured academic manuscript with technical inputs from senior team members.",
    metrics: [],
    contribution: "Prepared and structured the research paper",
    link: "https://docs.google.com/document/d/15h8kv5h5vN0zEa9afyhVZFow0wgObafB/edit?usp=drive_link",
    linkLabel: "Read paper",
  },
] as {
  title: string; status: string; venue: string; image: string; authors: string; summary: string;
  metrics: { k: string; v: string }[]; contribution: string; link: string; linkLabel: string;
  extra?: { href: string; label: string };
}[];

export type Project = {
  title: string;
  tagline: string;
  category: ("AI Agents" | "Machine Learning" | "Full Stack" | "Hackathon")[];
  image: string;
  tech: string[];
  points: string[];
  code?: string;
  demo?: string;
  badge?: string;
};

export const projects: Project[] = [
  {
    title: "ProofPatch",
    tagline: "Fix bugs. Show proof. Evidence-based verification for AI-assisted code repair.",
    category: ["Hackathon", "AI Agents"],
    image: "/projects/proofpatch-lablab.webp",
    tech: ["Python", "Streamlit", "Pytest", "IBM Bob"],
    badge: "IBM Bob 2.0 Hackathon",
    points: [
      "Built the Streamlit interface comparing original, repaired and deliberately incorrect implementations.",
      "Worked on independent acceptance testing and verification result visualisation.",
      "Deployed on Streamlit Community Cloud and prepared the technical demo and submission.",
    ],
    code: "https://github.com/aazamcs/proofpatch",
    demo: "https://lablab.build/ai-hackathons/ibm-bob-2-hackathon/proofpatch/proofpatch-fix-bugs-show-proof",
  },
  {
    title: "AI Client Hunter",
    tagline: "AI-powered business discovery, website audits and personalised outreach for freelancers.",
    category: ["AI Agents", "Full Stack"],
    image: "/projects/client-hunter.webp",
    tech: ["Next.js", "LLMs", "OpenStreetMap", "Python"],
    badge: "Final Year Project",
    points: [
      "Conceived the idea and co-designed the lead discovery → enrichment → qualification → outreach pipeline.",
      "Independently built the Website Audit Module: SEO, HTTPS/TLS, response time, responsiveness, social links, image accessibility.",
      "Designed audit scoring that turns weaknesses into actionable recommendations for LLM-written outreach.",
    ],
    code: "https://github.com/HafizTayyabNasir/FYP",
    demo: "https://fyp-pied-seven.vercel.app/",
  },
  {
    title: "SonicGuide AI",
    tagline: "Multi-agent system generating personalised, immersive audio tours for any destination.",
    category: ["Hackathon", "AI Agents"],
    image: "/projects/sonicguide-lablab.webp",
    tech: ["OpenAI GPT", "Multi-Agent", "Text-to-Speech", "Python"],
    points: [
      "Specialised agents for architecture, history, culture and culinary exploration, coordinated by an orchestrator.",
      "GPT models + text-to-speech produce natural narration with real-time web search.",
      "Exports downloadable MP3 tours tailored to each traveller's interests.",
    ],
    code: "https://github.com/Fazaebadar/Sonic_Guide.ai",
    demo: "https://lablab.build/ai-hackathons/internet-of-agents/pak-agents/sonicguide-ai-immersive-global-audio-tour-agent",
    badge: "lablab.ai",
  },
  {
    title: "EcoShield AI",
    tagline: "Climate-resilience & flood-preparedness platform with blockchain-verified community action.",
    category: ["Full Stack", "AI Agents"],
    image: "/projects/ecoshield.webp",
    tech: ["Next.js", "TypeScript", "React Three Fiber", "Solidity"],
    points: [
      "AI-assisted flood-preparedness guidance with interactive 3D neighbourhood visualisation.",
      "Real-time weather forecasts via Open-Meteo APIs.",
      "Tamper-evident community records using SHA-256 hashing and Solidity contracts on Ethereum Sepolia.",
    ],
    code: "https://github.com/Fazaebadar/EcoShield-AI",
  },
  {
    title: "AURA Trading Agent",
    tagline: "Autonomous Unified Risk & Alpha Agent — explainable multi-agent paper trading.",
    category: ["AI Agents", "Machine Learning"],
    image: "/projects/aura.webp",
    tech: ["Python", "Alpaca API", "SQLite", "Streamlit"],
    points: [
      "Market, Strategy and Critic agents analyse conditions and generate trade decisions.",
      "Deterministic risk engine validates confidence, risk-to-reward, position sizing and exposure.",
      "SMA, RSI, MACD, ATR indicators with SQLite decision logs and a Streamlit monitoring dashboard.",
    ],
    code: "https://github.com/Fazaebadar/AURA-Alpaca-AI-Project",
  },
  {
    title: "Snake Game AI",
    tagline: "A Deep Q-Learning agent that teaches itself to play Snake through trial and error.",
    category: ["Machine Learning"],
    image: "/projects/snake-rl.webp",
    tech: ["PyTorch", "DQN", "Pygame", "Matplotlib"],
    points: [
      "Experience replay, epsilon-greedy exploration and reward shaping for stable learning.",
      "Real-time training plots tracking score progression across episodes.",
      "Auto-checkpoints the model each time it beats its high score — CPU friendly.",
    ],
    code: "https://github.com/Fazaebadar/Snake-Game-Reinforcement-Project",
  },
  {
    title: "MediBot",
    tagline: "End-to-end RAG medical chatbot for preliminary symptom guidance.",
    category: ["Hackathon", "AI Agents", "Full Stack"],
    image: "/projects/medibot-lablab.webp",
    tech: ["LangChain", "OpenAI GPT", "Pinecone", "Flask", "AWS"],
    badge: "lablab.ai",
    points: [
      "Symptom-based diagnosis and treatment suggestions grounded in a medical knowledge base.",
      "LangChain orchestration with Pinecone vector search and context-aware conversations.",
      "Dockerised and deployed with AWS EC2/ECR via a GitHub Actions CI/CD pipeline.",
    ],
    code: "https://github.com/Fazaebadar/End-to-End-Medical-Chatbot",
    demo: "https://lablab.build/ai-hackathons/co-creating-with-gpt-5/pak-ai-developers/end-to-end-ai-powered-medical-chatbot",
  },
];

export const projectFilters = ["All Projects", "AI Agents", "Machine Learning", "Full Stack", "Hackathon"] as const;

export const hackathons = [
  {
    title: "IBM Bob 2.0 Hackathon",
    project: "ProofPatch — Fix Bugs. Show Proof.",
    date: "25–27 September 2026",
    type: "International Hackathon",
    image: "/certificates/lablab-ibm-bob.webp",
    org: "lablab.ai × IBM",
    desc: "Co-built an AI-assisted debugging and verification workflow with IBM Bob. The work grew into a research paper on evidence integrity and oracle adequacy.",
    link: "https://lablab.build/ai-hackathons/ibm-bob-2-hackathon/proofpatch/proofpatch-fix-bugs-show-proof",
    code: "https://github.com/aazamcs/proofpatch",
  },
  {
    title: "lablab.ai — Co-Creating with GPT-5",
    project: "MediBot — End-to-End Medical Chatbot",
    date: "18–24 August 2025",
    type: "Online Hackathon · Team Pak AI Developers",
    image: "/projects/medibot-lablab.webp",
    org: "lablab.ai × NativelyAI",
    desc: "Shipped a RAG-powered medical assistant with LangChain, Pinecone and OpenAI, deployed through a full CI/CD pipeline on AWS.",
    link: "https://lablab.build/ai-hackathons/co-creating-with-gpt-5/pak-ai-developers/end-to-end-ai-powered-medical-chatbot",
    code: "https://github.com/Fazaebadar/End-to-End-Medical-Chatbot",
  },
  {
    title: "Internet of Agents Hackathon @Solana Skyline",
    project: "SonicGuide AI — Immersive Global Audio Tour Agent",
    date: "14–21 September 2025",
    type: "Online Hackathon · Team PAK AGENTS",
    image: "/projects/sonicguide-lablab.webp",
    org: "lablab.ai × NativelyAI",
    desc: "Co-built a multi-agent audio-tour platform where History, Architecture, Culinary and Culture agents craft immersive tours, served through a Streamlit interface.",
    link: "https://lablab.build/ai-hackathons/internet-of-agents/pak-agents/sonicguide-ai-immersive-global-audio-tour-agent",
    code: "https://github.com/Fazaebadar/Sonic_Guide.ai",
  },
  {
    title: "ICTSE 2025 Quiz Competition",
    project: "1st Position · Cash Prize",
    date: "2025",
    type: "Competition — Winner",
    image: "/certificates/ictse-ceremony.webp",
    org: "International Conference on Trends in Software Engineering, UMT",
    desc: "Secured first place in the quiz competition at ICTSE 2025, held at the University of Management and Technology.",
    link: "https://www.linkedin.com/posts/faza-e-badar_ictse2025-umt-sst-activity-7396906548515487744-UveT",
  },
];

// Achievements & certificates. `images` can hold more than one picture (shown as a gallery).
export const achievements: { title: string; issuer: string; kind: string; images: string[]; link?: string }[] = [
  {
    title: "Winner — ICTSE 2025 Quiz Competition",
    issuer: "International Conference on Trends in Software Engineering · UMT SST",
    kind: "Award",
    images: ["/certificates/ictse-trophy.webp", "/certificates/ictse-ceremony.webp"],
    link: "https://www.linkedin.com/posts/faza-e-badar_ictse2025-umt-sst-activity-7396906548515487744-UveT",
  },
  {
    title: "IBM Bob 2.0 Hackathon — Certificate of Completion",
    issuer: "lablab.ai × NativelyAI · 25–27 Sep 2026",
    kind: "Hackathon",
    images: ["/certificates/lablab-ibm-bob.webp"],
    link: "https://lablab.build/u/@fazaebadar/ai-hackathons/ibm-bob-2-hackathon/certificate",
  },
  {
    title: "Data Analysis with Python",
    issuer: "Cognitive Class · IBM Developer Skills Network · Jul 2025",
    kind: "Certificate",
    images: ["/certificates/ibm-data-analysis.webp"],
    link: "https://courses.cognitiveclass.ai/certificates/9bdb44ca1de2427b9187778695efdded",
  },
  {
    title: "IEEE Volunteering — Vice Chair, WIE",
    issuer: "IEEE · UMT Lahore · Jul 2024 – Jul 2025",
    kind: "Leadership",
    images: ["/certificates/ieee-volunteering.webp"],
    link: "https://www.linkedin.com/posts/faza-e-badar_ieee-volunteering-activity-7365711082000203776-ETZX",
  },
  {
    title: "Star Peer Tutor — Machine Learning",
    issuer: "UMT Peer Tutoring Program · Spring 2025",
    kind: "Recognition",
    images: ["/certificates/peer-tutor.webp"],
    link: "https://www.linkedin.com/posts/faza-e-badar_peertutoring-machinelearning-ai-activity-7378522019702747136-G1do",
  },
  {
    title: "LeetCode 50 Days Badge 2025",
    issuer: "LeetCode · Solving problems 50+ days in 2025 · Oct 2025",
    kind: "Badge",
    images: ["/certificates/leetcode-50-days-badge.webp", "/certificates/leetcode-50-days.webp"],
    link: "https://leetcode.com/u/fazaebadar/",
  },
  {
    title: "LeetCode October 2025 Badge",
    issuer: "LeetCode · Monthly daily-challenge badge · Oct 2025",
    kind: "Badge",
    images: ["/certificates/leetcode-oct-2025-badge.webp"],
    link: "https://leetcode.com/u/fazaebadar/",
  },
  {
    title: "Pydantic with FastAPI",
    issuer: "Self-directed learning · Backend development milestone",
    kind: "Learning",
    images: ["/certificates/pydantic-fastapi.webp"],
    link: "https://www.linkedin.com/in/faza-e-badar/recent-activity/all/",
  },
  {
    title: "50% Merit-Based Scholarship",
    issuer: "University of Management and Technology — maintained through graduation",
    kind: "Scholarship",
    images: ["/certificates/scholarship-cover.webp"],
  },
  {
    title: "10 Kaggle Courses",
    issuer: "Kaggle Learn — Python, Data Science & Machine Learning",
    kind: "Certificate",
    images: ["/certificates/kaggle-cover.webp"],
    link: "https://www.kaggle.com/fazaebadar",
  },
  {
    title: "Co-Creating with GPT-5",
    issuer: "lablab.ai × NativelyAI · 18–24 Aug 2025",
    kind: "Hackathon Certificate",
    images: ["/certificates/lablab-gpt5-cert.webp"],
    link: "https://lablab.build/u/@fazaebadar/ai-hackathons/co-creating-with-gpt-5/certificate",
  },
  {
    title: "Internet of Agents Hackathon @Solana Skyline",
    issuer: "lablab.ai × NativelyAI · 14–21 Sep 2025",
    kind: "Hackathon Certificate",
    images: ["/certificates/lablab-internet-of-agents.webp"],
    link: "https://lablab.build/u/@fazaebadar/ai-hackathons/internet-of-agents/certificate",
  },
  {
    title: "Organizing Team — 5th IEEE ICIC",
    issuer: "IEEE International Conference on Innovative Computing · UMT",
    kind: "Recognition",
    images: ["/certificates/ieee-icic-cover.webp"],
    link: "https://www.linkedin.com/in/faza-e-badar/details/certifications/",
  },
];

// Recommendations & endorsements.
// Every quote below is taken word-for-word from Faza's own certificates.
// To add a personal recommendation (e.g. from LinkedIn), copy the same shape:
// { quote, name, role, org, image?, link? }
// Featured letter of recommendation (excerpts quoted word-for-word from the signed letter, 27 Nov 2026).
export const featuredRecommendation = {
  name: "Dr Mohammad Aazam",
  credentials: "Ph.D., PGCHE, FHEA",
  role: "Associate Professor, School of Computing and Artificial Intelligence",
  org: "Nazarbayev University",
  relation: "Research supervisor · ProofPatch & Pakistani legal-retrieval research",
  initials: "MA",
  date: "27 November 2026",
  excerpts: [
    "We first worked together on a project involving Pakistani legal materials and later collaborated on ProofPatch during the IBM Bob 2.0 Hackathon.",
    "At the hackathon, Faza helped check and validate the ProofPatch software. I valued her contribution to this work because the credibility of our demonstration depended on those checks.",
    "Her experience building software, checking results, and helping others learn would serve her well in a graduate program. I would gladly work with Faza again and recommend her with confidence.",
  ],
};

export const recommendations: { quote: string; name: string; role: string; org: string; link?: string; initials: string }[] = [
  {
    quote: "I would gladly work with Faza again and recommend her with confidence.",
    name: "Dr Mohammad Aazam",
    role: "Associate Professor, Nazarbayev University",
    org: "Research supervisor — ProofPatch",
    initials: "MA",
  },
  {
    quote: "For outstanding performance, attendance, successfully completing & submitting a solution based on Streamlit, Llama 3.1, GPT-5, Gemma, Gemini AI in the IBM Bob 2.0 Hackathon.",
    name: "Pawel Czech",
    role: "Founder, NativelyAI",
    org: "lablab.ai — IBM Bob 2.0 Hackathon",
    initials: "PC",
    link: "https://lablab.build/u/@fazaebadar/ai-hackathons/ibm-bob-2-hackathon/certificate",
  },
  {
    quote: "During this period, his/her services were found to be satisfactory in carrying out the following responsibilities: … Helping junior students develop a positive attitude towards learning and studying.",
    name: "Dr Asif Raza",
    role: "Rector, UMT",
    org: "UMT Peer Tutoring Program — Star Peer Tutor",
    initials: "AR",
    link: "https://www.linkedin.com/posts/faza-e-badar_peertutoring-machinelearning-ai-activity-7378522019702747136-G1do",
  },
  {
    quote: "Recognizing your service to the mission and members of IEEE.",
    name: "IEEE Women in Engineering",
    role: "Certificate of IEEE Volunteering — Vice Chair, UMT Lahore",
    org: "IEEE · Advancing Technology for Humanity",
    initials: "IE",
    link: "https://www.linkedin.com/posts/faza-e-badar_ieee-volunteering-activity-7365711082000203776-ETZX",
  },
  {
    quote: "Presented to Competition Winner — Quiz Competition.",
    name: "Department of Software Engineering",
    role: "UMT SST, in collaboration with IEEE & ACM",
    org: "ICTSE 2025 — Innovating Tomorrow's Software Today",
    initials: "SE",
    link: "https://www.linkedin.com/posts/faza-e-badar_ictse2025-umt-sst-activity-7396906548515487744-UveT",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "achievements", label: "Achievements" },
  { id: "recommendations", label: "Recommendations" },
  { id: "contact", label: "Contact" },
];
