// ============================================================================
// PORTFOLIO DATA — single source of truth for Ahmed Elshawadfy.
// Replace these placeholders with your real details where marked with `// EDIT`.
// ============================================================================

export const profile = {
  name: "Ahmed Elshawadfy",
  fullName: "Ahmed Emad Mohamed Elshawadfy",
  tagline:
    "Computer Science Student · Machine Learning Specialisation · Data & AI Builder",
  university: "Faculty of Computers and Information, Zagazig University",
  degree: "B.Sc. in Computer Science",
  specialization: "Machine Learning",
  studyYears: "2022 — 2026",
  yearOfStudy: "Third-year student · Machine Learning track",
  location: "Egypt",
  // Profile photo (formal portrait)
  photo: "/profile/ahmed.jpg",
  // EDIT: hero intro — tweak the wording to fit how you want to introduce yourself
  intro:
    "I am a third-year Computer Science student at the Faculty of Computers and Information (Zagazig University), specialising in Machine Learning. I build end-to-end ML systems — from data wrangling and feature engineering to model training, evaluation and interactive dashboards. My flagship project, AutoValue AI, predicts used-car prices in the Egyptian market with 94.5% accuracy. I am also active in robotics competitions and quick automation workshops such as n8n.",
  // EDIT: contact info — replace remaining placeholders with your real channels
  contact: {
    email: "ahmmedshawadfy@gmail.com",
    phone: "+20 114 434 3493",
    whatsapp: "+20 114 434 3493",
    linkedin: "https://www.linkedin.com/in/ahmed-elshawadfy",
    github: "https://github.com/your-handle",
  },
};

export const stats = [
  { label: "ML projects built", value: "5", suffix: "+" },
  { label: "Best model accuracy", value: "94.5", suffix: "%" },
  { label: "Certificates", value: "3", suffix: "+" },
  { label: "Hackathon & competitions", value: "2", suffix: "+" },
];

export interface EducationItem {
  title: string;
  org: string;
  period: string;
  description: string;
  kind: "degree" | "certificate";
  image?: string;
}

export const education: EducationItem[] = [
  {
    title: "B.Sc. Computer Science — Machine Learning Track",
    org: "Faculty of Computers and Information, Zagazig University",
    period: "2022 — 2026",
    description:
      "Undergraduate programme covering programming, data structures, algorithms, databases, statistics and applied machine learning. Currently in the third year, focused on ML model development and deployment.",
    kind: "degree",
  },
  {
    title: "DEEP DIVE — n8n Workshop Certificate",
    org: "ZAG ENG Family · DEEP DIVE",
    period: "2025",
    description:
      "Successfully completed the n8n Workshop as part of the DEEP DIVE programme. Covered workflow automation, API integrations and low-code orchestration with n8n. Signed by Youssef Alsayed (President), Ali Maher (Managerial Lead) and instructors Abdallah Helal & Mahmoud Alaa Taha.",
    kind: "certificate",
    image: "/certs/deepdive-n8n.png",
  },
  {
    title: "Certificate of Appreciation — Training Journey",
    org: "Agricultural Bank of Egypt",
    period: "2022",
    description:
      "Awarded a Certificate of Appreciation by the Agricultural Bank of Egypt for outstanding participation in the Egyptian training journey during 2022. Signed by Karim Youssif, Human Resources Development Head.",
    kind: "certificate",
    image: "/certs/agri-bank-cert.jpg",
  },
];

