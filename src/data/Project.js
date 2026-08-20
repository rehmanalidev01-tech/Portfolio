export const personalInfo = {
  name: "Rehman Ali",
  title: "Full Stack Developer",
  role: "MERN & React Specialist",
  tagline: "I architect scalable web applications, modern interactive interfaces, and high-performance digital products.",
  shortBio: "Passionate Full Stack Developer with 3+ years of experience building modern, responsive, and robust web applications with React, Node.js, and cutting-edge web technologies.",
  email: "rehmanalidev01@gmail.com",
  phone: "+92 300 1234567",
  location: "Pakistan (Available Worldwide / Remote)",
  availability: "Available for Freelance & Full-time",
  resumeUrl: "#contact",
  stats: [
    { label: "Years Experience", value: "3+" },
    { label: "Projects Completed", value: "25+" },
    { label: "Satisfied Clients", value: "100%" },
    { label: "Code Commits", value: "850+" },
  ],
  socials: {
    github: "https://github.com/rehmanalidev01-tech",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    email: "mailto:rehmanalidev01@gmail.com"
  }
};

export const services = [
  {
    id: 1,
    icon: "Layout",
    title: "Modern Frontend Engineering",
    description: "Building responsive, accessible, pixel-perfect web applications using React, Next.js, and Tailwind CSS with smooth interactive animations.",
    features: ["React 19 & Next.js", "Tailwind CSS Styling", "State Management (Redux/Zustand)", "Framer Motion Animations"]
  },
  {
    id: 2,
    icon: "Server",
    title: "Backend & API Architecture",
    description: "Developing secure, performant RESTful APIs and microservices using Node.js, Express, and database management systems.",
    features: ["Node.js & Express REST APIs", "MongoDB / PostgreSQL", "Authentication & JWT Security", "Serverless & Cloud Integration"]
  },
  {
    id: 3,
    icon: "Zap",
    title: "Performance & SEO Optimization",
    description: "Optimizing web apps for maximum speed, Lighthouse 95+ scores, Core Web Vitals, and search engine discoverability.",
    features: ["Lighthouse 95+ Audit", "Code Splitting & Lazy Loading", "SEO Meta & OpenGraph", "Optimized Asset Delivery"]
  },
  {
    id: 4,
    icon: "Code",
    title: "Full-Stack SaaS & Web Apps",
    description: "End-to-end full stack development from concept and database design to deployment, authentication, and continuous integration.",
    features: ["End-to-End Development", "Payment Gateway Integration", "Admin Portals & Dashboards", "CI/CD & Cloud Deployment"]
  }
];

export const skills = [
  // Frontend
  { name: "React.js", category: "Frontend", tag: "UI Library", icon: "Code", color: "#22d3ee" },
  { name: "JavaScript (ES6+)", category: "Frontend", tag: "Language", icon: "Code", color: "#facc15" },
  { name: "TypeScript", category: "Frontend", tag: "Type Safety", icon: "Code", color: "#38bdf8" },
  { name: "Tailwind CSS", category: "Frontend", tag: "Styling", icon: "Layout", color: "#38bdf8" },
  { name: "Next.js", category: "Frontend", tag: "Full-Stack", icon: "Globe", color: "#e2e8f0" },
  { name: "HTML5 & CSS3", category: "Frontend", tag: "Markup & Design", icon: "Layout", color: "#f97316" },
  { name: "Redux / Zustand", category: "Frontend", tag: "State Management", icon: "Layers", color: "#a855f7" },
  { name: "Framer Motion", category: "Frontend", tag: "Animations", icon: "Sparkles", color: "#ec4899" },
  
  // Backend & DB
  { name: "Node.js", category: "Backend", tag: "Runtime", icon: "Server", color: "#22c55e" },
  { name: "Express.js", category: "Backend", tag: "REST APIs", icon: "Server", color: "#94a3b8" },
  { name: "MongoDB", category: "Backend", tag: "NoSQL DB", icon: "Database", color: "#10b981" },
  { name: "RESTful APIs", category: "Backend", tag: "Architecture", icon: "Cpu", color: "#06b6d4" },
  { name: "PostgreSQL", category: "Backend", tag: "SQL DB", icon: "Database", color: "#3b82f6" },
  { name: "Firebase", category: "Backend", tag: "Cloud & Auth", icon: "Flame", color: "#f59e0b" },

  // Tools
  { name: "Git & GitHub", category: "Tools", tag: "Version Control", icon: "GitBranch", color: "#f43f5e" },
  { name: "Vite / Webpack", category: "Tools", tag: "Build Tools", icon: "Zap", color: "#a855f7" },
  { name: "Postman API", category: "Tools", tag: "API Testing", icon: "Send", color: "#f97316" },
  { name: "Figma UI/UX", category: "Tools", tag: "Design & UI", icon: "Figma", color: "#ec4899" },
  { name: "Docker", category: "Tools", tag: "Containers", icon: "Container", color: "#0ea5e9" },
  { name: "VS Code", category: "Tools", tag: "Code Editor", icon: "Terminal", color: "#06b6d4" }
];

