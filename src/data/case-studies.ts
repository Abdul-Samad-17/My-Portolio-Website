// Real case studies for Abdul Samad's portfolio.
// Sourced from reference/content-brief.md (Abdul's CV, public GitHub, and project READMEs).

export type CaseStudyKind = "system" | "product";

export type CaseStudyTheme =
  | "pipelines"
  | "robotics"
  | "agents"
  | "products";

export interface CaseStudyDecision {
  choice: string;
  why: string;
  rejected?: string[];
}

export interface CaseStudyResult {
  metric: string;
  label: string;
}

export interface CaseStudySection {
  heading: string;
  body: string;
  points?: string[];
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
  width?: number;
  height?: number;
}

export interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  kind: CaseStudyKind;
  theme: CaseStudyTheme;
  featured?: boolean;
  title: string;
  employer: string;
  period: string;
  oneLiner: string;
  summary: string;
  problem: string;
  constraints?: string[];
  diagram?: "eval" | "mcp" | "kgrag" | "docs" | "gateway" | "generic" | null;
  diagramCaption?: string;
  decisions?: CaseStudyDecision[];
  sections: CaseStudySection[];
  stack: string[];
  ownership: string;
  results: CaseStudyResult[];
  tags: string[];
  aliases: string[];
  live?: string;
  links?: CaseStudyLink[];
  images?: CaseStudyImage[];
}

export type CaseStudySlug =
  | "content-refresh-pipeline"
  | "assistive-navigation"
  | "daftar"
  | "schedule-aware-cc"
  | "capital-play";

