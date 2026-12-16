// ============================================================
// portfolioData.js — Peddireddy Ajay Portfolio Data
// This file controls ALL the text and links on the website.
// ============================================================

export const personalInfo = {
  name: "Peddireddy Ajay",
  firstName: "Peddireddy Ajay",
  brandName: "Peddireddy Ajay", // shown in the preloader, navbar and footer
  title: "Data Analyst",
  location: "Kakinada, India",
  phone: "+91 9494052276",
  emails: {
    primary: "peddireddyajay21@gmail.com",
    secondary: "",
  },
  summary:
    "Analytical Data Analyst proficient in SQL, Python, Power BI, and Tableau across data preparation, statistical modeling, and KPI reporting. Experienced in uncovering revenue, margin, and risk drivers from complex datasets and delivering stakeholder-ready dashboards that guide operational improvements.",
  resumeUrl: "/Resume.pdf", // put the PDF inside /public
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/PeddireddyAjay",
  linkedin: "https://www.linkedin.com/in/peddireddy-ajay/",
  instagram: "https://instagram.com",
};

export const heroContent = {
  greeting: "Hi, I'm Peddireddy Ajay",
  titleHighlight: "Data Analyst",
  subtitle:
    "Analytical Data Analyst proficient in SQL, Python, Power BI, and Tableau—uncovering revenue, margin, and risk drivers through stakeholder-ready dashboards.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:peddireddyajay21@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  // HTML is allowed here (it is rendered with dangerouslySetInnerHTML)
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Peddireddy Ajay</span>, an analytical Data Analyst based in Kakinada, India, holding a B.E in Computer Science & Engineering from Prathyusha Engineering College (CGPA: 7.92/10). Proficient in SQL, Python, Power BI, Tableau, DAX, and Power Query M across data preparation, statistical modeling, and KPI reporting, I uncover revenue, margin, and risk drivers from complex datasets to deliver stakeholder-ready dashboards. Certified by IIT Madras (12-week NPTEL course "The Joy of Computing Using Python") and experienced as a Data Analyst Intern at TAP Academy.`,
  techStack: ["SQL", "Python", "Power BI", "Tableau", "DAX", "Excel"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world products",
  description:
    "A structured analytical workflow from raw data auditing and modeling to executive-ready dashboards.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "Define business KPIs, audit raw data sources, and spot duplicates, outliers, or tracking gaps.",
    },
    {
      number: "02",
      title: "Design",
      text: "Architect relational data models, Calendar tables, and multi-page executive dashboard wireframes.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Clean data with Python, Pandas, Power Query M, and SQL; write DAX measures for revenue and margin metrics.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Deliver interactive Power BI and Tableau dashboards that surface root-cause insights for operational decisions.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Querying & Programming",
      skills: [
        { name: "SQL (Advanced)" },
        { name: "Python" },
        { name: "DAX" },
        { name: "Power Query M" },
      ],
    },
    {
      title: "Data Analysis & Libraries",
      skills: [
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "Data Cleaning" },
      ],
    },
    {
      title: "BI & Visualization Tools",
      skills: [
        { name: "Power BI" },
        { name: "Tableau" },
        { name: "Matplotlib" },
        { name: "Seaborn" },
        { name: "Excel (Advanced Pivot Tables, XLOOKUP)" },
      ],
    },
    {
      title: "Databases & Warehousing",
      skills: [{ name: "MySQL" }],
    },
    {
      title: "Analytical Competencies",
      skills: [
        { name: "Exploratory Data Analysis (EDA)" },
        { name: "Statistical & A/B Testing" },
        { name: "KPI & Executive Dashboarding" },
      ],
    },
    {
      title: "Tools & Environments",
      skills: [
        { name: "Jupyter Notebooks" },
        { name: "Google Colab" },
        { name: "Git" },
        { name: "GitHub" },
      ],
    },
  ],
};

export const leadershipList = [
  {
    title: "Data Analytics & Tech Club",
    description:
      "Organized analytical workshops, peer coding sessions, and data challenges for computer science students.",
    role: "Student Coordinator",
    badge: "Leadership",
  },
  {
    title: "College Technical Symposium",
    description:
      "Coordinated technical events, project showcases, and student participant registrations at Prathyusha Engineering College.",
    role: "Event Organizer",
    badge: "Engagement",
  },
];

export const internshipsList = [
  {
    organization: "TAP Academy · Bengaluru, India",
    role: "Data Analyst Intern",
    duration: "June 2026 – December 2026",
    skills: [
      "Collected, cleaned, organized, and preprocessed datasets using Excel, SQL, and Python to ensure accuracy and consistency.",
      "Performed data analysis using SQL queries, Excel functions, and Python to identify trends, patterns, and meaningful insights.",
      "Created interactive dashboards and visual reports using Power BI to present KPIs and simplify complex datasets.",
      "Executed practical data analytics projects involving data cleaning, exploratory data analysis, reporting, and visualization.",
    ],
    tech: ["SQL", "Python", "Power BI", "Excel", "EDA"],
  },
];

export const softSkillsList = [
  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Collaborating across teams to translate business requirements into reliable analytical solutions.",
  },
  {
    name: "Analytical Thinking",
    icon: "📈",
    desc: "Performing root-cause margin, outlier, and trend analysis across complex multi-table datasets.",
  },
  {
    name: "Adaptability",
    icon: "🔄",
    desc: "Quickly adopting new BI platforms, data models, statistical workflows, and domain schemas.",
  },
  {
    name: "Time Management",
    icon: "⏱️",
    desc: "Prioritizing data preparation, validation, and executive reporting to deliver insights on schedule.",
  },
];

export const projects = [
  {
    id: "hr-workforce-analytics",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "HR Workforce Analytics Dashboard",
    description:
      "Built a 3-page Power BI report covering workforce overview, salary vs. experience, and department performance using employee and calendar tables. Created DAX measures for headcount, yearly hires, average experience, and ratings with filters for department, city, year, and rating; identified a 52L salary outlier skewing average pay and introduced median plus outlier-excluded metrics across experience bands.",
    techTags: ["Power BI", "Advanced Excel", "Data Modeling", "DAX"],
    links: { github: "https://github.com/PeddireddyAjay", demo: "" },
    isFlagship: true,
  },
  {
    id: "retail-bi-report",
    number: "02",
    badge: null,
    title: "Retail Business Intelligence Report",
    description:
      "Developed an end-to-end Retail Business Intelligence project using Python, SQL, Excel, and Power BI to analyze large-scale retail transaction data. Performed data cleaning, preprocessing, duplicate removal, and quality checks in Python and Pandas, queried sales, revenue trends, customer behavior, and product performance in SQL, and built an interactive Power BI KPI dashboard.",
    techTags: ["Python", "Pandas", "SQL", "Power BI", "Advanced Excel"],
    links: { github: "https://github.com/PeddireddyAjay", demo: "" },
    isFlagship: false,
  },
  {
    id: "restaurant-profitability-dashboard",
    number: "03",
    badge: null,
    title: "Restaurant Operations & Profitability Dashboard",
    description:
      "Audited and cleaned 1,500 restaurant order records in Power Query, resolving duplicates and invalid transactions with custom status flags. Designed a relational Power BI data model with a Calendar table and 18 DAX measures tracking net revenue, variable costs, contribution profit, and refund rates, plus a custom DAX Profit Bridge waterfall chart uncovering third-party delivery margin erosion across a 3-page interactive dashboard.",
    techTags: ["Power BI", "Power Query", "Data Modeling", "DAX", "Advanced Excel"],
    links: { github: "https://github.com/PeddireddyAjay", demo: "" },
    isFlagship: false,
  },
];

// Used only by the optional Certificates component (bonus step)
export const certificates = {
  featured: [
    {
      name: "The Joy of Computing Using Python (12-Week NPTEL Certification)",
      issuer: "IIT Madras",
      icon: "🏅",
    },
  ],
  viewAllUrl: "https://www.linkedin.com/in/peddireddy-ajay/",
};

export const education = {
  degree: "B.E in Computer Science & Engineering",
  institution: "Prathyusha Engineering College, Tiruvallur, India",
  cgpa: "7.92 / 10",
  graduation: "2022 – 2026",
  twelfth: "Narayana Junior College, Kakinada — Intermediate (2020–2022) | CGPA: 786/1000",
  tenth: "Sri Chaitanya Techno School, Kakinada — SSC (2019–2020) | CGPA: 595/600",
};

export const footerContent = {
  taglines: [
    "DATA ANALYST",
    "SQL · PYTHON · POWER BI · TABLEAU",
    "UNCOVERING REVENUE & MARGIN DRIVERS",
  ],
  credential: "B.E COMPUTER SCIENCE & ENGINEERING",
  copyright: "© 2026 PEDDIREDDY AJAY | Built with React",
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
