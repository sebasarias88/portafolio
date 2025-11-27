// Portfolio-specific constants

export const PORTFOLIO_INFO = {
  name: 'Sebastián Arias',
  title: 'Full Stack Developer',
  email: 'sebasarias78@gmail.com',
  phone: '+57 301 661 1852',
  location: 'Colombia',
  description: 'Passionate about creating modern, efficient, and user-friendly web applications.',
  keywords: ['React', 'JavaScript', 'Node.js', 'Full Stack', 'Web Development'],
  cvUrl: '/documents/CV_Sebastian_Arias.pdf'
};

export const SOCIAL_LINKS = {
  github: 'https://github.com/sebasarias88',
  linkedin: 'https://linkedin.com/in/sebastian-arias-741bab291',
  twitter: 'https://x.com/SebasArias88',
  instagram: 'https://www.instagram.com/sebasarias88/',
  whatsapp: 'https://wa.me/573016611852'
};

export const SKILLS = {
  frontend: [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'
  ],
  backend: [
    'Node.js', 'NestJS', 'Express.js'
  ],
  database: [
    'PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Firebase'
  ],
  apis: [
    'REST', 'GraphQL', 'Postman'
  ],
  devops: [
    'Docker', 'AWS'
  ],
  others: [
    'Git', 'GitHub', 'n8n'
  ]
};

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];



export const PROJECTS = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.',
    image: '/images/projects/ecommerce.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Stripe'],
    category: 'fullstack',
    demoUrl: 'https://ecommerce-demo.vercel.app',
    githubUrl: 'https://github.com/sebastianarias/ecommerce-platform',
    featured: true,
    year: 2024
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
    image: '/images/projects/taskmanager.jpg',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.io'],
    category: 'fullstack',
    demoUrl: 'https://taskmanager-demo.vercel.app',
    githubUrl: 'https://github.com/sebastianarias/task-manager',
    featured: true,
    year: 2024
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'A beautiful weather dashboard with real-time data, interactive maps, and detailed weather forecasts for multiple locations.',
    image: '/images/projects/weather.jpg',
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'OpenWeather API'],
    category: 'frontend',
    demoUrl: 'https://weather-dashboard.vercel.app',
    githubUrl: 'https://github.com/sebastianarias/weather-dashboard',
    featured: false,
    year: 2023
  },
  {
    id: 4,
    title: 'REST API Service',
    description: 'A comprehensive REST API service with authentication, rate limiting, and comprehensive documentation built with Nest.js.',
    image: '/images/projects/api.jpg',
    technologies: ['Nest.js', 'TypeScript', 'MySQL', 'JWT', 'Swagger'],
    category: 'backend',
    demoUrl: 'https://api-docs.vercel.app',
    githubUrl: 'https://github.com/sebastianarias/rest-api',
    featured: false,
    year: 2023
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing my skills and projects with smooth animations and professional design.',
    image: '/images/projects/portfolio.jpg',
    technologies: ['React', 'Vite', 'TailwindCSS', 'Framer Motion'],
    category: 'frontend',
    demoUrl: 'https://sebastian-portfolio.vercel.app',
    githubUrl: 'https://github.com/sebastianarias/portfolio',
    featured: false,
    year: 2024
  },
  {
    id: 6,
    title: 'Chat Application',
    description: 'A real-time chat application with user authentication, message history, and file sharing capabilities.',
    image: '/images/projects/chat.jpg',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Multer'],
    category: 'fullstack',
    demoUrl: 'https://chat-app.vercel.app',
    githubUrl: 'https://github.com/sebastianarias/chat-app',
    featured: false,
    year: 2023
  }
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects', count: PROJECTS.length },
  { id: 'fullstack', label: 'Full Stack', count: PROJECTS.filter(p => p.category === 'fullstack').length },
  { id: 'frontend', label: 'Frontend', count: PROJECTS.filter(p => p.category === 'frontend').length },
  { id: 'backend', label: 'Backend', count: PROJECTS.filter(p => p.category === 'backend').length }
];
