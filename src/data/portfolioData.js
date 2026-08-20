export const portfolioData = {
  personal: {
    name: "Kidus Terefe",
    title: "Software Engineering Student | Full-Stack Developer",
    headline: "Building robust, scalable software systems and AI-powered web applications.",
    bio: "I am a Software Engineering student at Addis Ababa University with a strong foundation in Java, modern full-stack web development (React.js, Node.js), relational & NoSQL databases, and AI workflows. Valedictorian with a 4.0 GPA from Vision Academy, passionate about clean software architecture, object-oriented design, and creating impactful digital solutions.",
    location: "Addis Ababa, Ethiopia",
    phone: "+251949824126",
    email: "kidusterefee@gmail.com",
    github: "https://github.com/kidusterefe",
    linkedin: "https://linkedin.com/in/kidus-terefe",
    availableFor: "Available for Internships & Projects",
    statusBadge: "Open to Software Engineering & Full-Stack Opportunities"
  },

  education: [
    {
      institution: "Addis Ababa University",
      degree: "B.Sc. Software Engineering",
      period: "Oct 2024 – Present",
      expectedGraduation: "2029",
      location: "Addis Ababa, Ethiopia",
      status: "In Progress",
      description: "Comprehensive software engineering curriculum covering system design, algorithmic problem-solving, advanced database modeling, and software engineering methodologies.",
      highlights: [
        "Core focus on Software Architecture, OOP, and Distributed Systems",
        "Active contributor to university technical projects and engineering labs"
      ]
    },
    {
      institution: "Vision Academy",
      degree: "High School Diploma",
      period: "Sept 2020 – Aug 2024",
      location: "Addis Ababa, Ethiopia",
      status: "Graduated",
      gpa: "4.0 GPA",
      honors: "Valedictorian",
      description: "Graduated as Class Valedictorian with a perfect 4.0 GPA. Demonstrated academic excellence in mathematics, physics, and computer science alongside leadership initiatives.",
      highlights: [
        "Ranked #1 in graduating class (Valedictorian)",
        "Perfect 4.0 GPA across all academic terms",
        "Founder of the Medical & STEM Student Club"
      ]
    }
  ],

  skills: {
    categories: [
      {
        id: "languages",
        name: "Programming Languages",
        icon: "Code2",
        items: [
          { name: "Java", level: "Advanced", desc: "OOP, Concurrency, Architecture, Repository Pattern", icon: "Coffee" },
          { name: "JavaScript (ES6+)", level: "Advanced", desc: "Async/Await, Modern APIs, DOM, Node.js", icon: "FileCode" },
          { name: "C++", level: "Intermediate", desc: "Memory management, Data structures, Algorithms", icon: "Cpu" },
          { name: "SQL", level: "Advanced", desc: "Complex queries, Indexing, Transactions, Normalization", icon: "Database" }
        ]
      },
      {
        id: "frontend",
        name: "Frontend Development",
        icon: "Layout",
        items: [
          { name: "React.js", level: "Advanced", desc: "Hooks, Context API, Component Lifecycle, State Management", icon: "Atom" },
          { name: "HTML5", level: "Expert", desc: "Semantic tags, SEO optimization, Accessibility (a11y)", icon: "Globe" },
          { name: "CSS3 / Tailwind CSS", level: "Advanced", desc: "Responsive Design, Flexbox/Grid, Animations, Dark Mode", icon: "Palette" }
        ]
      },
      {
        id: "database",
        name: "Databases & Backend",
        icon: "Server",
        items: [
          { name: "MySQL", level: "Advanced", desc: "Relational modeling, Joins, Triggers, Views, Constraints", icon: "Database" },
          { name: "MongoDB", level: "Intermediate", desc: "Document schemas, Aggregation pipeline, Mongoose", icon: "Layers" },
          { name: "Node.js / Express", level: "Intermediate", desc: "RESTful APIs, Middleware, JWT auth, Error handling", icon: "Server" }
        ]
      },
      {
        id: "tools",
        name: "Tools & Infrastructure",
        icon: "Wrench",
        items: [
          { name: "Git", level: "Advanced", desc: "Branching workflows, Rebase, Merge conflict resolution", icon: "GitBranch" },
          { name: "GitHub", level: "Advanced", desc: "Pull requests, CI/CD Actions, Code reviews", icon: "Github" },
          { name: "Cisco Networking", level: "Intermediate", desc: "Subnetting, Routing protocols, Packet Tracer, Network topology", icon: "Network" }
        ]
      }
    ],
    coursework: [
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms (DSA)",
      "Database Systems",
      "Software Engineering"
    ]
  },

  projects: [
    {
      id: "dormitory-management-system",
      title: "Dormitory Management System",
      category: "Full-Stack / Desktop & Database",
      tags: ["Java", "MySQL", "OOP", "Database Design", "Desktop App"],
      date: "Feb 2026",
      organization: "Addis Ababa University",
      shortDesc: "A full-featured dormitory management platform with role-based access for Students, Admins, and Building Owners.",
      fullDesc: "Designed and engineered an enterprise-grade Dormitory Management System addressing campus housing logistics. The system streamlines student applications, automated building allocations, announcements, and fee tracking through strict role-based access control.",
      imageGradient: "from-indigo-600 to-blue-700",
      featured: true,
      keyAchievements: [
        "Developed comprehensive role-based workflows for Students (application submission & room tracking), Admins (approval queues & building allocation), and Owners (property records & account management).",
        "Implemented structured MySQL database management handling students, room allocations, support messages, campus announcements, and audit records.",
        "Applied pure Java OOP principles with strict encapsulation, abstraction, interface decoupling, and repository-based data access layer."
      ],
      technicalHighlights: [
        { label: "Architecture", value: "3-Tier MVC Architecture with Repository Pattern" },
        { label: "Security", value: "Role-Based Access Control (RBAC) & Password Hashing" },
        { label: "Database", value: "Normalized MySQL Schema (3NF) with Foreign Key Constraints" }
      ],
      githubUrl: "https://github.com/kidusterefe/dormitory-management-system",
      liveUrl: null
    },
    {
      id: "sitota-gifting-platform",
      title: "Sitota Gifting Platform",
      category: "AI & Full-Stack",
      tags: ["AI Pipeline", "Full-Stack", "React.js", "Team Project", "ALX Ethiopia"],
      date: "June 2026",
      organization: "ALX Ethiopia",
      shortDesc: "AI-powered corporate gifting platform enabling bulk recipient imports and automated generative product previews.",
      fullDesc: "Collaborated in an agile team of 7 engineers to construct Sitota, an innovative corporate gifting platform tailored for enterprise personalization. The platform automates corporate gift parcel ordering, logistics tracking, and generative AI customization.",
      imageGradient: "from-purple-600 to-indigo-600",
      featured: true,
      keyAchievements: [
        "Collaborated with 6 teammates in an Agile scrum environment to architect and ship the AI-powered corporate gifting platform for customized merchandise and gift bundles.",
        "Designed high-throughput bulk gifting workflows featuring CSV recipient batch import, automated address collection forms, scheduled dispatch, and live milestone order tracking.",
        "Architected an AI preview pipeline synthesizing natural-language prompts, structured client brand guidelines, product 3D/image mocks, and automated quality validation checks."
      ],
      technicalHighlights: [
        { label: "Team Size", value: "7 Engineers (Agile Scrum)" },
        { label: "AI Engine", value: "Prompt-to-Product Generative Pipeline" },
        { label: "Batch Engine", value: "CSV Parsing & Asynchronous Recipient Dispatch" }
      ],
      githubUrl: "https://github.com/kidusterefe/sitota-gifting-platform",
      liveUrl: "https://sitota-preview.demo.app"
    }
  ],

  leadership: [
    {
      role: "Medical Club Founder & Social Media Head",
      organization: "Vision Academy Student Body",
      period: "July 2023 – Aug 2024",
      badge: "Founder & Lead",
      location: "Addis Ababa, Ethiopia",
      icon: "HeartPulse",
      points: [
        "Founded and led an active student organization of 50+ members conducting healthcare awareness campaigns and school-wide wellness events.",
        "Coordinated educational field trips and hosted visiting physician/researcher guest speaker sessions in collaboration with local hospitals and medical centers.",
        "Managed social media outreach and content campaigns, expanding club engagement across the student community by over 200%."
      ]
    },
    {
      role: "Educator & STEM Tutor",
      organization: "Learning Commence",
      period: "Jan 2024 – July 2024",
      badge: "Educator",
      location: "Addis Ababa, Ethiopia",
      icon: "GraduationCap",
      points: [
        "Provided individualized tutoring to students in high-level mathematics, science, and fundamental programming concepts.",
        "Adapted complex technical explanations and pedagogical methods to cater to diverse learning styles, improving student exam scores significantly.",
        "Successfully balanced rigorous recurring teaching schedules and lesson preparation alongside demanding academic coursework."
      ]
    }
  ],

  contact: {
    address: "Addis Ababa, Ethiopia",
    phone: "+251949824126",
    email: "kidusterefee@gmail.com",
    linkedin: "https://linkedin.com/in/kidus-terefe",
    github: "https://github.com/kidusterefe"
  }
};
