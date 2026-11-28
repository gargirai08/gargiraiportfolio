export interface HobbyItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  accentColor: string;
  bgColor: string;
  badge: string;
  iconName: string;
  details?: string[];
  quote?: string;
  image?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  date?: string;
  role: string;
  description: string;
  linkLabel?: string;
  linkUrl?: string;
  badge: string;
  tapeColor: 'pink' | 'sage' | 'lavender' | 'kraft';
}

export interface OpenSourcePR {
  id: string;
  taskId: string;
  exerciseName: string;
  prNumber: string;
  prTitle: string;
  prUrl: string;
  issueNumber: string;
  issueUrl: string;
  codeModifications: string[];
  technicalRationale: string;
  tapeColor: 'pink' | 'sage' | 'lavender' | 'kraft';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  projectType: string;
  liveDemoUrl: string;
  githubUrl: string;
  tapeColor: 'pink' | 'sage' | 'lavender' | 'kraft';
  problemStatement: string;
  solutionOverview: string;
  architectureModules: { name: string; description: string }[];
  architectureNote?: string;
  techStack: { name: string; description: string }[];
  individualContribution: string;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  category: string;
  tags?: string[];
}

export interface TechnicalSkillEvidence {
  label: string;
  url: string;
}

export interface TechnicalSkillEntry {
  name: string;
  description: string;
  evidence: TechnicalSkillEvidence[];
}

export interface TechnicalSkillCategory {
  id: string;
  number: string;
  title: string;
  tapeColor: 'pink' | 'sage' | 'lavender' | 'kraft';
  items: TechnicalSkillEntry[];
}

