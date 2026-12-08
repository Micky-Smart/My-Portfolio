export const PERSONAL_INFO = {
  brand: "MICHAEL",
  fullName: "Bello Michael Oluwatimileyin",
  shortName: "Michael",
  role: "Full-Stack Developer",
  email: "michaeltimileyin6@gmail.com",
  phone: "+2349130969981",
  phoneDisplay: "+234 913 096 9981",
  location: "Nigeria",
  cvUrl: `${import.meta.env.BASE_URL}Bello-Michael-Oluwatimileyin-CV.pdf`,
  cvFileName: "Bello-Michael-Oluwatimileyin-CV.pdf",
  socials: {
    github: "https://github.com/Micky-Smart",
    linkedin: "https://www.linkedin.com/in/michael-timileyin-17241b371/",
  },
  availability: [
    "Available for opportunities",
    "Based in Nigeria",
    "Open to remote opportunities",
  ],
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const EDUCATION = [
  {
    institution: "Aptech",
    credential: "Advanced Diploma in Software Engineering (ADSE)",
    period: "2022 – 2025",
    summary:
      "Comprehensive software engineering training covering full-stack web architecture, relational and document databases, enterprise Java application development, and structured problem-solving.",
    focusAreas: [
      "Software Engineering Principles",
      "Full-Stack Web Development",
      "Database Design & Management",
      "Enterprise Java & Servlets",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Crafting accessible, responsive, and fluid user interfaces.",
    skills: [
      { name: "HTML5", tag: "Semantic Markup" },
      { name: "CSS3", tag: "Layout & Styling" },
      { name: "JavaScript", tag: "ES6+ & DOM" },
      { name: "React.js", tag: "Component Architecture" },
      { name: "Tailwind CSS", tag: "Design Systems" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Designing reliable server-side logic and structured APIs.",
    skills: [
      { name: "Node.js", tag: "Server Runtime" },
      { name: "Express.js", tag: "Web Framework" },
      { name: "REST APIs", tag: "API Architecture" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Structuring relational schemas and real-time data stores.",
    skills: [
      { name: "MySQL", tag: "Relational SQL" },
      { name: "Firebase", tag: "Realtime & Auth" },
      { name: "MongoDB", tag: "Document NoSQL" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Maintaining clean workflows, version control, and API testing.",
    skills: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration" },
      { name: "VS Code", tag: "Development IDE" },
      { name: "Postman", tag: "API Testing" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "fandomverse",
    number: "01",
    title: "FandomVerse",
    category: "Web Platform",
    tagline: "Unified multi-medium fandom discovery hub",
    description:
      "A centralized fandom discovery platform bringing together anime, gaming, movies, television, K-pop, comics, and manga.",
    highlights: [
      "Unified cross-category discovery experience across seven entertainment domains",
      "Clean, responsive navigation structured for effortless browsing and filtering",
      "Consistent card hierarchy designed for visual clarity and content exploration",
    ],
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "REST APIs"],
    imageKey: "fandomverse",
    imageAlt:
      "FandomVerse web application interface preview showing multi-category discovery across anime, gaming, movies, and music",
    liveUrl: null,
    githubUrl: null,
    linkStatusNote: "Live demo and GitHub repository links will be added upon verification.",
  },
  {
    id: "carenest",
    number: "02",
    title: "CareNest",
    category: "Healthcare",
    tagline: "Maternal health & care coordination platform",
    description:
      "A healthcare application designed to support maternal health monitoring, appointments, emergency assistance, and health information.",
    highlights: [
      "Structured maternal health monitoring and scheduled appointment tracking",
      "Rapid-access emergency assistance workflows designed for clarity under pressure",
      "Accessible health guidance organized into clear, patient-friendly modules",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    imageKey: "carenest",
    imageAlt:
      "CareNest healthcare application interface showing maternal health monitoring, appointment scheduling, and emergency support",
    liveUrl: null,
    githubUrl: null,
    linkStatusNote: "Live demo and GitHub repository links will be added upon verification.",
  },
  {
    id: "smart-event",
    number: "03",
    title: "Smart Event Management",
    category: "Full-Stack Concept",
    tagline: "End-to-end event discovery & ticketing system",
    description:
      "An event management application concept focused on event discovery, registrations, ticket management, and organizer tools.",
    highlights: [
      "Streamlined event discovery and attendee registration flow",
      "Digital ticket management paired with structured organizer management tools",
      "Modular full-stack architecture built for clarity and scalability",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MySQL"],
    imageKey: "smart-event",
    imageAlt:
      "Smart Event Management platform preview featuring event discovery cards, ticket passes, and organizer tools",
    liveUrl: null,
    githubUrl: null,
    linkStatusNote: "Live demo and GitHub repository links will be added upon verification.",
  },
  {
    id: "secure-student-app",
    number: "04",
    title: "Student Management / Secure Student Application",
    category: "Enterprise Java",
    tagline: "Servlet-driven academic records system",
    description:
      "A Java-based student management application demonstrating servlet development and enterprise Java concepts.",
    highlights: [
      "Server-side request handling and lifecycle management with Java Servlets",
      "Structured student record operations backed by relational database persistence",
      "Applied enterprise Java architecture focused on security and maintainability",
    ],
    technologies: ["Java", "Java Servlets", "MySQL", "HTML5 / CSS3"],
    imageKey: "student-management",
    imageAlt:
      "Secure Student Application portal interface demonstrating Java servlet-based student records and access management",
    liveUrl: null,
    githubUrl: null,
    linkStatusNote: "Repository link will be added once published.",
  },
];

export const SERVICES = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Building responsive, interactive, and accessible user interfaces with React.js, modern JavaScript, and Tailwind CSS.",
    iconName: "Code2",
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    description:
      "Engineering complete web applications from clean client interfaces to Node.js backends and relational or NoSQL databases.",
    iconName: "Layers",
  },
  {
    id: "responsive",
    title: "Responsive Web Design",
    description:
      "Crafting adaptive layouts that maintain visual clarity, hierarchy, and smooth usability across desktops, tablets, and mobile devices.",
    iconName: "Smartphone",
  },
  {
    id: "api",
    title: "API Integration",
    description:
      "Connecting applications with RESTful services, third-party APIs, and structured data pipelines with reliable error handling.",
    iconName: "Workflow",
  },
  {
    id: "optimization",
    title: "Website Optimization",
    description:
      "Improving load performance, semantic structure, accessibility, and code maintainability for fast, dependable user experiences.",
    iconName: "Gauge",
  },
  {
    id: "webapp",
    title: "Web Application Development",
    description:
      "Translating real-world workflows into functional, purpose-built web applications engineered for clarity and long-term growth.",
    iconName: "AppWindow",
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Discovery",
    description: "Understanding the problem, requirements, and goals.",
  },
  {
    step: "02",
    title: "Planning",
    description: "Structuring the solution and choosing suitable technologies.",
  },
  {
    step: "03",
    title: "Development",
    description: "Building clean, responsive, and functional applications.",
  },
  {
    step: "04",
    title: "Testing & Delivery",
    description: "Testing, refining, optimizing, and delivering the finished product.",
  },
];