export const CASE_STUDY_SLUGS: CaseStudySlug[] = [
  "schedule-aware-cc",
  "content-refresh-pipeline",
  "assistive-navigation",
  "daftar",
  "capital-play",
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "schedule-aware-cc",
    kind: "system",
    theme: "pipelines",
    featured: true,
    title: "How much of learned congestion control is just knowing the schedule?",
    employer: "Co-author (with Faizan Ahmed)",
    period: "Semester project, 2026",
    oneLiner: "Measuring how much of learned congestion control's gain comes from schedule knowledge versus learning.",
    summary: "Co-authored semester project (with Faizan Ahmed, 2026) building a flow-level simulator, a 121-parameter rate controller, and baselines given the same schedule knowledge. About 95% of the gain in mean slowdown came from knowing the schedule, and learning's extra edge was significant only under distribution shift.",
    problem: "AI training sends data in synchronized bursts, and one slow flow stalls the whole step. Learned controllers often look strong because their baselines lack the same information.",
    constraints: [
      "Evaluated on a single simulated bottleneck.",
      "Used re-implemented baselines rather than original implementations.",
      "No hardware test was conducted.",
    ],
    diagram: null,
    decisions: [
      {
        choice: "Give baselines the same schedule knowledge as the learned controller",
        why: "Separates the gain from having schedule information from any extra benefit of learning.",
        rejected: ["Comparing learned controllers only against uninformed baselines that lack the same information."],
      },
      {
        choice: "Compact 121-parameter rate controller",
        why: "Kept the learned controller small and evaluated against a simple rule given the same schedule knowledge.",
      },
      {
        choice: "Check findings with a packet-level check and distribution shift",
        why: "Tested whether the flow-level edge over the simple rule held under distribution shift and at packet level.",
      },
    ],
    sections: [
      {
        heading: "What we built",
        body: "Built a flow-level simulator, a 121-parameter rate controller, and baselines given the same schedule knowledge to compare fairly against an uninformed Barre-style baseline.",
        points: [
          "Flow-level simulator",
          "121-parameter rate controller",
          "Baselines given the same schedule knowledge",
        ],
      },
      {
        heading: "Results",
        body: "On mean slowdown (lower is better), the learned policy reached 1.293, the simple rule reached 1.311, and the uninformed Barre-style baseline reached 1.646. About 95% of the gain came from knowing the schedule, and learning's extra edge was significant only under distribution shift.",
      },
      {
        heading: "What didn't work",
        body: "Forecasting other jobs' compute time gave no benefit. In the packet-level check, the simple rule and the learned policy tied.",
      },
      {
        heading: "Limits",
        body: "Single simulated bottleneck, re-implemented baselines, and no hardware test. AI agents assisted implementation and drafting.",
      },
    ],
    stack: ["Networking", "Machine Learning", "RDMA", "Python", "Numba"],
    ownership: "Co-author (with Faizan Ahmed), semester project, 2026. AI agents assisted implementation and drafting.",
    results: [
      { metric: "1.293", label: "Learned policy mean slowdown (lower is better)" },
      { metric: "1.311", label: "Simple rule mean slowdown (lower is better)" },
      { metric: "1.646", label: "Uninformed Barre-style mean slowdown" },
      { metric: "~95%", label: "Share of gain from knowing the schedule" },
    ],
    tags: ["Networking", "Machine Learning", "RDMA", "Python", "Numba"],
    aliases: [
      "schedule-aware-cc",
      "schedule aware",
      "learned congestion control",
      "data center congestion",
      "congestion-control",
      "rdma",
      "numba",
      "faizan-ahmed",
    ],
    links: [
      { label: "Code", href: "https://github.com/Abdul-Samad-17/schedule-aware-cc" },
      { label: "Paper", href: "https://github.com/Abdul-Samad-17/schedule-aware-cc/blob/main/paper/schedule-aware-cc-paper.pdf" },
      { label: "DOI", href: "https://doi.org/10.5281/zenodo.25668108" },
    ],
    images: [
      {
        src: "/images/projects/schedule-aware-cc/schedule-aware-cc-architecture-v2.png",
        alt: "Diagram of schedule-aware rate control: a fair-share anchor and a small learned policy set each flow's rate on a shared bottleneck.",
        caption: "System overview: traffic, controller, bottleneck, training and results (flow-level simulation).",
        fit: "contain",
        width: 3600,
        height: 2240,
      },
    ],
  },
  {
    slug: "content-refresh-pipeline",
    kind: "system",
    theme: "pipelines",
    featured: true,
    title: "Content-Refresh Scoring Pipeline",
    employer: "FlyRank",
    period: "Jul 2026 – Aug 2026",
    oneLiner: "Machine learning pipeline ranking content decay risk across warehouse-scale datasets using DuckDB and Random Forest.",
    summary: "Built and validated an end-to-end ML scoring pipeline at FlyRank to rank content pages by decline risk. Designed analytical DuckDB queries across warehouse-scale data, engineered decay features, conducted leakage audits, and trained Random Forest models validated with client-holdout splits.",
    problem: "Rank content pages by decline risk across a data warehouse containing tens of millions of rows, identifying pages that require content refreshes before organic traffic decay occurs.",
    constraints: [
      "Must execute efficiently over warehouse tables containing tens of millions of rows without memory exhaustion.",
      "Must guarantee zero target leakage between historical content features and future performance labels.",
      "Pipeline outputs must be validated on client-holdout splits to ensure generalization across unobserved domains.",
    ],
    diagram: null,
    decisions: [
      {
        choice: "DuckDB for analytical querying and feature calculation",
        why: "Allowed vectorized SQL processing directly over columnar warehouse data with minimal memory footprint and fast aggregations.",
        rejected: ["Pure Python in-memory pandas loops that failed to scale over tens of millions of records."],
      },
      {
        choice: "Independent leakage-audit process with holdout validation",
        why: "Identified and removed a label-derived feature that was artificially inflating cross-validation metrics, ensuring true generalization.",
        rejected: ["Standard random train/test splits that allowed temporal and domain information leakage."],
      },
      {
        choice: "Random Forest ranking model over heuristic baselines",
        why: "Captured non-linear feature interactions between content age, velocity, and decay metrics to achieve 3x precision improvement.",
        rejected: ["Linear regression and static threshold heuristics that failed to rank high-risk pages effectively."],
      },
    ],
    sections: [
      {
        heading: "Approach",
        body: "Designed DuckDB analytical pipelines to ingest and process tens of millions of warehouse records. Executed feature engineering focused on content decline velocity, conducted a rigorous data leakage audit, corrected label-derived artifacts, and validated performance through client-holdout testing against historical baselines.",
        points: [
          "Vectorized feature computation using DuckDB over warehouse datasets",
          "Feature engineering and leakage audit isolating label contamination",
          "Client-holdout validation testing against historical production baselines",
          "Random Forest modeling delivering 0.74 precision@50",
        ],
      },
    ],
    stack: ["Python", "scikit-learn", "pandas", "DuckDB", "Random Forest"],
    ownership: "Independently designed the feature engineering and leakage-audit process, and found and corrected a label-derived feature.",
    results: [
      { metric: "0.74", label: "Precision@50 on client-holdout validation" },
      { metric: "3x", label: "Improvement over historical baseline heuristic" },
      { metric: "10M+", label: "Warehouse records processed efficiently with DuckDB" },
    ],
    tags: ["Machine Learning", "DuckDB", "Feature Engineering", "Python", "Pipelines"],
    aliases: ["content-refresh-pipeline", "flyrank", "flyrank-scoring-pipeline", "scoring-pipeline", "decay-pipeline"],
  },
  {
    slug: "assistive-navigation",
    kind: "system",
    theme: "robotics",
    featured: true,
    title: "AI Assistive Navigation System",
    employer: "FAST NUCES",
    period: "Oct 2025 – Present",
    oneLiner: "Assistive robotics system combining 360-degree LiDAR-camera sensor fusion, YOLOv8, and ROS2 for visually impaired users.",
    summary: "Engineered an edge-deployed assistive navigation system for visually impaired users. Fuses 360-degree RPLIDAR spatial distance data with real-time YOLOv8 object detection and DeepSORT tracking on an ESP32 and Raspberry Pi 4 running ROS2, outputting low-latency directional spatial audio.",
    problem: "Safe, independent mobility and obstacle avoidance for visually impaired users in complex, dynamic indoor and outdoor environments without relying on cellular cloud connectivity.",
    constraints: [
      "Must run on low-power edge hardware (Raspberry Pi 4 and ESP32) within a wearable power budget.",
      "End-to-end audio feedback latency must remain strictly under 200 ms for immediate collision avoidance.",
      "Must operate reliably across dynamic lighting conditions and varied indoor/outdoor environments.",
    ],
    diagram: null,
    decisions: [
      {
        choice: "360-degree LiDAR and camera sensor fusion",
        why: "Combined millimeter-accurate RPLIDAR distance mapping with camera object classification to cut collision risk by 70%.",
        rejected: ["Camera-only depth estimation which degraded severely in low-light environments and lacked full 360° awareness."],
      },
      {
        choice: "ROS2 middleware on edge hardware",
        why: "Provided real-time publish-subscribe node architecture for sensor streams with deterministic scheduling between Pi 4 and ESP32.",
        rejected: ["Monolithic Python scripts that introduced thread blocking and uncoordinated sensor polling."],
      },
      {
        choice: "YOLOv8 coupled with DeepSORT tracking",
        why: "Delivered 92% object re-identification accuracy to continuously track moving obstacles and pedestrians across sequential frames.",
        rejected: ["Single-frame object detection without tracking, which caused audio alert jitter on temporary occlusions."],
      },
    ],
    sections: [
      {
        heading: "Approach",
        body: "Integrated an RPLIDAR unit and wide-angle camera with an ESP32 micro-controller and Raspberry Pi 4 running ROS2. Deployed lightweight YOLOv8 models for object detection and DeepSORT for multi-object tracking, fusing spatial depth coordinates with classified labels to generate intuitive spatial audio cues under 200 ms.",
        points: [
          "360-degree LiDAR-camera fusion cutting collision risk by 70%",
          "YOLOv8 and DeepSORT achieving 92% re-identification accuracy",
          "Deterministic ROS2 edge communication between Raspberry Pi 4 and ESP32",
          "Spatial audio feedback delivered in under 200 ms",
        ],
      },
    ],
    stack: ["YOLOv8", "DeepSORT", "ROS2", "Sensor Fusion", "RPLIDAR", "ESP32", "Raspberry Pi 4", "Python", "C++"],
    ownership: "Lead developer on computer vision tracking, LiDAR-camera sensor fusion, and ROS2 messaging nodes.",
    results: [
      { metric: "92%", label: "Re-identification accuracy with DeepSORT" },
      { metric: "70%", label: "Collision risk reduction via 360° LiDAR-camera fusion" },
      { metric: "<200ms", label: "End-to-end audio feedback latency" },
      { metric: "60%", label: "Improvement in independent user mobility" },
    ],
    tags: ["Robotics", "Computer Vision", "ROS2", "LiDAR", "Sensor Fusion", "Edge AI"],
    aliases: ["assistive-navigation", "ai-assistive-navigation", "lidar-navigation", "robotics-navigation", "vision-navigation"],
  },
  {
    slug: "daftar",
    kind: "system",
    theme: "agents",
    featured: false,
    title: "Daftar: Workplace Simulation",
    employer: "AICON'26 Build With AI",
    period: "2026",
    oneLiner: "Multi-agent workplace simulation where fresh graduates complete a 'first shift' with an AI team grading six workplace skills.",
    summary: "Built at AICON'26 Build With AI by team nexora. Immerses fresh graduates in a simulated 'first shift' with an AI-generated team (CEO, manager, senior, peer, client) with private knowledge contexts. Features hidden browser tests, an automated QA bot filing bug reports, and an AI evaluator that scores six workplace competencies quoting the graduate's own messages.",
    problem: "Fresh engineering graduates face steep workplace culture and communication shocks without realistic environments to practice conflict resolution, task prioritization, and cross-functional team interactions.",
    constraints: [
      "Persona agents must maintain strict private knowledge boundaries without leaking hidden scenario facts.",
      "Interactive responses must stream quickly within conversational turn limits on Vercel serverless functions.",
      "Evaluation grading must be objective, reproducible, and directly grounded in exact quotes from user messages.",
    ],
    diagram: null,
    decisions: [
      {
        choice: "Multi-agent persona architecture with private knowledge",
        why: "Gave each persona (CEO, manager, senior engineer, peer, client) distinct goals and isolated knowledge, creating realistic team dynamics.",
        rejected: ["Single monolithic system prompt acting as all team members, which suffered from persona blending and context leaks."],
      },
      {
        choice: "Browser-executed hidden tests and QA bug bot",
        why: "Injected unexpected real-time workplace events (such as QA filing bugs during client calls) to test realistic prioritization under pressure.",
        rejected: ["Static multiple-choice questionnaires and scripted decision trees."],
      },
      {
        choice: "Quotation-grounded rubric evaluation",
        why: "Ensured the final assessment of six core workplace skills referenced specific verbatim statements by the user for constructive feedback.",
        rejected: ["Subjective numerical scores without verifiable textual evidence."],
      },
    ],
    sections: [
      {
        heading: "Approach",
        body: "Architected a multi-agent simulation using Google Gemini and Next.js deployed on Vercel. Engineered separate persona prompts with scoped memory, built an asynchronous task engine that runs hidden browser checks, and implemented an evaluation pipeline that generates granular scores across six competencies with supporting evidence.",
        points: [
          "5 distinct AI personas (CEO, Manager, Senior, Peer, Client) with private knowledge",
          "Hidden tests running in the browser with automated QA bug filing",
          "Automated evaluation across 6 core workplace skills citing user messages",
          "Real-time streaming multi-turn chat built with Next.js and Gemini on Vercel",
        ],
      },
    ],
    stack: ["Gemini", "Next.js", "TypeScript", "Vercel", "Tailwind CSS"],
    ownership: "Built by Abdul Samad with team nexora.",
    results: [
      { metric: "6", label: "Core workplace skills evaluated and scored" },
      { metric: "5", label: "Distinct AI personas with private knowledge" },
      { metric: "100%", label: "Evaluation backed by verifiable message quotation" },
    ],
    tags: ["Multi-Agent", "Gemini", "Next.js", "AI Simulation", "LLM Evaluation"],
    aliases: ["daftar", "trydaftar", "workplace-simulation", "nexora", "team-nexora"],
    images: [
      {
        src: "/images/projects/daftar/daftar-homepage.png",
        alt: "Daftar landing page showing the first-day workplace simulation setup",
        caption: "Daftar landing page at trydaftar.vercel.app",
      },
    ],
  },
  {
    slug: "capital-play",
    kind: "product",
    theme: "products",
    featured: false,
    title: "Capital Play",
    employer: "Personal Project",
    period: "2025",
    oneLiner: "Sports ground booking platform with 3 role dashboards, dynamic slot generation, rule-based promotions, and real-time messaging.",
    summary: "Full-stack sports venue booking platform built with React, TypeScript, Node.js, Express, Sequelize, PostgreSQL (Supabase), and Socket.io. Features 3 dedicated role dashboards (Player, Owner, Admin), dynamic slot generation combining weekly availability and date overrides, an in-process booking expiration job ('Ghost Engine'), a rule-based promotion engine, live messaging, owner verification/banking, reviews, and moderation reports.",
    problem: "Sports ground owners and players often rely on manual venue coordination, which leads to booking conflicts, stale pending holds, scattered chat history, and inconsistent administrative oversight.",
    constraints: [
      "Slot generation must merge recurring weekly availability, date-specific overrides/closures, and existing booked or blocked slots.",
      "Unconfirmed pending bookings must expire automatically and release their slot holds without manual owner intervention.",
      "Architecture must enforce 3 distinct permission tiers (Player, Owner, Admin) with JWT authentication, RBAC, and audit logging.",
    ],
    diagram: null,
    decisions: [
      {
        choice: "Dynamic slot generation with an in-process expiration job",
        why: "Slots are computed on demand from weekly availability, date overrides, and live slot states, while an expiration job checks overdue pending bookings every 5 minutes, marks them expired, releases their holds, and rolls back promotion usage.",
        rejected: ["Manual venue owner approval flows that leave unconfirmed pending holds blocking slots indefinitely."],
      },
      {
        choice: "Socket.io for real-time messaging and live updates",
        why: "Provides persistent, bi-directional WebSocket chat between players, owners, and platform admins alongside live booking state updates backed by PostgreSQL.",
        rejected: ["Periodic HTTP polling which added latency and unnecessary load for active chat conversations."],
      },
      {
        choice: "Rule-based promotion engine with usage rollback",
        why: "Validates active ground-scoped promotions and rules during checkout, snapshots applied discounts on the booking, and rolls back promotion usage if a pending booking expires.",
        rejected: ["Hardcoded flat discounts that could not be scoped to specific grounds or safely reverted on expiry."],
      },
    ],
    sections: [
      {
        heading: "Approach",
        body: "Engineered a full-stack web application with React, TypeScript, Vite, and Tailwind CSS on the frontend (Vercel), and Node.js, Express, and Sequelize backed by PostgreSQL on Supabase (Render). Added Socket.io for live messaging, Cloudinary for media uploads, JWT authentication with RBAC, owner verification and banking workflows, ground reviews, and admin moderation with action logging.",
        points: [
          "3 role-tailored dashboards for Players, Owners, and Administrators",
          "Dynamic slot generation merging weekly availability, date overrides, and booked/blocked states",
          "In-process expiration job releasing overdue pending holds and rolling back promotion usage",
          "Real-time persistent messaging via Socket.io and Cloudinary media storage",
          "Owner verification, banking management, reviews, and admin moderation with audit logs",
        ],
      },
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Sequelize", "PostgreSQL", "Supabase", "Socket.io", "Tailwind CSS", "Cloudinary"],
    ownership: "Full-stack developer responsible for architecture, real-time socket communications, relational database design, slot/expiration logic, and promotion engine.",
    results: [
      { metric: "3 Roles", label: "Dedicated Player, Owner, and Admin dashboards with RBAC" },
      { metric: "Automated", label: "Dynamic slot generation and overdue booking expiration" },
      { metric: "Real-time", label: "Persistent Socket.io messaging and live booking updates" },
    ],
    tags: ["Full-Stack", "React", "Node.js", "PostgreSQL", "Supabase", "Socket.io", "Real-Time"],
    aliases: ["capital-play", "sports-booking", "ghost-engine", "venue-booking", "ground-booking"],
    live: "https://capital--play.vercel.app",
    images: [
      { src: "/images/projects/capital-play/capital-play-homepage.png", alt: "Capital Play landing page", caption: "Landing page with venue discovery search" },
      { src: "/images/projects/capital-play/capital-play-grounds.png", alt: "Capital Play grounds listing", caption: "Grounds discovery with sport filters and grid/map toggle" },
      { src: "/images/projects/capital-play/capital-play-user-dashboard.png", alt: "Capital Play player dashboard", caption: "Player dashboard showing bookings, rewards, and activity feed" },
      { src: "/images/projects/capital-play/capital-play-messaging.png", alt: "Capital Play real-time messaging", caption: "Real-time Socket.io chat between owners and platform admin" },
      { src: "/images/projects/capital-play/capital-play-admin-dashboard.png", alt: "Capital Play admin dashboard", caption: "Admin dashboard with platform metrics and moderation shortcuts" },
    ],
  },
];

