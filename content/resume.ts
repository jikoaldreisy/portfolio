/**
 * Single source of truth for every word on this site.
 *
 * Two rules for future edits:
 *   1. Nothing goes in here that the resume does not support. No invented
 *      metrics, no invented projects, no employer product names.
 *   2. No specific part numbers or chip models. The portfolio says what the
 *      work was; the resume carries the exact hardware.
 */

export type Accent = "green" | "amber" | "cyan";

export const profile = {
  name: "Jiko Aldrei Sy",
  role: "Embedded software engineer and team leader",
  location: "Manila, Philippines",
  email: "jikoaldreisy@gmail.com",
  linkedin: "linkedin.com/in/jikoaldreisy",
  github: "github.com/jikoaldreisy",
  resume: "/Jiko-Aldrei-Sy-Resume.pdf",
  revision: "rev 3.1",
  unit: "JAS-01",
  lede:
    "Four years building firmware for industrial devices. Getting processors to talk to each other, shipping updates to hardware already out in the field, and keeping the networking underneath it all running. These days I lead the team that does it.",
} as const;

/** Headline metrics. Every one of these is a number from the resume. */
export const metrics = [
  { value: "4", unit: "yrs", label: "in embedded", accent: "green" },
  { value: "5-7", unit: "", label: "engineers led", accent: "cyan" },
  { value: "100", unit: "%", label: "remote updates", accent: "amber" },
  { value: "2", unit: "", label: "apps shipped", accent: "cyan" },
] as const;

/** The signal path in the hero: device side, the seam, then the screen. */
export type SignalNode = {
  id: string;
  domain: "device" | "app" | "both";
  accent: Accent;
  title: string;
  sub: string;
  tag: string;
  detail: string;
};

export const signalPath: SignalNode[] = [
  {
    id: "rt",
    domain: "device",
    accent: "green",
    title: "01. REAL-TIME CONTROL",
    sub: "Deterministic loop · fixed deadlines · cannot wait",
    tag: "HARD RT",
    detail:
      "The side with a deadline. It runs a control loop that must finish on time, every time, and it has no patience for anything that might block.",
  },
  {
    id: "linux",
    domain: "device",
    accent: "green",
    title: "02. EMBEDDED LINUX",
    sub: "Networking · update client · orchestration",
    tag: "SCHEDULED",
    detail:
      "The side with a scheduler. It handles the network, runs the update client and coordinates the device, but it can never promise exactly when it will answer.",
  },
  {
    id: "link",
    domain: "both",
    accent: "amber",
    title: "03. LINK AND DELIVERY",
    sub: "Serial · TCP · Modbus TCP · over-the-air updates",
    tag: "THE SEAM",
    detail:
      "Where the two sides have to agree. Several interfaces, each picked for what it is good at, plus the path that carries new firmware to a device already installed in the field.",
  },
  {
    id: "app",
    domain: "app",
    accent: "cyan",
    title: "04. APPLICATION LAYER",
    sub: "REST APIs · React and Next.js · PostgreSQL",
    tag: "THE SCREEN",
    detail:
      "The end people actually look at. Same system, opposite end: the interface and the API behind it, built so someone else can take it over.",
  },
];

export type ProjectGroup = "device" | "app";

export type Project = {
  id: string;
  /** Which half of the system: on the device, or on the screen. */
  group: ProjectGroup;
  category: "EMBEDDED" | "TOOLING" | "FULL-STACK" | "FULL SYSTEM";
  accent: Accent;
  status: string;
  title: string;
  summary: string;
  context: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
  problem: string;
  did: string[];
  hard: string;
  result: string[];
  flow: string[];
  /** Screenshots of the finished thing. Shown in the inspector. */
  shots?: { src: string; alt: string; caption?: string }[];
};