export interface SkillGroup {
  title: string;
  icon: string;
  skills: { name: string; level: number }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Libraries",
    icon: "Code2",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 75 },
      { name: "NumPy / Pandas", level: 88 },
      { name: "scikit-learn", level: 85 },
      { name: "XGBoost", level: 82 },
      { name: "Matplotlib / Seaborn", level: 84 },
    ],
  },
  {
    title: "Machine Learning",
    icon: "BrainCircuit",
    skills: [
      { name: "Regression & Classification", level: 87 },
      { name: "Feature Engineering", level: 86 },
      { name: "Model Evaluation", level: 84 },
      { name: "Hyperparameter Tuning", level: 78 },
      { name: "Ensemble Methods", level: 82 },
      { name: "Target Encoding", level: 80 },
    ],
  },
  {
    title: "Data & Tools",
    icon: "Database",
    skills: [
      { name: "Data Cleaning", level: 88 },
      { name: "EDA", level: 86 },
      { name: "Streamlit / Dashboards", level: 82 },
      { name: "Git / GitHub", level: 75 },
      { name: "Jupyter", level: 90 },
      { name: "n8n Automation", level: 70 },
    ],
  },
  {
    title: "Domain & Soft Skills",
    icon: "Cpu",
    skills: [
      { name: "Automotive Domain", level: 80 },
      { name: "Robotics", level: 72 },
      { name: "Research", level: 78 },
      { name: "Presentation", level: 80 },
      { name: "Problem Solving", level: 85 },
      { name: "Teamwork", level: 82 },
    ],
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "n8n Workshop Participant",
    org: "ZAG ENG Family · DEEP DIVE",
    period: "2025",
    description:
      "Completed the DEEP DIVE n8n workshop — built automated workflows integrating APIs, webhooks and document processing with low-code orchestration patterns.",
    tags: ["n8n", "Automation", "Workflows", "APIs"],
  },
  {
    role: "Robotics Competition Participant",
    org: "XO INFINITY — SONIC: BOOM (Day 2)",
    period: "2025",
    description:
      "Competed in the XO INFINITY robotics competition (COMPUTATION / SONIC: BOOM). Built and fielded a robot for the balloon-pop challenge; event was supported by ITIDA, TIEC, CREATIVA, Dandara Al Ebdaa and ERIL.",
    tags: ["Robotics", "Arduino", "Competition", "Engineering"],
  },
  {
    role: "Training Journey Participant",
    org: "Agricultural Bank of Egypt",
    period: "2022",
    description:
      "Selected for the bank's training journey — recognised with a Certificate of Appreciation for outstanding participation. Exposure to enterprise IT, business processes and HR-led development.",
    tags: ["Enterprise IT", "Banking", "Soft Skills"],
  },
];

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    title: "ML Model Development",
    icon: "BrainCircuit",
    description:
      "Design and train regression or classification models on your data — from feature engineering to model selection, hyperparameter tuning and accuracy benchmarking.",
    deliverables: ["Trained model", "Accuracy report", "Feature importance", "Inference script"],
  },
  {
    title: "Data Cleaning & EDA",
    icon: "Sparkles",
    description:
      "Turn messy, real-world datasets (CSV, Excel, SQL) into analysis-ready tables, with exploratory analysis that surfaces patterns, correlations and segments.",
    deliverables: ["Cleaned dataset", "Statistical summary", "Correlation map", "Insight memo"],
  },
  {
    title: "Interactive Dashboards",
    icon: "BarChart3",
    description:
      "Build interactive dashboards (Streamlit / Plotly) that wrap your ML model behind a clean UI — like AutoValue AI's car-valuation engine.",
    deliverables: ["Streamlit app", "KPI tiles", "Predict UI", "Performance charts"],
  },
  {
    title: "Workflow Automation",
    icon: "Workflow",
    description:
      "Automate repetitive tasks and API integrations using n8n — connect tools, handle webhooks, and route data between services with low-code workflows.",
    deliverables: ["n8n workflow", "API integrations", "Webhook setup", "Documentation"],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: "Machine Learning" | "Robotics" | "Branding" | "Automation";
  summary: string;
  tags: string[];
  year: string;
  color: string;
  details: string;
  image?: string;
  gallery?: string[];
  metrics?: { label: string; value: string }[];
}

