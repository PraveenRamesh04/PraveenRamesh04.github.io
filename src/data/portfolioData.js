export const portfolioData = {
  hero: {
    name: "Praveen Ramesh",
    login: "PraveenRamesh04",
    avatar: "./assets/avatar.webp",
    title: "Flutter and Python Developer · Mobile, Web, Desktop & Tooling",
    headline: "Flutter apps on REST APIs. Python tools that check their own output.",
    tagline:
      "5+ years in software. I build cross-platform Flutter apps for Android, iOS, web and desktop, and tested Python command-line tools and media pipelines — owning the work from requirements and specs through to delivery.",
    bio: "Flutter and Python developer. Cross-platform apps on REST APIs, and tested Python CLIs and media pipelines.",
    variant: 'skeuo'
  },
  about: {
    description:
      "Flutter and Python developer with 5+ years building software across mobile, web and desktop — and before that, Unity games and VR training simulations. I own products from requirement gathering and specs through development, with a focus on performance and user-friendly UI/UX."
  },
  impact: [
    { value: "5+", label: "years building software" },
    { value: "3", label: "production apps built and delivered" },
    { value: "5", label: "domains — media, data, workspace, games, VR simulation" },
    { value: "4", label: "platforms — Android, iOS, Web, Desktop" }
  ],
  story: {
    title: "Games taught me craft. Products taught me impact.",
    beats: [
      {
        period: "2021 · Games",
        heading: "Learned to make things feel good",
        text: "Started as an intern at a game studio and went on to build 10+ escape-room games for mobile and desktop — puzzle logic, gameplay systems and reusable modules."
      },
      {
        period: "2022 · VR learning",
        heading: "Turned hard topics into interactions",
        text: "Built VR simulations that teach manufacturing and healthcare topics step by step, designing interaction systems students could learn from by doing."
      },
      {
        period: "2023 → now · Products",
        heading: "Ship cross-platform apps",
        text: "Build production Flutter apps for mobile, web and desktop — performant, optimised, and designed with user-friendly UI/UX that people rely on every day."
      }
    ]
  },
  // Client work is described by domain only — no client or product names.
  caseStudies: [
    {
      domain: "Media · AI",
      title: "AI-powered video drafting for non-editors",
      problem: "CEOs and product managers record raw footage but don't edit. Explaining the cut they want to their video editor takes long back-and-forth.",
      product: "Uploads large video files, then transcodes and transcribes every clip. The transcripts become an editable timeline, so users add or remove clips across all their footage just by editing text. AI then picks the strongest takes and B-roll, and the cut exports as a video or as an editable project file to share with an editor.",
      role: "Owned it end to end — requirement gathering, PRD and specs through development — and managed the client with daily stand-ups through delivery.",
      outcome: "Non-editors can now draft a video cut themselves and hand their editor a clear starting point, so the team aligns on the goal before editing begins.",
      tech: ["Flutter", "Large-file upload", "Transcription", "Transcoding", "AI"]
    },
    {
      domain: "Productivity · Collaboration",
      title: "Shared collections instead of scattered group chats",
      problem: "Contacts, files and updates get lost in WhatsApp groups — for event organisers juggling staff and invitees, and for friends and family planning trips or groceries.",
      product: "Users create a collection, add people, and control who can see which data, with chat alongside it. Collections are easy to organise, follow and reuse across events.",
      role: "Requirement gathering, PRD and specs through development.",
      outcome: "People used it to organise shared data from start to finish — creating collections, adding to them, and sharing them.",
      tech: ["Flutter", "Access control", "Chat"]
    },
    {
      domain: "Marketplace · Workspace",
      title: "Coworking space and membership platform",
      problem: "Coworking spaces and their members juggle memberships, plans and resources across separate tools.",
      product: "Connects coworking spaces with their members in one place — memberships, plans and resources — so teams can manage their people and their access to resources.",
      role: "Requirement gathering, PRD and specs through development.",
      tech: ["Flutter", "Memberships", "Resource access"]
    }
  ],
  // Python and backend: evidence is the public Python repos plus the API work in the résumé.
  python: {
    title: "Python & backend",
    intro: "Outside the app work, I write Python: packaged command-line tools and media pipelines with real test suites, plain-file configs that are validated before anything runs, and checks that exit non-zero so a script or CI job can stop on them.",
    points: [
      { text: "Packaged CLI with a `vedit` entry point, pyproject.toml, Ruff and 81 pytest tests", repo: "video-edit-tool" },
      { text: "ffmpeg and ffprobe orchestration: freeze and scene detection, frame-exact renders, delivery checks", repo: "video-edit-tool" },
      { text: "Image work with NumPy, SciPy and Pillow, plus an OCR gate (tesseract) that fails if sensitive text is still readable", repo: "video-edit-tool" },
      { text: "JSON config validated up front, then a whole film project generated and its soundtrack synthesised with the standard library; 67 tests", repo: "launch-film-tool" },
      { text: "python-pptx copy check and NumPy/Pillow backgrounds inside a Node build", repo: "product-deck-tool" }
    ],
    apis: ["REST APIs", "HTTP & JSON", "Async workflows", "Large-file uploads", "Transcoding & transcription", "Firebase", "Postman", "CI/CD"],
    terminal: [
      "$ python3 -m vedit gate out/demo/patched.mp4 out/demo/patches.json",
      "PASS",
      "$ python3 -m vedit gate out/demo/demo.mp4 out/demo/patches.json",
      "FAIL: values account, email",
      "$ python3 film.py render",
      "renders/mosswick-16x9.mp4  renders/mosswick-9x16.mp4"
    ]
  },
  experience: [
    {
      role: "Flutter Developer",
      company: "Nativewit Technologies Pvt Ltd",
      duration: "June 2023 – Present",
      points: [
        "Built and delivered 3 production Flutter apps for Android, iOS, web and desktop from one Dart codebase, focused on performance",
        "Integrated REST APIs with async/await, Futures and Streams for large-file uploads, transcoding and transcription workflows and in-app chat",
        "Designed a modular, feature-first Clean Architecture with Riverpod and Provider, keeping UI, logic and data layers testable",
        "Stored data locally with Hive, Isar, SQLite and Drift, and tokens securely with Flutter Secure Storage",
        "Wrote unit, widget and integration tests; profiled performance and memory with Flutter DevTools",
        "Served as Scrum Master and owned requirements, PRDs, specs, client communication and stakeholder reports",
        "Ran delivery through Git branching, pull requests, code reviews and CI/CD releases, with AI-assisted development"
      ]
    },
    {
      role: "Unity Developer – VR Simulation",
      company: "Siminsights Inc",
      duration: "Jan 2022 – June 2023",
      points: [
        "Developed VR learning simulations for manufacturing and healthcare education",
        "Built interactive, step-based learning modules with Unity and the in-house HyperSkill platform",
        "Designed reusable interaction systems shared across simulations"
      ]
    },
    {
      role: "Unity Developer – Casual & Mini Games",
      company: "Foxzoid Game Studios",
      duration: "Jan 2021 – Dec 2021",
      points: [
        "Built 10+ escape-room games for mobile and desktop, starting as an intern",
        "Implemented puzzle and gameplay logic systems",
        "Structured reusable components across game projects"
      ]
    }
  ],
  // Pinned repo cards in the pro theme, in this order (Python first; GitHub's limit of 6).
  pinned: ["video-edit-tool", "launch-film-tool", "product-deck-tool", "system_thinking", "work_around", "remotion-intro-video"],
  // Open-source projects on GitHub (the pro theme shows entries with links.github).
  projects: [
    {
      name: "Launch Film Tool",
      description: "One JSON file in, a 30-second product launch film out, in 16:9 and 9:16. HyperFrames scenes, with the sound synthesised in Python.",
      tech: ["Python", "HyperFrames", "FFmpeg"],
      repo: "launch-film-tool",
      language: "Python",
      topics: ["python", "ffmpeg", "hyperframes", "motion-graphics", "video"],
      banner: "./assets/banners/launch-film-tool.webp",
      url: "https://github.com/PraveenRamesh04/launch-film-tool",
      links: { github: "https://github.com/PraveenRamesh04/launch-film-tool" }
    },
    {
      name: "Video Edit Tool",
      description: "Turns a raw screen recording into a clean demo: cuts dead time, covers sensitive text with demo values and OCR-checks every frame.",
      tech: ["Python", "FFmpeg", "OCR"],
      repo: "video-edit-tool",
      language: "Python",
      topics: ["python", "cli", "ffmpeg", "ocr", "video-editing"],
      banner: "./assets/banners/video-edit-tool.webp",
      url: "https://github.com/PraveenRamesh04/video-edit-tool",
      links: { github: "https://github.com/PraveenRamesh04/video-edit-tool" }
    },
    {
      name: "Remotion Intro Video",
      description: "A 78-second intro video written in React and rendered with Remotion, with a local voiceover and a generated music bed.",
      tech: ["TypeScript", "React", "Remotion"],
      repo: "remotion-intro-video",
      language: "TypeScript",
      topics: ["react", "remotion", "typescript", "text-to-speech"],
      banner: "./assets/banners/remotion-intro-video.webp",
      url: "https://github.com/PraveenRamesh04/remotion-intro-video",
      links: { github: "https://github.com/PraveenRamesh04/remotion-intro-video" }
    },
    {
      name: "System Thinking",
      description: "Flutter app to map a system, see it as a diagram and review it with Gemini.",
      tech: ["Flutter", "Dart", "Gemini"],
      repo: "system_thinking",
      language: "Dart",
      topics: ["flutter", "dart", "gemini-api", "mermaid"],
      banner: "./assets/banners/system_thinking.webp",
      url: "https://github.com/PraveenRamesh04/system_thinking",
      links: { github: "https://github.com/PraveenRamesh04/system_thinking" }
    },
    {
      name: "Product Deck Tool",
      description: "Builds an editable PowerPoint product deck from version-controlled text files, with asset slots and a copy check.",
      tech: ["Node.js", "PptxGenJS", "Python"],
      repo: "product-deck-tool",
      language: "JavaScript",
      topics: ["nodejs", "python", "pptxgenjs", "powerpoint"],
      banner: "./assets/banners/product-deck-tool.webp",
      url: "https://github.com/PraveenRamesh04/product-deck-tool",
      links: { github: "https://github.com/PraveenRamesh04/product-deck-tool" }
    },
    {
      name: "Work Around",
      description: "Flutter job finder that sorts openings by distance from you or any place you type, as a list or a map.",
      tech: ["Flutter", "Dart", "Maps"],
      repo: "work_around",
      language: "Dart",
      topics: ["flutter", "dart", "flutter-web", "maps"],
      banner: "./assets/banners/work_around.webp",
      url: "https://github.com/PraveenRamesh04/work_around",
      links: { github: "https://github.com/PraveenRamesh04/work_around" }
    },
    {
      name: "Portfolio site",
      description: "This site: a static, GitHub-styled single page with in-page arcade games and no build step.",
      tech: ["JavaScript", "Canvas", "GitHub Pages"],
      repo: "PraveenRamesh04.github.io",
      language: "JavaScript",
      topics: ["javascript", "canvas-game", "github-pages", "static-site"],
      banner: "./assets/banners/PraveenRamesh04.github.io.webp",
      url: "https://github.com/PraveenRamesh04/PraveenRamesh04.github.io",
      links: { github: "https://github.com/PraveenRamesh04/PraveenRamesh04.github.io" }
    },
    {
      name: "Auto Sprint",
      description: "A fast-paced auto-runner game — dodge, dash, and survive the sprint!",
      tech: ["Unity", "C#"],
      links: {
        demo: "https://praveenramesh.itch.io/auto-sprint"
      }
    },
    {
      name: "The Lone Ranger JD",
      description: "An action-adventure game — ride solo through danger as the lone ranger.",
      tech: ["Unity", "C#"],
      links: {
        demo: "https://praveenramesh.itch.io/the-lone-ranger-jd"
      }
    }
  ],
  skills: [
    "Flutter",
    "Dart",
    "Unity",
    "C#",
    "JavaScript",
    "HTML",
    "CSS",
    "Python"
  ],
  skillGroups: [
    { name: "Mobile, Web & Desktop", items: ["Flutter", "Dart", "Riverpod", "Provider", "Hive", "Drift", "SQLite", "JavaScript"] },
    { name: "Python", items: ["CLI tools", "pytest", "unittest", "NumPy", "SciPy", "Pillow", "ffmpeg", "tesseract OCR"] },
    { name: "APIs & Architecture", items: ["REST APIs", "Async workflows", "Firebase", "Clean Architecture", "Modular design"] },
    { name: "Delivery", items: ["Requirement gathering", "PRDs & specs", "Scrum", "Stakeholder reporting"] },
    { name: "Game & 3D", items: ["Unity", "C#", "VR", "HTML5 Canvas"] },
    { name: "Practice", items: ["Performance tuning", "Security", "AI-assisted development", "Git & CI/CD"] }
  ],
  playground: [
    { name: "Tactiko", note: "itch.io", url: "https://praveenramesh.itch.io/tactiko" },
    { name: "Auto Sprint", note: "Unity · itch.io", url: "https://praveenramesh.itch.io/auto-sprint" },
    { name: "The Lone Ranger JD", note: "Unity · itch.io", url: "https://praveenramesh.itch.io/the-lone-ranger-jd" },
    { name: "Maze Chase", note: "Play in browser", game: "./games/retroMaze.js" },
    { name: "Snake", note: "Play in browser", game: "./games/retroSnake.js" },
    { name: "Space Shooter", note: "Play in browser", game: "./games/retroSpaceShooter.js" }
  ],
  links: {
    resume: "./assets/Praveen-Ramesh-Resume.pdf",
    linkedin: "https://www.linkedin.com/in/praveen-ramesh-0066a21b1/",
    github: "https://github.com/PraveenRamesh04",
    itch: "https://praveenramesh.itch.io"
  },
  contact: {
    email: "praveen0402199@gmail.com",
    location: "Chennai, India"
  }
};