export const projects: Project[] = [
  {
    id: "ota",
    group: "device",
    category: "FULL SYSTEM",
    accent: "green",
    status: "IN PRODUCTION",
    title: "Updates without the drive",
    summary:
      "An over-the-air update system, both ends: the web application that manages releases, and the embedded side that applies them.",
    context: ["Web app and firmware", "Multi-processor device", "Field-installed units"],
    stack: [
      "C/C++",
      "Embedded Linux",
      "React",
      "Java",
      "Spring Boot",
      "Bash",
    ],
    metrics: [
      { value: "100%", label: "remote" },
      { value: "70-80%", label: "less on-site" },
    ],
    problem:
      "Every device held several separate processors, each with its own firmware. Updating any of them meant physically sending an engineer to wherever the device was installed. That capped how often anything could be fixed or improved.",
    did: [
      "Worked across the whole system: the web application that manages updates, and the embedded applications that receive them.",
      "Built the web side with React on the front and Java and Spring Boot behind it.",
      "Integrated an over-the-air platform into the device so every processor could be updated remotely.",
      "Handled delivery to three to four targets inside a single unit, each reached by a different route on the board.",
      "Kept maintaining it afterwards, which is most of the real work in an update system.",
    ],
    hard:
      "An update that fails halfway leaves a device nobody can reach. Several processors in one box makes that worse, because they are not independent and one of the things being updated is the processor running the update.",
    result: [
      "100% of updates deliverable remotely",
      "On-site work cut by roughly 70-80%",
    ],
    flow: [
      "Release is published from the web application",
      "Device checks in and pulls the package",
      "Update client verifies before touching anything",
      "Each processor flashed in a safe order",
      "Device reports back, or rolls back",
    ],
  },
  {
    id: "ipc",
    group: "device",
    category: "EMBEDDED",
    accent: "green",
    status: "IN PRODUCTION",
    title: "Two processors, one conversation",
    summary:
      "Keeping a general-purpose processor and a real-time one in sync inside one box.",
    context: ["Linux processor", "Real-time controller", "Four interfaces"],
    stack: ["C/C++", "Serial", "TCP", "Modbus TCP"],
    metrics: [
      { value: "4", label: "interfaces" },
      { value: "prod", label: "path" },
    ],
    problem:
      "Inside one device, a processor running Linux and a processor running a real-time control loop had to exchange state continuously. They share no memory and no clock, and each one fails in a way the other cannot see.",
    did: [
      "Built and maintained the communication link between the two sides.",
      "Supported it across several interfaces, each picked for what it is actually good at.",
      "Debugged the failures that only show up with both sides running: stalls, drift, and stability issues in production units.",
    ],
    hard:
      "The two sides disagree about time. The real-time side cannot wait; the Linux side cannot promise. Most of the engineering is deciding what happens when a message arrives late rather than not at all, and being able to watch both halves at once to prove which one was actually at fault.",
    result: ["Ran as the production link between both processors"],
    flow: [
      "Linux side queues a message and carries on",
      "Message crosses the chosen interface",
      "Real-time side picks it up inside its deadline",
      "State, or silence, comes back the other way",
      "Late is handled differently from lost",
    ],
  },
  {
    id: "builds",
    group: "device",
    category: "TOOLING",
    accent: "amber",
    status: "TEAM-WIDE",
    title: "It works on every machine",
    summary: "Making embedded builds reproducible instead of mysterious.",
    context: ["Multiple teams", "Shared toolchains", "CI and local"],
    stack: ["Docker", "Bash", "Reproducible builds", "Toolchains"],
    metrics: [
      { value: "~50%", label: "fewer env bugs" },
      { value: "1", label: "image" },
    ],
    problem:
      "Embedded toolchains are fussy about their environment, and several teams were building and validating the same firmware on machines configured slightly differently. A real share of the bugs being reported were environment artefacts, not code.",
    did: [
      "Containerised development, testing, and deployment with Docker.",
      "Isolated each toolchain so a build depended on the image, not the laptop.",
      "Standardised update validation so every team tested the same artefact the same way.",
    ],
    hard:
      "Reproducibility is not just the compiler. It is the toolchain version, the flashing tool, and the validation steps, and they all have to move together or the container is only pretending to help.",
    result: ["Environment-related issues down by roughly 50%"],
    flow: [
      "Source enters a pinned image",
      "Build runs with an isolated toolchain",
      "Tests run against that exact artefact",
      "Update validation runs the same way for every team",
      "The image, not the laptop, is the dependency",
    ],
  },
  {
    id: "ims",
    group: "app",
    category: "FULL-STACK",
    accent: "cyan",
    status: "LIVE",
    title: "Inventory for a car parts shop",
    summary:
      "A full-stack inventory management system for a parts retailer. Purely a web application, built end to end.",
    context: ["Car parts retail", "Freelance client", "Hand-off expected"],
    stack: ["React", "Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    metrics: [
      { value: "live", label: "deployed" },
      { value: "e2e", label: "scope" },
    ],
    problem:
      "A car parts shop needed to track its stock properly. The requirements arrived as outcomes rather than a specification, so the work started with figuring out how the shop actually runs before any of it could be built.",
    did: [
      "Built the application end to end: the interface, the REST API, and the database behind it.",
      "Worked with the client directly to turn what they wanted into something buildable.",
      "Deployed it so the shop could use it, rather than leaving it running on a laptop.",
    ],
    hard:
      "Inventory is unforgiving about state: the count in the database has to match the count on the shelf. It is the same shape as the firmware work — two things that have to stay in sync, where a disagreement is only discovered long after it happened.",
    result: [
      "Built, deployed and publicly reachable",
      "One of 2 full-stack applications I delivered",
    ],
    flow: [
      "Client describes how the shop actually runs",
      "Turn that into a data model that matches the shelves",
      "REST API and database behind it",
      "An interface the shop staff can actually use",
      "Deployed so it keeps running without me",
    ],
    /* Drop screenshots into public/work/ and list them here. Keep the alt
       text descriptive — it is what a screen reader gets instead. */
    shots: [],
  },
];