export const projects: ProjectItem[] = [
  {
    id: "p1",
    title: "AutoValue AI — Car Price Prediction",
    category: "Machine Learning",
    summary:
      "An intelligent valuation system that predicts used-car prices in the Egyptian market from brand, model, year, fuel, transmission, mileage and location.",
    tags: ["Python", "XGBoost", "Random Forest", "Streamlit", "Feature Engineering"],
    year: "2025",
    color: "#a855f7",
    details:
      "Built a full ML pipeline ending in a Streamlit dashboard. The Car Valuation Engine takes inputs (e.g. Toyota Corolla, 2021, gasoline, automatic, 55,000 km, Cairo) and returns a price band of EGP 485,000 – 510,000. Compared XGBoost (94.5% accuracy) vs Random Forest (91.2%) and ranked feature importance — model_target_encoded, brand_freq and energy_capacity dominated. Year, kilometers and brand were the most user-facing drivers.",
    image: "/projects/autovalue-dashboard.png",
    gallery: ["/projects/autovalue-dashboard.png", "/projects/autovalue-features.png"],
    metrics: [
      { label: "Best model accuracy", value: "94.5%" },
      { label: "Random Forest accuracy", value: "91.2%" },
      { label: "Example prediction", value: "EGP 485k–510k" },
      { label: "Top feature", value: "model_target_encoded" },
    ],
  },
  {
    id: "p2",
    title: "XGBoost Feature Importance Study",
    category: "Machine Learning",
    summary:
      "A focused analysis of the top 10 features driving AutoValue AI's XGBoost model — visualised as a horizontal bar chart.",
    tags: ["XGBoost", "Feature Importance", "Visualisation"],
    year: "2025",
    color: "#22d3ee",
    details:
      "Standalone analysis of which features contribute most to the XGBoost predictions. model_target_encoded dominated at ~0.30, followed by brand_freq (~0.16), energy_capacity (~0.16), car_age (~0.09) and a long tail of fuel-type one-hots (electric, CNG, diesel, hybrid, octane). The study informed the next iteration of feature engineering.",
    image: "/projects/autovalue-features.png",
    metrics: [
      { label: "Top feature score", value: "~0.30" },
      { label: "Features analysed", value: "10" },
    ],
  },
  {
    id: "p3",
    title: "XO INFINITY — SONIC: BOOM Robot",
    category: "Robotics",
    summary:
      "Competed in the XO INFINITY robotics competition (SONIC: BOOM Day 2) with a small red robot designed to pop balloons on the arena.",
    tags: ["Robotics", "Arduino", "DIY", "Competition"],
    year: "2025",
    color: "#ec4899",
    details:
      "Built a small remote-controlled robot for the SONIC: BOOM challenge on Day 2 of XO INFINITY's COMPUTATION event. The arena was filled with pink and magenta balloons; the robot had to navigate and pop as many as possible within the time limit. The competition was supported by ITIDA, TIEC, CREATIVA, Dandara Al Ebdaa and ERIL.",
    image: "/projects/xo-infinity-robot.jpg",
  },
  {
    id: "p4",
    title: "DIY Robot Car & Electronics Bench",
    category: "Robotics",
    summary:
      "Hands-on electronics and small-robot assembly — wiring, debugging and measuring with a UNI-T UT33A+ multimeter and dupont jumper harness.",
    tags: ["Electronics", "DIY", "Multimeter", "Arduino"],
    year: "2024",
    color: "#f59e0b",
    details:
      "A snapshot from my electronics bench: a small red robot car (with a black roof and yellow-black wheels) under construction on a blue worktop, alongside a UNI-T UT33A+ digital multimeter, a charger module, coloured dupont wires and a hot-melt glue gun. Part of my self-driven robotics and embedded practice.",
    image: "/projects/diy-electronics.jpg",
  },
  {
    id: "p5",
    title: "AS MOTORS — Brand Identity",
    category: "Branding",
    summary:
      "A brand-identity concept for AS MOTORS — a stylised red 'AS' wordmark with a speed-line car silhouette and silver accent arc.",
    tags: ["Branding", "Logo Design", "Identity"],
    year: "2025",
    color: "#f43f5e",
    details:
      "Designed a motorsport-inspired brand mark for AS MOTORS: bold red 'AS' letters with the word 'MOTORS' below, a red sports-car silhouette above, a silver diagonal speed arc, and a circular red outline with a blue glow halo. Created as part of a brand exploration for an automotive sales / customisation concept.",
    image: "/projects/as-motors-logo.jpg",
  },
  {
    id: "p6",
    title: "n8n Automation Workflows",
    category: "Automation",
    summary:
      "Built workflow-automation patterns with n8n during the DEEP DIVE workshop — connecting APIs, webhooks and document processing with low-code.",
    tags: ["n8n", "Automation", "Workflows", "API"],
    year: "2025",
    color: "#10b981",
    details:
      "Practical patterns built during the DEEP DIVE n8n workshop: webhook-triggered document processing, multi-step API routing, scheduled data syncs and notification chains. Earned the official DEEP DIVE participation certificate signed by the programme's president, managerial lead and n8n instructors.",
    image: "/certs/deepdive-n8n.png",
  },
];

export interface AchievementItem {
  title: string;
  org: string;
  year: string;
  icon: string;
  image?: string;
}

export const achievements: AchievementItem[] = [
  {
    title: "AutoValue AI — 94.5% Accuracy",
    org: "Personal ML project",
    year: "2025",
    icon: "Trophy",
    image: "/projects/autovalue-dashboard.png",
  },
  {
    title: "DEEP DIVE n8n Workshop",
    org: "ZAG ENG Family",
    year: "2025",
    icon: "BadgeCheck",
    image: "/certs/deepdive-n8n.png",
  },
  {
    title: "Certificate of Appreciation",
    org: "Agricultural Bank of Egypt",
    year: "2022",
    icon: "Award",
    image: "/certs/agri-bank-cert.jpg",
  },
  {
    title: "XO INFINITY — SONIC: BOOM",
    org: "Robotics competition Day 2",
    year: "2025",
    icon: "Rocket",
    image: "/projects/xo-infinity-robot.jpg",
  },
  {
    title: "AS MOTORS Brand Concept",
    org: "Branding & identity design",
    year: "2025",
    icon: "Palette",
    image: "/projects/as-motors-logo.jpg",
  },
  {
    title: "ML Specialisation Track",
    org: "Faculty of Computers and Information",
    year: "2024 — 2025",
    icon: "GraduationCap",
  },
];

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "Coming soon — testimonials from instructors, mentors and teammates will appear here once submitted.",
    name: "Awaiting feedback",
    role: "Testimonials panel",
    initials: "?",
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "training", label: "Training" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export const themes = [
  { id: "default", label: "Aurora Nebula", swatch: ["#a855f7", "#22d3ee", "#ec4899"] },
  { id: "solar", label: "Solar Gold", swatch: ["#fbbf24", "#f97316", "#ef4444"] },
  { id: "emerald", label: "Emerald Mist", swatch: ["#10b981", "#22d3ee", "#14b8a6"] },
  { id: "crimson", label: "Crimson Nebula", swatch: ["#f43f5e", "#ec4899", "#fb7185"] },
];
