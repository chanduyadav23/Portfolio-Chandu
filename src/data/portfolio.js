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
  bio: "I’m a web developer at Quadigy, working across React, WordPress, PHP and modern web stacks. I build responsive interfaces and practical web applications, with a focus on clean implementation, useful features and reliable user experiences.",
  about: "My work spans frontend development, CMS-based websites and full-stack applications. I enjoy turning requirements into clear, responsive interfaces, connecting APIs and working with databases. I’m currently building WebsiteCare AI alongside my day-to-day web development work.",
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
    description: "A security-focused SaaS workspace with a React dashboard, NestJS API and PostgreSQL data layer. The current build includes health and readiness endpoints, country-aware demo pricing and a structured foundation for site and scan records.",
    tags: ["React", "Vite", "NestJS", "PostgreSQL", "Prisma"],
    accent: "#C9FF3B",
    href: "https://websitecare-ai.vercel.app",
    linkLabel: "Development preview",
    status: "In development"
  },
  {
    number: "02",
    name: "Hollow & Pine",
    type: "Full-stack architecture studio",
    description: "A multi-page architecture studio demo with portfolio and item detail pages, contact and newsletter flows, sign-in and registration, plus a protected admin dashboard.",
    tags: ["React", "Vite", "Express", "PostgreSQL", "JWT"],
    accent: "#A78BFA",
    href: "https://fullstack-studio-demo.vercel.app",
    linkLabel: "Live demo"
  },
  {
    number: "03",
    name: "Ecom-React",
    type: "E-commerce web application",
    description: "A React shopping experience that fetches product data from DummyJSON, with reusable product cards, routing, cart features and responsive product grids.",
    tags: ["React", "JavaScript", "DummyJSON API", "Context API", "CSS"],
    accent: "#7DD3FC",
    href: "https://ecom-react-blue.vercel.app",
    github: "https://github.com/chanduyadav23/Ecom-React",
    linkLabel: "Live demo"
  },
  {
    number: "04",
    name: "Lenskart Clone",
    type: "Django e-commerce application",
    description: "A Lenskart-inspired shopping application built with Django. It covers product browsing, user authentication, cart management and checkout-related flows, with a responsive Bootstrap interface.",
    tags: ["Python", "Django", "SQLite", "HTML", "CSS", "Bootstrap"],
    accent: "#F9A8D4",
    href: "https://github.com/chanduyadav23/Lens",
    linkLabel: "View source"
  }
];