export const projects = [
  {
    id: 1,
    title: "AI-Powered SaaS Dashboard",
    category: "Full Stack",
    description: "An intelligent analytics & workflow platform featuring real-time data visualization, AI automation tools, and team collaboration modules.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["React 19", "Tailwind CSS", "Node.js", "MongoDB", "Framer Motion"],
    featured: true,
    github: "https://github.com/rehmanalidev01-tech",
    demo: "https://example.com",
    metrics: "40% Faster Analytics"
  },
  {
    id: 2,
    title: "E-Commerce Luxury Store",
    category: "Full Stack",
    description: "High-conversion modern eCommerce store with multi-currency checkout, cart persistence, real-time inventory, and Stripe payment integration.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Redux Toolkit", "Node.js", "Express", "Stripe API"],
    featured: true,
    github: "https://github.com/rehmanalidev01-tech",
    demo: "https://example.com",
    metrics: "99.9% Uptime"
  },
  {
    id: 3,
    title: "Crypto & Web3 Portfolio Tracker",
    category: "Frontend",
    description: "Real-time cryptocurrency tracking app with dynamic interactive price charts, market depth analytics, and instant alert notifications.",
    image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "CoinGecko API", "Chart.js"],
    featured: false,
    github: "https://github.com/rehmanalidev01-tech",
    demo: "https://example.com",
    metrics: "Real-time WebSockets"
  },
  {
    id: 4,
    title: "Developer Collaboration & Code Hub",
    category: "Web Apps",
    description: "Interactive real-time code snippet sharing platform with syntax highlighting, markdown documentation, and instant peer commenting.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "Firebase", "Monaco Editor"],
    featured: false,
    github: "https://github.com/rehmanalidev01-tech",
    demo: "https://example.com",
    metrics: "10k+ Snippets Hosted"
  },
  {
    id: 5,
    title: "Modern Agency & SaaS Landing Engine",
    category: "Frontend",
    description: "Ultra-sleek, fast, and responsive digital agency landing page with neon lighting effects, glassmorphic UI, and smooth scroll animations.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    featured: true,
    github: "https://github.com/rehmanalidev01-tech",
    demo: "https://example.com",
    metrics: "100/100 Lighthouse"
  },
  {
    id: 6,
    title: "Health & Fitness Planner App",
    category: "Web Apps",
    description: "Comprehensive workout and diet tracker with macro calculators, custom workout routines, and progress visualizers.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    featured: false,
    github: "https://github.com/rehmanalidev01-tech",
    demo: "https://example.com",
    metrics: "50+ Workouts"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Product Manager at TechCorp",
    content: "Rehman transformed our vision into an astonishingly fast and gorgeous web app. His attention to detail, React expertise, and clean code are unmatched.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Founder & CEO, ScaleFast",
    content: "Working with Rehman was seamless. He delivered our SaaS dashboard 3 days ahead of schedule, with pixel-perfect responsive UI and clean architecture.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    name: "Sophia Martinez",
    role: "Design Lead, CreativePulse",
    content: "As a designer, I am very picky about UI implementation. Rehman translated our Figma designs into React components with 100% accuracy and buttery-smooth animations!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
  }
];