export type Layer = {
  id: number;
  code: string;
  accent: Accent;
  name: string;
  sub: string;
  title: string;
  description: string;
  tools: string[];
  protocols: string[];
  principle: string;
};

export const layers: Layer[] = [
  {
    id: 0,
    code: "L1",
    accent: "green",
    name: "Board and bring-up",
    sub: "Getting a new board to say something",
    title: "Board bring-up and debugging",
    description:
      "The first hours with hardware: flashing it, attaching a debugger, and halting both processors at once to work out which half is lying to you.",
    tools: [
      "JTAG bring-up",
      "Debugger and breakpoints",
      "Flashing and recovery",
      "Hardware-in-the-loop testing",
      "Root-cause analysis",
    ],
    protocols: ["UART", "I²C", "Serial consoles", "Debug probes"],
    principle:
      "// First question on any new board: does it talk at all?\n// Halt both sides, compare their view of the same moment,\n// and find out which one is wrong before writing any feature.",
  },
  {
    id: 1,
    code: "L2",
    accent: "green",
    name: "Firmware and embedded Linux",
    sub: "Real-time and scheduled, side by side",
    title: "Firmware and embedded Linux",
    description:
      "Two execution models in one device. One side has a deadline it cannot miss; the other has a scheduler and cannot promise. Most of the work lives in how they coexist.",
    tools: [
      "C and C++",
      "Embedded Linux",
      "Real-time control loops",
      "Inter-processor communication",
      "System stability work",
    ],
    protocols: ["Shared buffers", "Message passing", "Watchdogs", "Process isolation"],
    principle:
      "// The real design decision is not 'how do we send it'\n// but 'what happens when it arrives late'.\n// Late and lost need different answers.",
  },
  {
    id: 2,
    code: "L3",
    accent: "amber",
    name: "Links and protocols",
    sub: "Layer 2 up to the socket",
    title: "Links, networking and protocols",
    description:
      "Where my degree and my first job still pay off: reading a system by its connections. Ethernet frames up through TCP and UDP, inside the Linux networking stack.",
    tools: [
      "Linux networking stack",
      "Interface configuration",
      "Packet flow analysis",
      "Protocol handling",
      "Device-to-device comms",
    ],
    protocols: ["TCP/IP", "UDP", "Sockets", "Modbus TCP", "Raw TCP", "OSI layers 2-4"],
    principle:
      "// A system is easier to read by its connections\n// than by its features. Start at the seam,\n// not at the component.",
  },
  {
    id: 3,
    code: "L4",
    accent: "amber",
    name: "Delivery and tooling",
    sub: "Getting it onto real hardware, repeatably",
    title: "Delivery, builds and release",
    description:
      "Shipping firmware to hardware in the field, and making sure the thing you shipped is the thing you tested. Plus the team side: breaking work up and keeping releases moving.",
    tools: [
      "Over-the-air updates",
      "Docker",
      "Reproducible builds",
      "Isolated toolchains",
      "Release coordination",
      "Code review",
    ],
    protocols: ["Signed images", "Staged rollout", "Rollback", "Validation gates"],
    principle:
      "// Remote updates are not a convenience feature.\n// They turn a mistake that needs a technician and a drive\n// into a mistake that needs a deploy.",
  },
  {
    id: 4,
    code: "L5",
    accent: "cyan",
    name: "Application layer",
    sub: "The end people actually look at",
    title: "APIs, databases and interfaces",
    description:
      "The opposite end of the same system: the web services and interfaces that sit on top of the devices, plus freelance full-stack work built to be handed over rather than babysat.",
    tools: [
      "TypeScript and JavaScript",
      "React and Next.js",
      "Java and Spring Boot",
      "NestJS and Node.js",
      "PostgreSQL, MySQL, MariaDB",
      "REST API design",
    ],
    protocols: ["REST", "HTTP", "SQL", "JSON"],
    principle:
      "// Same instinct as firmware:\n// name the boundary, keep it narrow,\n// and make it survivable by whoever inherits it.",
  },
];

