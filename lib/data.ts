export const PERSONAL = {
  name: "Kushal Sai Vema",
  title: "Software Engineer",
  tagline: "Full-Stack · Cloud · DevOps · AI",
  location: "Seattle, WA",
  timezone: "America/Los_Angeles",
  email: "Vemashalsai@gmail.com",
  phone: "+1 (408) 668-4377",
  github: "https://github.com/Kushal3096",
  linkedin: "https://linkedin.com/in/kushal-sai-3096vks",
  googleCalendarLink: "YOUR_GOOGLE_CALENDAR_APPOINTMENT_LINK",
  resumeDriveLink: "YOUR_GOOGLE_DRIVE_RESUME_LINK",
  rubrikStartDate: "2025-06-01",
};

export const EXPERIENCE = [
  {
    id: "rubrik",
    company: "Rubrik Inc.",
    role: "Software Engineer",
    location: "Seattle, WA",
    period: "June 2025 – April 2026",
    summary:
      "Led security, observability, and deployment optimization on the NAS-CD Platform team — shipping infrastructure improvements that measurably accelerated delivery pipelines and hardened fleet-wide security posture.",
    metrics: [
      { value: 90, label: "Security posture uplift", suffix: "%" },
      { value: 84, label: "Faster deploy execution", suffix: "%" },
      { value: 70, label: "Fleet-wide fix rate increase", suffix: "%" },
      { value: 95, label: "Reduced test flakiness", suffix: "%" },
    ],
    bullets: [
      "Led container image security scanning by designing and provisioning new pipelines using Terraform, coordinating with multiple teams to resolve SAST vulnerabilities prior to rollout. Automated AMI updates and Jira ticket generation for future findings in CI.",
      "Optimized deployment workflows by eliminating unnecessary compilation steps and introducing binary downloads, significantly reducing I/O calls and preventing database lock retention.",
      "Developed internal CLI tooling and extended Terraform pipelines to support bulk machine ID inputs, drastically streamlining the hotfix procedure and enabling fleet-wide fixes at scale.",
      "Implemented centralized monitoring and observability by ingesting logs into Elasticsearch, building indexed data pipelines, and developing dashboards in OpenSearch, Grafana, and Kibana for real-time global system health.",
      "Reduced unit test flakiness by introducing pipeline components that cross-reference coverage profiles with GitHub PR hunk headers, enabling targeted test execution and improving developer confidence.",
      "Leveraged Claude AI agents to streamline developer workflows including task automation, plan generation, and skill orchestration — reducing manual overhead in repetitive development tasks.",
      "Created design documents, end-to-end workflow diagrams, and system architecture documentation. Collaborated across teams and participated in code reviews to enforce coding standards.",
    ],
    tags: ["Go", "Python", "Terraform", "Buildkite", "GitHub Actions", "Elasticsearch", "Grafana", "Kibana", "OpenSearch", "Kubernetes", "AWS", "Jira"],
    color: "cyan",
  },
  {
    id: "gmac",
    company: "G-MAC Technologies",
    role: "Software Engineer – Cloud (Trainee)",
    location: "Chennai, India",
    period: "May 2021 – July 2022",
    summary:
      "Built full-stack cloud applications as a trainee engineer, gaining hands-on experience across frontend, backend, databases, and AWS infrastructure.",
    metrics: [],
    bullets: [
      "Built responsive, component-driven UIs using React and Angular with TypeScript, integrating REST APIs to deliver interactive features across multiple cloud-based enterprise applications.",
      "Designed and developed scalable RESTful APIs using Node.js and Django, handling authentication, business logic, and service integration across microservice boundaries.",
      "Architected and optimized relational and NoSQL database schemas using MySQL and MongoDB, writing efficient queries and managing data migrations to support application growth.",
      "Provisioned and managed application infrastructure on AWS using EC2, S3, RDS, and Lambda; implemented deployment automation to reduce manual overhead and improve release reliability.",
    ],
    tags: ["React", "Angular", "TypeScript", "Node.js", "Django", "MySQL", "MongoDB", "AWS", "REST APIs"],
    color: "purple",
  },
];

export const PROJECT = {
  title: "ChillNflix - Netflix Recommendation System",
  subtitle: "Masters Capstone — SJSU",
  description:
    "A full-stack Netflix clone engineered with three AI-powered social features that transform passive viewing into a connected, community-driven experience. Built to explore how recommendation systems can be enhanced through social graphs and conversational AI.",
  tech: ["JavaScript", "Python", "MongoDB", "GPT-5", "AWS", "React", "Node.js", "WebSockets"],
  github: "https://github.com/Kushal3096",
  live: "https://chill-n-flix.vercel.app/",
  features: [
    {
      icon: "bot",
      title: "AI Recommendation Chatbot",
      description:
        "Conversational AI that interacts with users to refine and personalize content recommendations in real time, powered by GPT-5.",
    },
    {
      icon: "users",
      title: "Interest-Based User Matching",
      description:
        "Algorithm that matches users with others who share similar viewing habits and recommendation profiles, building a social graph.",
    },
    {
      icon: "message-square",
      title: "Community Chatrooms",
      description:
        "Group creation feature that lets matched users form communities, create persistent chatrooms, and discuss movies and shows together.",
    },
  ],
};

export const SKILLS = [
  {
    category: "Languages & AI Tools",
    tagClass: "tag-language",
    items: ["Go", "Python", "Java", "C++", "SQL", "Bash", "HCL", "TypeScript", "JavaScript", "Claude Code", "Cursor", "Codex", "Gemini Pro"],
  },
  {
    category: "Frontend & APIs",
    tagClass: "tag-frontend",
    items: ["React", "Angular", "Next.js", "REST APIs", "gRPC", "GraphQL", "Tailwind CSS"],
  },
  {
    category: "Backend & Services",
    tagClass: "tag-backend",
    items: ["Node.js", "Django", "Spring Boot", "Redis", "Kafka", "Flink", "WebSockets"],
  },
  {
    category: "Cloud & Infrastructure",
    tagClass: "tag-cloud",
    items: ["AWS", "Microsoft Azure", "GCP", "Oracle Cloud", "Terraform", "Kubernetes", "Docker"],
  },
  {
    category: "Databases & Data",
    tagClass: "tag-database",
    items: ["MySQL", "MongoDB", "RDS", "Snowflake", "Redshift", "Elasticsearch"],
  },
  {
    category: "CI/CD & Monitoring",
    tagClass: "tag-ai",
    items: ["GitHub Actions", "Buildkite", "Jenkins", "OpenSearch", "Grafana", "Kibana", "OpenTelemetry"],
  },
];

export const EDUCATION = [
  {
    school: "San Jose State University",
    degree: "Master of Science — Software Engineering",
    specialization: "Cloud & Mobile Computing",
    period: "Aug 2023 – May 2025",
    location: "San Jose, CA",
    courses: ["Cloud Services & Technologies", "Enterprise Software", "Virtualization", "Artificial Intelligence", "Data Mining"],
    highlight: true,
  },
  {
    school: "SRM Institute of Science & Technology",
    degree: "Bachelor of Engineering — Computer Engineering",
    specialization: "Computer Networking",
    period: "Aug 2019 – May 2023",
    location: "Chennai, India",
    courses: ["Computer Architecture", "Software Engineering", "Computer Networks", "Operating Systems", "Data Structures & Algorithms", "Distributed Systems", "Database Management Systems"],
    highlight: false,
  },
];