export const CASE_STUDY_THEMES: { id: CaseStudyTheme; label: string; blurb: string }[] = [
  {
    id: "pipelines",
    label: "ML Pipelines",
    blurb: "High-throughput predictive feature engineering and model scoring pipelines.",
  },
  {
    id: "robotics",
    label: "Computer Vision & Robotics",
    blurb: "Real-time edge tracking, sensor fusion, and assistive robotics architectures.",
  },
  {
    id: "agents",
    label: "Agent Systems",
    blurb: "Multi-agent persona simulations with automated evaluation and browser testing.",
  },
  {
    id: "products",
    label: "Full-Stack Products",
    blurb: "Production full-stack platforms with real-time state synchronization and automated engines.",
  },
];

export const caseStudiesByTheme = CASE_STUDY_THEMES.map((theme) => ({
  ...theme,
  studies: caseStudies.filter((study) => study.theme === theme.id),
})).filter((group) => group.studies.length > 0);

export const caseStudyBySlug = new Map<string, CaseStudy>(
  caseStudies.map((study) => [study.slug, study])
);

export const featuredCaseStudies = caseStudies.filter((study) => study.featured);
export const systemCaseStudies = caseStudies.filter((study) => study.kind === "system");
export const productCaseStudies = caseStudies.filter((study) => study.kind === "product");

export function getCaseStudyPath(slug: string): string {
  return `/work/${slug}`;
}

export function getAdjacentCaseStudies(currentSlug: string): {
  previous: CaseStudy | null;
  next: CaseStudy | null;
} {
  const currentIndex = caseStudies.findIndex((study) => study.slug === currentSlug);
  if (currentIndex === -1) return { previous: null, next: null };

  const previous = currentIndex > 0 ? caseStudies[currentIndex - 1] : null;
  const next = currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : null;

  return { previous, next };
}
