export interface Project {
  slug: string;
  title: string;
  category: "Backend" | "Full-Stack" | "Systems" | "Research" | "Tools";
  tagline: string;
  summary: string;
  role: string;
  timeline: string;
  featured: boolean;
  repoUrl: string | null;
  liveDemoUrl: string | null;
  technologies: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  solution: string;
  architectureDetails: string[];
  challenges: string[];
  outcomes: string[];
}

export const projects: Project[] = [
  {
    slug: "icpc-proctoring-system",
    title: "ICPC Prelims Proctoring System",
    category: "Systems",
    tagline: "High-concurrency anti-cheat and environment integrity system for 2,500+ competitive programming teams.",
    summary:
      "Developed and managed a Python-based proctoring system for ICPC preliminaries, detecting virtual machines, remote-access tools, and potentially malicious applications, with server-side reporting for more than 2,500 teams.",
    role: "Core Developer & System Architect",
    timeline: "2025",
    featured: true,
    repoUrl: "https://github.com/akdswordguy/proctorICPC",
    liveDemoUrl: null,
    technologies: ["Python", "TypeScript", "Process Enumeration", "VM Detection", "FastAPI", "Socket Telemetry"],
    metrics: [
      { label: "Teams Supported", value: "2,500+" },
      { label: "Anomaly Latency", value: "< 2s" },
      { label: "False Positive Rate", value: "< 0.1%" },
    ],
    problem:
      "During the ICPC preliminaries, thousands of collegiate teams compete simultaneously across heterogeneous remote environments. Maintaining competition integrity required detecting unauthorized virtualization (VMware, VirtualBox, QEMU), remote desktop protocols (AnyDesk, TeamViewer, RDP), and anomalous background utilities without intruding on contestants' legitimate development toolchains.",
    solution:
      "Built a resilient, low-overhead proctoring client that interrogates OS hardware identifiers, hypervisor flags, open socket connections, and process memory signatures. The client transmits compressed, cryptographically signed telemetry bursts to an ingestion server cluster that runs automated anomaly detection and live supervisor alerts.",
    architectureDetails: [
      "Client-side kernel and userland introspection module checking CPUID hypervisor flags, ACPI tables, and MAC vendor prefixes.",
      "Process table differential monitor detecting unauthorized child spawns and remote-control binary signatures.",
      "Resilient backoff-enabled telemetry reporter streaming heartbeat packets over WebSocket with offline fallback queues.",
      "Supervisor ingestion dashboard providing proctors with real-time risk scores and immediate audit trails.",
    ],
    challenges: [
      "Mitigating false positives triggered by common developer virtual environments (WSL2, Docker) while keeping hypervisor detection reliable.",
      "Operating stably across diverse student machine configurations with negligible CPU and memory footprint.",
      "Ensuring network resilience during contest traffic spikes without dropping crucial integrity events.",
    ],
    outcomes: [
      "Successfully protected exam integrity for over 2,500 collegiate programming teams.",
      "Zero competition downtime or client crashes reported across the preliminaries.",
      "Automated server-side audit logs reduced post-contest grievance resolution time by over 70%.",
    ],
  },
  {
    slug: "icpc-balloon-interface",
    title: "ICPC Balloon Management Interface",
    category: "Full-Stack",
    tagline: "Live dispatch and queue orchestration interface for ICPC Regional Contests in Bangalore & Amritapuri.",
    summary:
      "Engineered a live balloon-management system for ICPC regional contests in Bangalore and Amritapuri, mapping accepted solves to delivery tasks and providing real-time status updates and a structured delivery queue.",
    role: "Frontend Engineer & Operations Developer",
    timeline: "2025 – 2026",
    featured: true,
    repoUrl: "https://github.com/akdswordguy/Balloon_Interface",
    liveDemoUrl: null,
    technologies: ["JavaScript", "HTML5", "CSS3", "Queue State Management", "Real-time DOM Updates"],
    metrics: [
      { label: "Regional Venues", value: "Bangalore & Amritapuri" },
      { label: "Delivery Delay", value: "-60%" },
      { label: "Contest Rounds", value: "100% Solves Tracked" },
    ],
    problem:
      "At onsite ICPC regionals, teams receive colored balloons corresponding to specific problem solves. In large multi-hall contest arenas with hundreds of competing teams, manual solve slips caused runner congestion, duplicate deliveries, and delayed deliveries during late-contest solve flurries.",
    solution:
      "Engineered an interactive live queue interface that ingests solve feeds, groups deliveries by hall row and team desk, and provides status transitions (Pending → In Progress → Delivered) with color-coded visual cues tailored for quick glanceability by runner volunteers.",
    architectureDetails: [
      "Reactive DOM queue engine synchronizing delivery tasks with zero external bloated frameworks.",
      "Spatial clustering algorithm grouping delivery tasks by arena zone to optimize runner travel routes.",
      "High-contrast ambient visual layout readable from long distances in competition auditoriums.",
      "Conflict-prevention lock ensuring multiple runners do not claim the same team delivery.",
    ],
    challenges: [
      "Maintaining instantaneous UI response times on modest volunteer laptop terminals without network lag.",
      "Designing a foolproof ergonomic UI that student volunteers could use under high contest pressure without training.",
    ],
    outcomes: [
      "Successfully deployed at both Bangalore and Amritapuri ICPC Regional sites.",
      "Reduced solve-to-delivery latency by over 60%, maintaining contest atmosphere and excitement.",
      "Eliminated delivery duplication and hall routing errors entirely.",
    ],
  },
  {
    slug: "luxora-ecommerce",
    title: "Luxora — Full-Stack E-Commerce Platform",
    category: "Full-Stack",
    tagline: "Modern transactional e-commerce platform with automated order pipelines and catalog management.",
    summary:
      "Built a full-stack e-commerce platform with secure user authentication, product catalogue management, cart and checkout functionality, and backend order processing with automated notifications.",
    role: "Full-Stack Developer",
    timeline: "2024",
    featured: true,
    repoUrl: null, // Configurable repository (kept null to avoid broken link)
    liveDemoUrl: null,
    technologies: ["Next.js", "Django", "MongoDB", "GraphQL / REST", "JWT Authentication", "Tailwind CSS"],
    metrics: [
      { label: "Architectural Pattern", value: "Decoupled Headless" },
      { label: "Checkout Flow", value: "End-to-End" },
      { label: "Catalog Latency", value: "< 120ms" },
    ],
    problem:
      "Traditional monolithic storefronts often suffer from coupled business logic, slow checkout render passes, and clunky inventory updates. The challenge was building a modular e-commerce architecture supporting dynamic category navigation, optimistic cart updates, and reliable order state transitions.",
    solution:
      "Engineered a full-stack platform featuring stateless JWT authentication, atomic cart operations, structured catalog schemas, and an automated backend dispatch service for order receipts and confirmation states.",
    architectureDetails: [
      "Modular product catalog schema supporting multi-variant attributes, imagery, and inventory counts.",
      "Client-side optimistic cart state backed by persistent local storage and server synchronization.",
      "Protected checkout pipeline with payload validation and order state machine.",
      "Asynchronous confirmation trigger system handling transactional order logging.",
    ],
    challenges: [
      "Handling inventory race conditions during high-volume checkout testing.",
      "Structuring clean database models to handle fluctuating product attributes without schema bloat.",
    ],
    outcomes: [
      "Delivered a complete, responsive e-commerce application with seamless purchase flows.",
      "Achieved sub-120ms catalog response times through indexed queries and efficient state design.",
    ],
  },
  {
    slug: "school-erp-timetable",
    title: "School ERP & Automated Timetable Engine",
    category: "Backend",
    tagline: "Enterprise school operations management with an automated constraint-based timetable generator.",
    summary:
      "Led a team of five in developing a School ERP system supporting more than 500 users, with an automated timetable generator that reduced scheduling time by 95% and a MongoDB database with 15+ collections.",
    role: "Team Lead & Backend Architect (Artsy Technologies)",
    timeline: "Aug 2024 – Oct 2024",
    featured: true,
    repoUrl: "https://github.com/akdswordguy/ERP-System",
    liveDemoUrl: null,
    technologies: ["MongoDB (15+ Collections)", "Node.js", "Express", "Constraint Algorithms", "RBAC"],
    metrics: [
      { label: "Active Users", value: "500+" },
      { label: "Scheduling Reduction", value: "95%" },
      { label: "Database Schema", value: "15+ Collections" },
    ],
    problem:
      "Academic scheduling across multiple departments, classrooms, lab facilities, and teaching staff was done manually via spreadsheets. This process took administrative teams over a week per semester and regularly suffered from double-booked faculty and room conflicts.",
    solution:
      "Architected a centralized School ERP with a constraint-satisfaction scheduling engine that systematically balances instructor workloads, room capacities, and course requirements to generate conflict-free semester timetables in seconds.",
    architectureDetails: [
      "MongoDB document architecture spanning 15+ normalized collections (Users, Courses, Rosters, Rooms, Constraints).",
      "Backtracking constraint-satisfaction algorithm with heuristic pruning to resolve teacher-room collisions.",
      "Granular Role-Based Access Control (RBAC) securing student records, faculty grading, and admin settings.",
      "Batch export utilities generating exportable PDF and CSV timetables for each class section and teacher.",
    ],
    challenges: [
      "Managing complex constraint edge cases such as faculty availability windows and lab room equipment prerequisites.",
      "Leading and coordinating a 5-engineer team under tight project milestone deadlines.",
    ],
    outcomes: [
      "Successfully launched ERP platform serving 500+ active student and faculty accounts.",
      "Reduced timetable compilation time from days to under 5 minutes — a 95% efficiency improvement.",
      "Maintained zero scheduling conflicts across all class cohorts during live academic terms.",
    ],
  },
  {
    slug: "skylark-bi-agent",
    title: "Skylark Conversational BI Agent",
    category: "AI / Research",
    tagline: "Conversational business intelligence agent analyzing monday.com deals and work orders.",
    summary:
      "Developed a conversational AI-powered BI agent that integrates with monday.com boards to extract pipeline health, operational throughput, and executive summaries on demand.",
    role: "Full-Stack AI Developer",
    timeline: "2026",
    featured: false,
    repoUrl: "https://github.com/akdswordguy/skylark-bi-agent",
    liveDemoUrl: "https://skylark-bi-agent-lemon.vercel.app",
    technologies: ["Python", "FastAPI", "monday.com GraphQL API", "LLM Function Calling", "Next.js", "Vercel"],
    metrics: [
      { label: "Integration", value: "monday.com Live API" },
      { label: "Deployment", value: "Vercel Live" },
      { label: "Query Time", value: "< 1.5s" },
    ],
    problem:
      "Business leadership and project managers often struggle to synthesize actionable insights from fragmented boards, deal stages, and work order updates without building complex static reports.",
    solution:
      "Built an autonomous BI agent that queries live monday.com boards via GraphQL, interprets user queries in natural language, computes pipeline metrics on the fly, and returns rich synthesized analytics.",
    architectureDetails: [
      "GraphQL integration client with schema validation for monday.com boards.",
      "Function-calling orchestration layer converting natural language into targeted analytical queries.",
      "Interactive chat interface deployed on Vercel with streaming response rendering.",
    ],
    challenges: [
      "Optimizing GraphQL query depths to prevent rate limits on large project boards.",
      "Ensuring quantitative calculations remain deterministic and accurate.",
    ],
    outcomes: [
      "Publicly deployed and verified with active live demo on Vercel.",
      "Allows instantaneous operational querying without manual spreadsheet exports.",
    ],
  },
  {
    slug: "facial-expression-recognition",
    title: "Facial Expression Recognition with Graph Attention Networks",
    category: "Research",
    tagline: "Multimodal deep learning research published at ICCCNT 2025 (IIT Indore / IEEE EPS / AICTE).",
    summary:
      "Virtually presented research on deep learning and computer vision, developing a multimodal GAT-based model for facial expression recognition in collaboration with IIT Indore, IEEE EPS, and AICTE.",
    role: "Co-Author & Deep Learning Researcher",
    timeline: "2025",
    featured: false,
    repoUrl: null, // Published conference paper
    liveDemoUrl: null,
    technologies: ["Python", "PyTorch", "Graph Attention Networks (GAT)", "CNN", "OpenCV", "Affective Computing"],
    metrics: [
      { label: "Conference", value: "ICCCNT 2025" },
      { label: "Associations", value: "IIT Indore, IEEE EPS, AICTE" },
      { label: "Methodology", value: "Hybrid CNN + GAT" },
    ],
    problem:
      "Conventional grid-based CNN models for Facial Expression Recognition (FER) frequently suffer performance degradation when faces experience variations in pose, partial occlusion, or non-uniform lighting conditions, as they treat spatial features uniformly.",
    solution:
      "Formulated a hybrid framework combining Convolutional Neural Networks for local texture feature extraction with Graph Attention Networks (GATs) that model facial landmarks and structural attributes as geometric graph nodes, assigning attention weights to salient emotional cues (eyes, mouth, brows).",
    architectureDetails: [
      "Facial landmark graph construction mapping geometric relationships across key facial nodes.",
      "Self-attention mechanism inside GAT layers dynamically weighing spatial dependencies between landmark nodes.",
      "Multimodal fusion head combining spatial appearance vectors with structural landmark embeddings.",
    ],
    challenges: [
      "Balancing graph node connectivity to prevent oversmoothing in deeper GAT layers.",
      "Maintaining inference speed suitable for near real-time affective computing pipelines.",
    ],
    outcomes: [
      "Presented at the 16th International Conference on Computing, Communication and Networking Technologies (ICCCNT 2025).",
      "Demonstrated improved robustness against partial facial occlusions and angle shifts.",
    ],
  },
  {
    slug: "faction-turf",
    title: "FactionTurf — PR-Controlled Game",
    category: "Full-Stack",
    tagline: "Experimental multiplayer territory game driven by collaborative GitHub Pull Requests.",
    summary:
      "A GitHub PR-controlled multiplayer game where players claim and defend grid territories through open-source contributions and automated GitHub Actions workflows.",
    role: "Creator & Developer",
    timeline: "2025",
    featured: false,
    repoUrl: "https://github.com/akdswordguy/FactionTurf",
    liveDemoUrl: "https://faction-turf.vercel.app",
    technologies: ["TypeScript", "Next.js", "GitHub Actions", "Webhooks", "Vercel"],
    metrics: [
      { label: "Control Plane", value: "GitHub PRs" },
      { label: "Deployment", value: "Vercel Live" },
      { label: "Architecture", value: "GitOps Powered" },
    ],
    problem:
      "Exploring how Git workflows, CI/CD automation, and pull requests can serve as game mechanics and decentralized multiplayer state controllers.",
    solution:
      "Built a web-based grid map where moves, territory claims, and faction conflicts are submitted as structured pull requests, verified by CI automated tests, and merged to advance game turns.",
    architectureDetails: [
      "Vercel frontend rendering live territory map and faction leaderboard.",
      "Automated GitHub action validating moves against game rules before merging.",
    ],
    challenges: ["Preventing state race conditions when multiple players submit PRs simultaneously."],
    outcomes: ["Live deployment with working repository and interactive map visualizer."],
  },
  {
    slug: "exam-prep-scraper",
    title: "ExamPrepScraper",
    category: "Tools",
    tagline: "Python tool helping students discover free prep resources for Indian competitive exams.",
    summary:
      "A Python-based utility that indexes free preparation materials, syllabus roadmaps, and practice tests for NEET, JEE, UPSC, CUET, SSC CGL, and CLAT.",
    role: "Creator & Developer",
    timeline: "2025",
    featured: false,
    repoUrl: "https://github.com/akdswordguy/examPrepScraper",
    liveDemoUrl: null,
    technologies: ["Python", "BeautifulSoup4", "Requests", "CLI Utilities"],
    metrics: [
      { label: "Exams Supported", value: "8+ Major Exams" },
      { label: "License", value: "MIT Open Source" },
      { label: "Focus", value: "Student Accessibility" },
    ],
    problem:
      "Quality preparation materials for competitive examinations in India are often buried behind commercial paywalls or scattered across disorganized forum threads.",
    solution:
      "Built a structured scraper and catalog tool that compiles verified free resources, syllabus blueprints, and previous-year question sets into clean, accessible directories.",
    architectureDetails: [
      "Modular scrapers targeting reputable open-access educational repositories.",
      "CLI interface allowing students to filter resources by examination type and subject module.",
    ],
    challenges: ["Handling varied web page structures and ensuring linked materials remain active."],
    outcomes: ["Open-sourced on GitHub under the MIT license to assist competitive exam aspirants."],
  },
];