export interface SkillItem {
  name: string;
  category: 'familiar' | 'exploring-next';
  description: string;
  icon: string;
  tags: string[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'books' | 'travel' | 'dance' | 'creative' | 'everyday';
  aspect: 'tall' | 'wide' | 'square';
  rotation: string;
  tapeColor: 'pink' | 'sage' | 'lavender' | 'kraft';
  tapePosition: 'center' | 'left' | 'right';
  date: string;
  image: string;
}

export const portfolioData = {
  personal: {
    name: "Gargi Rai",
    headline: "Hi, I'm Gargi Rai.",
    subheading: "A curious mind, a creative soul, and a little bit of everything.",
    tagline: "FIRST YEAR CS STUDENT · AI + ML ENTHUSIAST · CREATIVE SOUL",
    bioSnippet: "I'm a first-year Computer Science student specialising in AI & ML at Newton School of Technology, exploring the intersection of technology, creativity, and everything that makes life interesting.",
    centralTheme: "Still becoming. Always creating.",
    annotation: "a little introduction to me ♡",
    email: "iamgargi08@gmail.com",
    location: "Newton School of Technology, Pune",
  },

  about: {
    heading: "More than just a student.",
    journalEntry: [
      "I'm a first-year B.Tech student in Computer Science and Engineering with a specialization in AI & Machine Learning at Newton School of Technology, Pune.",
      "I enjoy working with code, exploring design, and understanding how technology can be used to solve practical problems. My interests currently span software development, artificial intelligence, and the intersection of technology and human behaviour.",
      "Rather than limiting myself to one specialisation early on, I'm actively exploring different areas of computer science through projects, coding assignments, and collaborative work.",
      "My goal is to build strong technical foundations, discover an area I can specialise in, and pursue opportunities where I can apply my skills to real-world challenges."
    ],
    personalityTraits: [
      { word: "CREATIVE", color: "bg-blush-light text-blush-deep border-blush/40" },
      { word: "AMBITIOUS", color: "bg-champagne-light text-espresso border-champagne-dark" },
      { word: "CURIOUS", color: "bg-sage-light text-sage-dark border-sage/40" },
      { word: "AUTHENTIC", color: "bg-lavender-light text-lavender-dark border-lavender/40" },
      { word: "EMPATHETIC", color: "bg-paper-sticky text-espresso-light border-amber-200" },
    ],
    currentlyExploringCard: {
      title: "Currently Exploring",
      items: [
        "Python data structures & algorithms",
        "Command line mastery & Git workflows",
        "Foundational concepts of AI & Neural Networks",
        "Aesthetic web design & digital scrapbooking",
      ]
    }
  },

  hobbies: [
    {
      id: "dance",
      number: "01",
      title: "Dance",
      tagline: "Some feelings are better expressed through movement.",
      description: "Dance is my purest form of creative expression. When words fail or logic feels heavy, moving to the beat brings clarity, release, and pure joy.",
      accentColor: "border-blush-dark/40",
      bgColor: "bg-[#FFF9F8]",
      badge: "Creative Movement",
      iconName: "Sparkles",
      quote: "Rhythm is where emotion meets freedom.",
      image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=700&q=80",
      details: ["Freestyle expression", "Choreography exploration", "Mind-body rhythm"]
    },
    {
      id: "reading",
      number: "02",
      title: "Reading",
      tagline: "Forever falling into fictional worlds.",
      description: "Books are my sanctuary. There is nothing quite like diving into a gripping storyline with a warm cup of coffee and forgetting about time.",
      accentColor: "border-champagne-dark",
      bgColor: "bg-[#FDFBF7]",
      badge: "Bookworm Haven",
      iconName: "BookOpen",
      quote: "Between the pages of a book is a lovely place to be.",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
      details: ["Romance", "Fantasy", "Thriller", "Horror", "Fiction"]
    },
    {
      id: "music",
      number: "03",
      title: "Music",
      tagline: "My everyday soundtrack.",
      description: "From late-night study sessions to quiet morning walks, music shapes every mood and memory. Melodies, soft acoustic acoustics, and heartfelt lyricism.",
      accentColor: "border-lavender-dark/40",
      bgColor: "bg-[#FAF7FC]",
      badge: "Audio Diary",
      iconName: "Headphones",
      quote: "Life is better with a soundtrack playing in the background.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=700&q=80",
      details: ["Acoustic & Indie Pop", "Lo-Fi Beats for Coding", "Lyrical Storytellers", "Late Night Ambient"]
    },
    {
      id: "travelling",
      number: "04",
      title: "Travelling",
      tagline: "Collecting places, moments, and memories.",
      description: "Stepping into unfamiliar streets, capturing golden sunsets, tasting new flavors, and keeping tickets and postcards tucked into journal pages.",
      accentColor: "border-sage-dark/40",
      bgColor: "bg-[#F8FAF6]",
      badge: "Wanderlust Notes",
      iconName: "Compass",
      quote: "To travel is to discover that everyone is wrong about other countries.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=700&q=80",
      details: ["Scenic vistas", "Hidden cafés", "Journaling on the road", "Capturing candid polaroids"]
    },
    {
      id: "writing",
      number: "05",
      title: "Writing",
      tagline: "Sometimes, thoughts just need somewhere to go.",
      description: "Translating messy thoughts into quiet sentences. Whether it is journaling reflections, poetry drafts, or late-night introspections in lined notebooks.",
      accentColor: "border-blush-dark/30",
      bgColor: "bg-[#FFFDFC]",
      badge: "Ink & Musings",
      iconName: "PenTool",
      quote: "Fill your paper with the breathings of your heart.",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80",
      details: ["Reflective journal entries", "Stream-of-consciousness", "Poetic snippets", "Letter drafts"]
    },
    {
      id: "design",
      number: "06",
      title: "Design",
      tagline: "Finding beauty in the details.",
      description: "Appreciating aesthetics, whitespace, thoughtful typography, and harmonious palettes. Designing interfaces that feel warm and human rather than robotic.",
      accentColor: "border-champagne-dark",
      bgColor: "bg-[#FDFBF7]",
      badge: "Visual Aesthetics",
      iconName: "Palette",
      quote: "Design is intelligence made visible and felt.",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=700&q=80",
      details: ["Editorial typography", "Scrapbook layouts", "Pinterest moodboarding", "Color psychology"]
    },
    {
      id: "coding",
      number: "07",
      title: "Coding",
      tagline: "Turning curiosity into something tangible.",
      description: "Code is where logic meets boundless imagination. Writing clean Python scripts, building little tools, and demystifying machine intelligence step-by-step.",
      accentColor: "border-sage-dark/40",
      bgColor: "bg-[#F7FAF7]",
      badge: "Logic & Creation",
      iconName: "Code2",
      quote: "Programming is the art of telling a computer what to do from nothing.",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=700&q=80",
      details: ["Python fundamentals", "Command line workflows", "Algorithmic thinking", "AI & ML exploration"]
    }
  ] as HobbyItem[],

  academic: {
    heading: "Currently learning, constantly growing.",
    introduction: "I'm currently a first-year B.Tech student at Newton School of Technology, Pune, pursuing Computer Science and Engineering with a specialisation in AI & Machine Learning.",
    profile: {
      institution: "Newton School of Technology",
      location: "Pune, Maharashtra, India",
      degree: "Bachelor of Technology (B.Tech)",
      course: "Computer Science and Engineering",
      specialisation: "AI & Machine Learning",
      stage: "First Year (2026–2027)",
      expectedGraduation: "2030",
      year: "2026–2027",
      status: "Active & Inquisitive",
    },
    achievements: [
      {
        id: "sih-2026",
        title: "Smart India Hackathon (SIH) 2026 — Internal Round",
        date: "2026",
        role: "Team Participant",
        description: "Participated in the internal round of Smart India Hackathon 2026 as part of a student team. Worked on exploring a real-world problem statement, contributing to initial ideation and developing the team's proposed solution.",
        linkLabel: "View SIH Team Presentation",
        linkUrl: "https://drive.google.com/file/d/1LwBnrTZNBZrb2dNdLqoTNoWm2LMoLFMT/view?usp=sharing",
        badge: "Hackathon",
        tapeColor: "pink",
      },
      {
        id: "hacktoberfest-mlh-2026",
        title: "Hacktoberfest — MLH Overnight Hackathon",
        date: "26 October 2026",
        role: "Student Volunteer, Organising Team",
        description: "Contributed to organising an overnight college hackathon conducted in association with Major League Hacking (MLH), supporting event coordination and on-ground organisation.",
        badge: "Organising Team",
        tapeColor: "sage",
      }
    ] as AchievementItem[],
    timeline: [
      {
        id: "step-1",
        period: "Milestone 01",
        title: "Started my journey in Computer Science",
        description: "Stepped onto the Newton School of Technology campus with boundless curiosity, eager to understand the building blocks of computing and how software transforms our world.",
        status: "completed",
        category: "Foundations",
        tags: ["NST Campus", "CS Fundamentals", "First Steps"]
      },
      {
        id: "step-2",
        period: "Milestone 02",
        title: "Began exploring Python programming",
        description: "Dived into syntax, control flows, data structures, and algorithmic logic. Discovered how empowering it feels when a script you wrote runs without errors for the first time.",
        status: "completed",
        category: "Programming",
        tags: ["Python 3", "Functions", "Data Structures", "Problem Solving"]
      },
      {
        id: "step-3",
        period: "Milestone 03",
        title: "Got familiar with using the command-line interface and terminal",
        description: "Embraced the terminal shell, mastering directory navigation, environment commands, shell scripting basics, and the developer workflow without relying on graphical buttons.",
        status: "completed",
        category: "Developer Tools",
        tags: ["Terminal", "CLI", "Shell Navigation", "Workflow"]
      },
      {
        id: "step-4",
        period: "Milestone 04",
        title: "Currently exploring the fundamentals of technology and looking forward to learning more",
        description: "Immersed in mathematical underpinnings, data foundations, and early machine learning concepts. Always excited for each new lecture, lab session, and creative challenge.",
        status: "in-progress",
        category: "Growth & Horizon",
        tags: ["AI & ML Concepts", "Continuous Learning", "Next Horizons"]
      }
    ] as TimelineMilestone[]
  },

  skills: {
    heading: "Curiosity, meet code.",
    subheading: "I'm just getting started, and there's so much more to explore.",
    familiar: [
      {
        name: "Python",
        category: "familiar",
        description: "Writing scripts, understanding object basics, data structures, and solving algorithmic challenges.",
        icon: "Terminal",
        tags: ["Core Syntax", "Data Structures", "Logic Building", "Problem Solving"]
      },
      {
        name: "Command Line Interface (CLI)",
        category: "familiar",
        description: "Fluent terminal file system navigation, file manipulations, environment configurations, and command execution.",
        icon: "Cpu",
        tags: ["Navigation", "File Operations", "Pipes & Scripts", "System Utilities"]
      },
      {
        name: "Terminal",
        category: "familiar",
        description: "Hands-on workflow with macOS zsh terminal, developer environments, and package managers.",
        icon: "Laptop",
        tags: ["Zsh", "Environment Setup", "Dev Tooling", "Workflow Optimization"]
      }
    ] as SkillItem[],

    exploringNext: [
      {
        name: "Artificial Intelligence",
        category: "exploring-next",
        description: "Deepening understanding of intelligent agents, heuristic search, problem formulation, and cognitive computing.",
        icon: "Brain",
        tags: ["Heuristics", "Search Algorithms", "Cognitive Systems"]
      },
      {
        name: "Machine Learning",
        category: "exploring-next",
        description: "Exploring mathematical modeling, supervised & unsupervised learning, classification, and predictive models.",
        icon: "TrendingUp",
        tags: ["Supervised Learning", "Linear Regression", "Model Training"]
      },
      {
        name: "Web Development",
        category: "exploring-next",
        description: "Learning how modern web interfaces come alive with semantic markup, dynamic state, and intuitive UI/UX design.",
        icon: "Layout",
        tags: ["Frontend Architecture", "UI / UX", "Responsive Design"]
      },
      {
        name: "Creative Coding",
        category: "exploring-next",
        description: "Blending art with computation: generative visuals, interactive canvas sketches, and algorithmic poetry.",
        icon: "Sparkles",
        tags: ["Generative Art", "Interactive Audio/Visual", "Canvas"]
      },
      {
        name: "New Programming Languages",
        category: "exploring-next",
        description: "Expanding linguistic flexibility across systems programming, functional paradigms, and modern tech stacks.",
        icon: "Layers",
        tags: ["Paradigms", "Systems Thinking", "Polyglot Curiosity"]
      }
    ] as SkillItem[]
  },

  openSource: {
    heading: "S&AI Open-Source Contributions",
    subheading: "Ten pull requests on the SQLite Exercism track — documentation, testing, and reference SQL.",
    repository: {
      name: "S-AI-Projects/sqlite",
      url: "https://github.com/S-AI-Projects/sqlite",
      forkName: "gargirai08/sqlite",
      forkUrl: "https://github.com/gargirai08/sqlite",
      organisation: "S-AI-Projects",
      track: "SQLite — Exercism",
      totalTasksCompleted: 10,
      pullRequestsSubmitted: 10,
      summary:
        "I contributed to the S&AI Open-Source Project through the SQLite Exercism track, working on ten assigned tasks (R08-T031 to R08-T040). My contributions focused on improving exercise documentation, analysing test coverage, clarifying SQL reference implementations, exploring alternative approaches, and developing tools to improve testing reliability and maintainability."
    },
    contributions: [
      {
        id: "r08-t031",
        taskId: "R08-T031",
        exerciseName: "Diamond Exercise",
        prNumber: "#121",
        prTitle: "#121 — Diamond",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/121",
        issueNumber: "#4",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/4",
        codeModifications: [
          "Inspected the five canonical test cases defined in the exercise's tests.toml file.",
          "Analysed the existing SQL test implementation and exercise specifications.",
          "Created maintenance documentation explaining the rationale behind each included and excluded test case.",
          "Documented three specific test UUIDs and their expected behaviour."
        ],
        technicalRationale:
          "The exercise lacked documentation explaining the reasoning behind its canonical test cases. Documenting these decisions helps maintainers distinguish intentional exclusions from missing test coverage and provides a clear reference for future maintenance.",
        tapeColor: "pink"
      },
      {
        id: "r08-t032",
        taskId: "R08-T032",
        exerciseName: "Grains Exercise",
        prNumber: "#122",
        prTitle: "#122 — Grains",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/122",
        issueNumber: "#34",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/34",
        codeModifications: [
          "Traced the test-generation pipeline from tests.toml to the generated grains_test.sql file.",
          "Identified and documented the shared test generator used by the SQLite track.",
          "Verified that description key-value pairs in the generated SQL file matched their corresponding specifications.",
          "Created a decision table documenting individual test cases and their rationale."
        ],
        technicalRationale:
          "Documenting the test-generation pipeline establishes a reproducible baseline for future maintainers. It makes discrepancies between the specification and generated SQL easier to identify and prevents undocumented changes from introducing inconsistencies.",
        tapeColor: "sage"
      },
      {
        id: "r08-t033",
        taskId: "R08-T033",
        exerciseName: "Flatten-Array Exercise",
        prNumber: "#123",
        prTitle: "#123 — Flatten-Array",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/123",
        issueNumber: "#35",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/35",
        codeModifications: [
          "Performed mutation-testing-style analysis on the reference implementation.",
          "Created deliberately modified implementations (mutants) in an isolated scratch environment.",
          "Tested potential implementation errors, including incorrect NULL handling and insufficient recursive flattening.",
          "Identified existing test cases capable of detecting these mutations.",
          "Documented the mutations and corresponding tests in a maintenance page."
        ],
        technicalRationale:
          "A test suite passing against a correct implementation does not necessarily establish that it detects incorrect behaviour. Mutation testing helps evaluate the effectiveness of existing tests by checking whether they catch plausible implementation mistakes.",
        tapeColor: "lavender"
      },
      {
        id: "r08-t034",
        taskId: "R08-T034",
        exerciseName: "Pig-Latin Exercise",
        prNumber: "#124",
        prTitle: "#124 — Pig-Latin",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/124",
        issueNumber: "#36",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/36",
        codeModifications: [
          "Renamed the confusing SQL column no_vowel to vowel_mask in the reference implementation.",
          "Added an inline comment explaining the newline-based character mask and its interaction with SQLite's INSTR function.",
          "Executed all 23 test cases against both the original and refactored implementations.",
          "Generated before-and-after output files to demonstrate identical results."
        ],
        technicalRationale:
          "The original column name did not accurately represent its purpose, making the reference SQL difficult to understand. Improving naming conventions and documenting the underlying logic makes the implementation easier to maintain without changing its behaviour.",
        tapeColor: "kraft"
      },
      {
        id: "r08-t035",
        taskId: "R08-T035",
        exerciseName: "ISBN-Verifier Exercise",
        prNumber: "#125",
        prTitle: "#125 — ISBN-Verifier",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/125",
        issueNumber: "#37",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/37",
        codeModifications: [
          "Analysed the computational cost of the ISBN-verifier SQL reference implementation.",
          "Counted operations including substring extraction, integer casting, and multiplication.",
          "Examined three input scenarios: a standard 10-digit ISBN, a hyphenated 10-character ISBN, and an invalid input.",
          "Documented the operation counts and their implications in maintenance documentation."
        ],
        technicalRationale:
          "ISBN inputs have a fixed length, making conventional asymptotic complexity analysis less informative for this implementation. Documenting exact operation counts provides a more meaningful performance baseline for future reference implementation changes.",
        tapeColor: "pink"
      },
      {
        id: "r08-t036",
        taskId: "R08-T036",
        exerciseName: "Square-Root Exercise",
        prNumber: "#126",
        prTitle: "#126 — Square-Root",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/126",
        issueNumber: "#38",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/38",
        codeModifications: [
          "Analysed the existing SQLite reference implementation using the built-in SQRT function.",
          "Developed an alternative implementation using a recursive CTE and integer binary search.",
          "Verified the alternative implementation against the full test suite.",
          "Created maintenance documentation comparing both approaches, their underlying SQL features, and their trade-offs."
        ],
        technicalRationale:
          "Providing multiple valid implementations demonstrates different ways of solving the same problem using SQLite. Comparing a built-in mathematical function with a recursive CTE-based approach helps learners and maintainers understand implementation choices and their trade-offs.",
        tapeColor: "sage"
      },
      {
        id: "r08-t037",
        taskId: "R08-T037",
        exerciseName: "House Exercise",
        prNumber: "#127",
        prTitle: "#127 — House",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/127",
        issueNumber: "#39",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/39",
        codeModifications: [
          "Created a new SQLite-specific hints.md file for the exercise.",
          "Documented the role of recursive CTEs in generating cumulative, ordered results.",
          "Explained NULL semantics and their relevance to the exercise.",
          "Added guidance on row ordering and the importance of ORDER BY.",
          "Explained the differences between UNION and UNION ALL, including duplicate handling.",
          "Included standalone SQL examples to demonstrate the concepts."
        ],
        technicalRationale:
          "The exercise previously lacked learner-facing hints. The documentation introduces important SQLite concepts and helps learners understand recursive queries, ordering, and duplicate handling rather than having to discover these behaviours independently.",
        tapeColor: "lavender"
      },
      {
        id: "r08-t038",
        taskId: "R08-T038",
        exerciseName: "Scrabble-Score Exercise",
        prNumber: "#118",
        prTitle: "#118 — Scrabble-Score",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/118",
        issueNumber: "#40",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/40",
        codeModifications: [
          "Inspected the exercise's config.json and its referenced files.",
          "Verified the solution, test, example, and editor file paths.",
          "Identified the roles of the referenced files within the exercise structure.",
          "Created maintenance documentation mapping each configuration key to its corresponding file, purpose, and potential consequences of missing or incorrectly named files."
        ],
        technicalRationale:
          "The configuration file contained file-path references without explaining how they were interpreted by the exercise runner. Documenting these relationships makes the exercise structure easier to understand and maintain, particularly when files are reorganised or new exercises are added.",
        tapeColor: "kraft"
      },
      {
        id: "r08-t039",
        taskId: "R08-T039",
        exerciseName: "Collatz-Conjecture Exercise",
        prNumber: "#119",
        prTitle: "#119 — Collatz-Conjecture",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/119",
        issueNumber: "#41",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/41",
        codeModifications: [
          "Developed a Python-based test runner to verify the exercise's reference implementation.",
          "Used config.json to identify the relevant exercise file paths.",
          "Implemented temporary directory creation and copied the exercise files into an isolated environment.",
          "Substituted the reference SQL implementation for the learner stub within the temporary copy.",
          "Executed all four enabled test cases.",
          "Added SHA-256 hash checks to verify that the original learner files remained unchanged.",
          "Implemented temporary directory cleanup after execution."
        ],
        technicalRationale:
          "Testing reference implementations directly within the exercise directory risks overwriting learner starter files. The isolated runner provides a safer and repeatable testing process while hash verification confirms that the original files remain untouched.",
        tapeColor: "pink"
      },
      {
        id: "r08-t040",
        taskId: "R08-T040",
        exerciseName: "Largest-Series-Product Exercise",
        prNumber: "#120",
        prTitle: "#120 — Largest-Series-Product",
        prUrl: "https://github.com/S-AI-Projects/sqlite/pull/120",
        issueNumber: "#42",
        issueUrl: "https://github.com/S-AI-Projects/sqlite/issues/42",
        codeModifications: [
          "Developed an isolated test runner based on the approach used in the Collatz-Conjecture task.",
          "Executed all 15 enabled test cases against the reference implementation.",
          "Created a hints file explaining the exercise's specification and its 18 documented test cases.",
          "Identified the three test cases disabled through the include = false configuration.",
          "Created maintenance documentation covering the checker command, prerequisites, and exercise file structure."
        ],
        technicalRationale:
          "The exercise contains several important edge cases, including empty products, invalid input, and series lengths exceeding the available input string. Documenting the relationship between the specification, test cases, and reference implementation helps learners understand expected behaviour and gives maintainers a clearer testing reference.",
        tapeColor: "sage"
      }
    ] as OpenSourcePR[],
    technologiesApplied: [
      {
        category: "SQL / SQLite",
        details: "Reference implementations, recursive CTEs, SQL functions, test queries, and database behaviour."
      },
      {
        category: "Python",
        details: "Automated test runners, temporary directory management, file operations, and hash verification."
      },
      {
        category: "Git & GitHub",
        details: "Fork-based contribution workflow, branch management, issue tracking, and pull requests."
      },
      {
        category: "Testing & Quality Assurance",
        details: "Test-suite validation, mutation testing, isolated execution, and regression verification."
      },
      {
        category: "Technical Documentation",
        details: "Maintenance guides, learner hints, test rationale, and implementation comparisons."
      }
    ]
  },

  projects: {
    heading: "Little things I've built (and many more to come).",
    quote: "Every expert was once a beginner.",
    supportingText: "This space is waiting for the ideas, experiments, and little projects I'll create along the way. Stay tuned!",
    upcomingIdeas: [
      {
        id: "idea-1",
        title: "AI Mood & Book Recommender",
        category: "AI & ML",
        status: "In Ideation",
        note: "A thoughtful tool connecting literary preferences with reader emotion."
      },
      {
        id: "idea-2",
        title: "Personal Habit & Journal CLI",
        category: "Python CLI",
        status: "Drafting Architecture",
        note: "A minimalist terminal app for mindful daily tracking and thoughts."
      },
      {
        id: "idea-3",
        title: "Generative Dance Rhythm Visualizer",
        category: "Creative Coding",
        status: "Research Phase",
        note: "Transforming audio tempos and movement patterns into visual generative art."
      }
    ]
  },

  inspiration: {
    heading: "A few things that make me, me.",
    subheading: "A real-time snapshot of what is capturing my attention right now.",
    items: [
      {
        label: "Currently reading",
        value: "The Midnight Library",
        subtext: "by Matt Haig (and endless fantasy fiction)",
        icon: "BookOpen",
        tapeColor: "pink",
        badge: "On the nightstand"
      },
      {
        label: "Currently listening to",
        value: "Taylor Swift · Gracie Abrams · Lo-Fi Beats",
        subtext: "Soft melodies on repeat during late study hours",
        icon: "Music",
        tapeColor: "lavender",
        badge: "Earphones in"
      },
      {
        label: "Currently exploring",
        value: "AI, ML, coding and design",
        subtext: "Finding the sweet spot between mathematical precision and aesthetic beauty",
        icon: "Compass",
        tapeColor: "sage",
        badge: "Active curiosity"
      },
      {
        label: "Currently dreaming about",
        value: "All the places to visit and things to create",
        subtext: "European streets, quiet mountain cabins, and meaningful technology",
        icon: "Sparkles",
        tapeColor: "kraft",
        badge: "Wanderlust & Vision"
      },
      {
        label: "Currently learning",
        value: "Python and computer science fundamentals",
        subtext: "Mastering the command line and writing cleaner code every single day",
        icon: "Code",
        tapeColor: "pink",
        badge: "In the NST labs"
      }
    ]
  },

  gallery: [
    {
      id: "photo-1",
      title: "Golden Hour Glow",
      caption: "warm light & endless daydreams ♡",
      category: "everyday",
      aspect: "tall",
      rotation: "-rotate-2",
      tapeColor: "pink",
      tapePosition: "left",
      date: "Autumn Notes",
      image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "photo-2",
      title: "Cozy Reading Corner",
      caption: "coffee, fiction & rainy morning quiet",
      category: "books",
      aspect: "wide",
      rotation: "rotate-3",
      tapeColor: "sage",
      tapePosition: "right",
      date: "Sanctuary",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "photo-3",
      title: "Midnight Lines of Code",
      caption: "terminal screens & hot matcha",
      category: "creative",
      aspect: "square",
      rotation: "-rotate-1",
      tapeColor: "lavender",
      tapePosition: "center",
      date: "Lab Nights",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "photo-4",
      title: "Dance & Fluid Movement",
      caption: "finding quiet freedom in motion",
      category: "dance",
      aspect: "tall",
      rotation: "rotate-2",
      tapeColor: "pink",
      tapePosition: "center",
      date: "Studio Hours",
      image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "photo-5",
      title: "Wanderlust Postcards",
      caption: "collecting memories one street at a time",
      category: "travel",
      aspect: "wide",
      rotation: "-rotate-3",
      tapeColor: "kraft",
      tapePosition: "left",
      date: "On the Road",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "photo-6",
      title: "Journal & Dried Florals",
      caption: "thoughts that needed a quiet home",
      category: "creative",
      aspect: "square",
      rotation: "rotate-1",
      tapeColor: "sage",
      tapePosition: "right",
      date: "Notebook Page",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80"
    }
  ] as GalleryPhoto[],

  connect: {
    heading: "Let's connect!",
    supportingText: "I'm always open to connecting, collaborating on projects, and exploring new opportunities.",
    socials: [
      {
        name: "GitHub",
        username: "gargirai08",
        url: "https://github.com/gargirai08",
        isPlaceholder: false,
        note: "",
        color: "hover:bg-[#F6F8FA] hover:border-espresso/40 text-espresso"
      },
      {
        name: "Email",
        username: "iamgargi08@gmail.com",
        url: "mailto:iamgargi08@gmail.com",
        isPlaceholder: false,
        note: "",
        color: "hover:bg-sage-light hover:border-sage-dark/40 text-sage-dark"
      }
    ]
  },

  featuredProjects: [
    {
      id: "minigoogle",
      number: "01",
      title: "MiniGoogle — A Personal Search & Discovery Engine",
      subtitle: "A lightweight, visually engaging search and image discovery application",
      projectType: "Individual Web Development Project",
      liveDemoUrl: "https://minigoogle-one-eosin.vercel.app",
      githubUrl: "https://github.com/gargirai08/minigoogle",
      tapeColor: "pink" as const,
      problemStatement:
        "Traditional search interfaces can feel overwhelming when users simply want to explore a topic, discover interesting information, or find relevant images. MiniGoogle was developed as a lightweight, visually engaging search application that brings together information discovery, image exploration, and interactive browser features in one place.",
      solutionOverview:
        "MiniGoogle is a client-side web application built using a modular JavaScript architecture. It uses external knowledge APIs to retrieve search results, summaries, autocomplete suggestions, and images. The application is organised into several functional modules:",
      architectureModules: [
        {
          name: "Search Engine",
          description: "Integrates the Wikipedia Search API and DuckDuckGo Instant Answer API to retrieve information and summaries."
        },
        {
          name: "Image Discovery",
          description: "Uses Wikipedia and Wikimedia Commons APIs to retrieve images and display them in a responsive masonry-style gallery with a lightbox viewer."
        },
        {
          name: "Search History",
          description: "Uses browser LocalStorage to save, retrieve, and clear previous searches."
        },
        {
          name: "Voice Search",
          description: "Implements the Web Speech API to allow users to enter search queries using speech recognition."
        },
        {
          name: "Theme & Audio Controls",
          description: "Provides light and dark themes, persistent user preferences, and procedural sound effects through the Web Audio API."
        },
        {
          name: "Daily Discoveries",
          description: "Displays interesting facts and allows users to explore randomly selected topics."
        }
      ],
      architectureNote:
        "The application follows a modular structure, separating the main interface, styling, search functionality, image retrieval, audio controls, and history management into different files.",
      techStack: [
        { name: "HTML5", description: "Application structure and interface components." },
        { name: "CSS3", description: "Responsive layouts, styling, themes, animations, and visual design." },
        { name: "JavaScript (ES6+)", description: "Application logic, event handling, API integration, and dynamic content rendering." },
        { name: "Wikipedia API", description: "Live search results, article summaries, and autocomplete." },
        { name: "DuckDuckGo Instant Answer API", description: "Quick topic summaries and information." },
        { name: "Wikimedia Commons API", description: "Image discovery and retrieval." },
        { name: "Web Speech API", description: "Browser-based voice recognition." },
        { name: "Web Audio API", description: "Procedurally generated sound effects." },
        { name: "LocalStorage", description: "Persistent search history and user preferences." },
        { name: "Vercel", description: "Application deployment and hosting." }
      ],
      individualContribution:
        "Developed the application as an individual project, using AI-assisted development to support implementation and refinement. Worked on structuring the interface, integrating external APIs, implementing search and image discovery features, adding browser-based functionality, and refining the user experience through testing and iteration."
    },
    {
      id: "perplexity-explorer",
      number: "02",
      title: "Perplexity Explorer — An Interactive Language Model Visualisation Tool",
      subtitle: "In-browser token probability, next-token prediction, and perplexity explorer",
      projectType: "Individual AI / Machine Learning Project",
      liveDemoUrl: "https://preplexityexplorer.vercel.app",
      githubUrl: "https://github.com/gargirai08/preplexity-explorer",
      tapeColor: "lavender" as const,
      problemStatement:
        "Language models predict text by assigning probabilities to possible tokens. However, concepts such as token probability, next-token prediction, and perplexity can be difficult to understand when presented only through mathematical formulas. Perplexity Explorer was developed to make these concepts more accessible through an interactive application that allows users to experiment with sentences and observe how a language model evaluates and predicts text.",
      solutionOverview:
        "Perplexity Explorer is a browser-based application that loads and runs a pretrained language model directly in the user's browser using Hugging Face Transformers.js. The application is divided into four interactive sections:",
      architectureModules: [
        {
          name: "Sentence Input & Model Controls",
          description: "Allows users to enter sentences or select predefined examples. The language model and tokenizer are loaded when the user first requests a calculation."
        },
        {
          name: "Token Probability & Perplexity",
          description: "Tokenizes the input, obtains model logits, converts them into probabilities using the softmax function, and calculates sentence perplexity."
        },
        {
          name: "Next-Token Prediction",
          description: "Displays the eight most probable next-token predictions, along with their probability percentages and visual comparison bars."
        },
        {
          name: "Manual Perplexity Calculator",
          description: "Allows users to enter tokens and assign probabilities manually to understand how probability values influence the resulting perplexity."
        }
      ],
      architectureNote:
        "The application uses a client-side architecture, meaning model loading, inference, probability calculations, and visualisation happen within the browser without requiring a separate application backend.",
      techStack: [
        { name: "HTML5", description: "Structure and organisation of the application." },
        { name: "CSS3", description: "Interface styling, responsive layouts, tables, visual probability bars, and interactive components." },
        { name: "JavaScript (ES Modules)", description: "Application logic, model integration, event handling, and calculations." },
        { name: "Hugging Face Transformers.js v3", description: "Loads and executes the pretrained language model directly in the browser." },
        { name: "DistilGPT-2 (Xenova/distilgpt2)", description: "Pretrained causal language model used for token probability estimation and next-token prediction." },
        { name: "Tensor", description: "Used to construct the input tensors required for model inference." },
        { name: "Softmax Function", description: "Converts model logits into a probability distribution." },
        { name: "Vercel", description: "Application deployment and hosting." }
      ],
      individualContribution:
        "Developed the application as an individual project with AI-assisted development. Worked on the interactive interface, integration of the pretrained language model, tokenisation and inference workflow, probability calculations, perplexity visualisation, next-token prediction display, and manual probability simulation."
    }
  ] as ProjectItem[],

  technicalSkills: [
    {
      id: "programming-languages",
      number: "01",
      title: "Programming Languages",
      tapeColor: "pink" as const,
      items: [
        {
          name: "Python",
          description: "Writing automation and verification scripts, using subprocesses, handling test outputs, and implementing validation checks.",
          evidence: [
            { label: "Diamond test verification – PR #121", url: "https://github.com/S-AI-Projects/sqlite/pull/121" },
            { label: "Flatten Array regression testing – PR #123", url: "https://github.com/S-AI-Projects/sqlite/pull/123" },
            { label: "Largest Series Product runner – PR #120", url: "https://github.com/S-AI-Projects/sqlite/pull/120" }
          ]
        },
        {
          name: "SQL (SQLite)",
          description: "Working with SQL queries, CTEs, aggregate/window functions, string operations, and database test cases.",
          evidence: [
            { label: "Pig Latin reference refactoring – PR #124", url: "https://github.com/S-AI-Projects/sqlite/pull/124" },
            { label: "House exercise SQLite guidance – PR #127", url: "https://github.com/S-AI-Projects/sqlite/pull/127" }
          ]
        },
        {
          name: "JavaScript",
          description: "Implementing interactive browser-based functionality, API integrations, and client-side logic.",
          evidence: [
            { label: "MiniGoogle – Search", url: "https://github.com/gargirai08/minigoogle/blob/main/js/search.js" },
            { label: "MiniGoogle – Main application", url: "https://github.com/gargirai08/minigoogle/blob/main/js/app.js" }
          ]
        },
        {
          name: "HTML5 and CSS3",
          description: "Structuring web pages and developing responsive, interactive user interfaces.",
          evidence: [
            { label: "MiniGoogle – HTML", url: "https://github.com/gargirai08/minigoogle/blob/main/index.html" },
            { label: "MiniGoogle – CSS", url: "https://github.com/gargirai08/minigoogle/blob/main/css/style.css" },
            { label: "Perplexity Explorer", url: "https://github.com/gargirai08/preplexity-explorer/blob/main/index.html" }
          ]
        }
      ]
    },
    {
      id: "dev-tools",
      number: "02",
      title: "Development Tools and Technologies",
      tapeColor: "sage" as const,
      items: [
        {
          name: "Git and GitHub",
          description: "Repository management, version control, working with branches, commits, and submitting pull requests for review.",
          evidence: [
            { label: "S&AI Pull Requests", url: "https://github.com/S-AI-Projects/sqlite/pulls?q=is%3Apr+author%3Agargirai08" }
          ]
        },
        {
          name: "Command Line Interface (CLI)",
          description: "Running scripts, executing development and verification commands, and working with project files through the terminal.",
          evidence: [
            { label: "Collatz Conjecture – PR #119", url: "https://github.com/S-AI-Projects/sqlite/pull/119" },
            { label: "Largest Series Product – PR #120", url: "https://github.com/S-AI-Projects/sqlite/pull/120" }
          ]
        },
        {
          name: "SQLite",
          description: "Working with database queries, SQL functions, exercise test cases, and reference implementations.",
          evidence: [
            { label: "Square Root approaches – PR #126", url: "https://github.com/S-AI-Projects/sqlite/pull/126" },
            { label: "House exercise – PR #127", url: "https://github.com/S-AI-Projects/sqlite/pull/127" }
          ]
        }
      ]
    },
    {
      id: "testing-qa",
      number: "03",
      title: "Software Testing and Quality Assurance",
      tapeColor: "lavender" as const,
      items: [
        {
          name: "Automated Testing and Validation",
          description: "Developing scripts to verify test execution, expected outputs, test counts, and metadata.",
          evidence: [
            { label: "Diamond – PR #121", url: "https://github.com/S-AI-Projects/sqlite/pull/121" },
            { label: "Grains – PR #122", url: "https://github.com/S-AI-Projects/sqlite/pull/122" },
            { label: "Checker validation – PR #125", url: "https://github.com/S-AI-Projects/sqlite/pull/125" }
          ]
        },
        {
          name: "Regression and Mutation Testing",
          description: "Comparing original and modified implementations to identify errors and verify that tests detect incorrect behaviour.",
          evidence: [
            { label: "Flatten Array – PR #123", url: "https://github.com/S-AI-Projects/sqlite/pull/123" },
            { label: "Pig Latin – PR #124", url: "https://github.com/S-AI-Projects/sqlite/pull/124" }
          ]
        }
      ]
    },
    {
      id: "web-apis",
      number: "04",
      title: "Web Development and APIs",
      tapeColor: "kraft" as const,
      items: [
        {
          name: "API Integration",
          description: "Integrating external APIs to retrieve and display search results, information, and images.",
          evidence: [
            { label: "MiniGoogle – Search implementation", url: "https://github.com/gargirai08/minigoogle/blob/main/js/search.js" },
            { label: "MiniGoogle – Image gallery", url: "https://github.com/gargirai08/minigoogle/blob/main/js/images.js" }
          ]
        },
        {
          name: "Browser APIs and Local Storage",
          description: "Using browser capabilities for speech recognition, audio interactions, and persistent search history.",
          evidence: [
            { label: "MiniGoogle – Main application", url: "https://github.com/gargirai08/minigoogle/blob/main/js/app.js" },
            { label: "Search history", url: "https://github.com/gargirai08/minigoogle/blob/main/js/history.js" },
            { label: "Audio functionality", url: "https://github.com/gargirai08/minigoogle/blob/main/js/audio.js" }
          ]
        }
      ]
    },
    {
      id: "ai-ml",
      number: "05",
      title: "Artificial Intelligence and Machine Learning",
      tapeColor: "pink" as const,
      items: [
        {
          name: "Transformers.js and DistilGPT-2",
          description: "Running a language model directly in the browser and exploring its text-generation capabilities.",
          evidence: [
            { label: "Perplexity Explorer – Source Code", url: "https://github.com/gargirai08/preplexity-explorer/blob/main/index.html" }
          ]
        },
        {
          name: "Language Model Concepts",
          description: "Working with tokenisation, next-token prediction, probability distributions, softmax, and perplexity calculations.",
          evidence: [
            { label: "Perplexity Explorer – Source Code", url: "https://github.com/gargirai08/preplexity-explorer/blob/main/index.html" }
          ]
        }
      ]
    },
    {
      id: "docs-problem-solving",
      number: "06",
      title: "Documentation and Problem Solving",
      tapeColor: "sage" as const,
      items: [
        {
          name: "Technical Documentation",
          description: "Writing exercise-specific guidance, documenting implementation approaches, and recording testing and verification procedures.",
          evidence: [
            { label: "Square Root – PR #126", url: "https://github.com/S-AI-Projects/sqlite/pull/126" },
            { label: "House – PR #127", url: "https://github.com/S-AI-Projects/sqlite/pull/127" },
            { label: "Grains – PR #122", url: "https://github.com/S-AI-Projects/sqlite/pull/122" }
          ]
        },
        {
          name: "Problem Solving and Algorithm Analysis",
          description: "Comparing alternative approaches, analysing computational complexity, and evaluating implementation trade-offs.",
          evidence: [
            { label: "Square Root approaches – PR #126", url: "https://github.com/S-AI-Projects/sqlite/pull/126" },
            { label: "ISBN Verifier – PR #125", url: "https://github.com/S-AI-Projects/sqlite/pull/125" }
          ]
        }
      ]
    }
  ] as TechnicalSkillCategory[],

  footer: {
    quote: "Made with curiosity, creativity & a little bit of coffee ♡",
    copyright: "Gargi Rai © 2026",
    tagline: "Still becoming. Always creating."
  }
};

