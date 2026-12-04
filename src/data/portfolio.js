export const profile = {
  name: "Chandu Yadav",
  role: "Junior Executive — Web Development",
  company: "Quadigy",
  location: "Mumbai, India",
  email: "chanduy421@gmail.com",
  phone: "+91 9011402723",
  github: "https://github.com/chanduyadav23",
  linkedin: "https://www.linkedin.com/in/chanduyadavvv23/",
  projectCount: 4,
  currentWork: "Building WebsiteCare AI",
  currentWorkStatus: "Development stage",
  bio: "I’m a web developer at Quadigy, working across frontend, backend, APIs and databases. I use AI as a development assistant while independently building, understanding, modifying, debugging, testing and deploying practical web applications.",
  about: "My work spans frontend development, CMS-based websites and full-stack applications. I turn requirements into responsive interfaces, connect APIs and work with databases. I use AI as an assistant, while staying hands-on with implementation, debugging, testing and deployment. I’m currently building WebsiteCare AI alongside my day-to-day web development work.",
  education: "Bachelor of Computer Applications",
  university: "Tilak Maharashtra Vidyapeeth",
  graduation: "2021–2024",
  skills: [
    { category: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"] },
    { category: "Backend", items: ["Python", "Django", "PHP", "Node.js", "Express", "REST APIs"] },
    { category: "CMS & Data", items: ["WordPress", "MySQL", "PostgreSQL", "SQLite", "Prisma"] },
    { category: "Tools", items: ["Git", "GitHub", "Vercel", "Postman", "VS Code", "TypeScript"] }
  ]
};

export const projects = [
  {
    number: "01",
    name: "WebsiteCare AI",
    type: "WordPress security SaaS · Development",
    contribution: "Product concept & full-stack development",
    outcome: "Active development preview",
    description: "A security-focused SaaS product with a React dashboard, NestJS API and PostgreSQL data layer. The current build establishes the application foundation for site management, scan records and country-aware demo pricing.",
    tags: ["React", "Vite", "NestJS", "PostgreSQL", "Prisma"],
    accent: "#C9FF3B",
    href: "https://websitecare-ai.vercel.app",
    linkLabel: "Development preview",
    status: "In development",
    details: "WebsiteCare AI is a security-first SaaS project currently being developed. The stack includes a Vite + React frontend, a Node/Nest-style API and Neon PostgreSQL. Current work focuses on the product foundation, site records, scan/report workflows and country-aware pricing."
  },
  {
    number: "02",
    name: "Fullstack Studio Demo",
    type: "Full-stack architecture studio",
    contribution: "Full-stack application development",
    outcome: "Public demo published",
    description: "A multi-page architecture studio demo with portfolio and item detail pages, contact and newsletter flows, sign-in and registration, plus a protected admin dashboard.",
    tags: ["React", "Vite", "Express", "PostgreSQL", "JWT"],
    accent: "#A78BFA",
    href: "https://fullstack-studio-demo.vercel.app",
    linkLabel: "Live demo",
    details: "Hollow & Pine is a full-stack architecture studio demo. It brings together public portfolio pages, detail pages, contact and newsletter forms, authentication flows and a protected admin area."
  },
  {
    number: "03",
    name: "Framer Portfolio",
    type: "Personal portfolio · No-code build",
    contribution: "Visual layout & Framer implementation",
    outcome: "Public website published",
    description: "A personal portfolio website created with Framer, presenting profile information, selected work and contact details through a visual page-building workflow.",
    tags: ["Framer", "Responsive Design", "Portfolio"],
    accent: "#7DD3FC",
    href: "https://chandu-portfolio.framer.website/",
    linkLabel: "Visit website",
    details: "A personal portfolio published with Framer. This project demonstrates visual layout work, responsive page composition and publishing a public portfolio site."
  },
  {
    number: "04",
    name: "Ecom-React",
    type: "E-commerce web application",
    contribution: "React frontend implementation",
    outcome: "Public demo published",
    description: "A React shopping experience that fetches product data from DummyJSON, with reusable product cards, routing, cart features and responsive product grids.",
    tags: ["React", "JavaScript", "DummyJSON API", "Context API", "CSS"],
    accent: "#F9A8D4",
    href: "https://ecom-react-blue.vercel.app",
    github: "https://github.com/chanduyadav23/Ecom-React",
    linkLabel: "Live demo",
    details: "A React e-commerce application using DummyJSON product data. It includes reusable product cards, routing, cart state and responsive product layouts."
  }
];