export type Role = {
  title: string;
  org: string;
  when: string;
  current: boolean;
  points: string[];
};

export const roles: Role[] = [
  {
    title: "Embedded Team Leader",
    org: "Ifelse Corp. / Manila",
    when: "May 2025 - now",
    current: true,
    points: [
      "Own root-cause analysis for networking, inter-processor, and stability issues in production.",
      "Review and approve changes, and push for clean architecture and maintainable design.",
      "Coordinate development across a team of 5-7 engineers.",
      "Break features into tasks people can work on in parallel, and keep releases moving.",
    ],
  },
  {
    title: "Web Developer",
    org: "Freelance / Remote",
    when: "May 2025 - now",
    current: true,
    points: [
      "Built 2 full-stack web applications with React and NestJS-based frameworks.",
      "Implemented REST APIs and database integrations.",
      "Turned client requirements into usable interface designs.",
    ],
  },
  {
    title: "Embedded Software Engineer",
    org: "Ifelse Corp. / Manila",
    when: "Apr 2024 - Apr 2025",
    current: false,
    points: [
      "Integrated an OTA platform to update 3-4 processors per device, reaching 100% remote updates and cutting on-site work by roughly 70-80%.",
      "Built and maintained inter-processor communication between a Linux processor and a real-time controller across four interfaces.",
      "Containerised build, test, and deploy with Docker, cutting environment-related issues by roughly 50%.",
    ],
  },
  {
    title: "Associate Embedded Software Engineer",
    org: "Sercomm / Muntinlupa",
    when: "Dec 2022 - Sep 2023",
    current: false,
    points: [
      "Implemented and debugged inter-processor and device-to-device communication over several protocols.",
      "Worked on networking software across OSI layers 2 to 4.",
      "Worked in the Linux networking stack on interfaces, packet flow, and protocol handling.",
    ],
  },
];

export const education = {
  degree: "BS Electronics Engineering",
  focus: "Advanced Internet Protocol Networking",
  school: "Mapua University",
  period: "2015 - 2023",
} as const;

export const sections = [
  { id: "overview", label: "OVERVIEW" },
  { id: "embedded", label: "EMBEDDED" },
  { id: "web", label: "WEB" },
  { id: "stack", label: "STACK" },
  { id: "console", label: "CONSOLE" },
] as const;
