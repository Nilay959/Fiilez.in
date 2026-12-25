import { LearningArticle } from "./types";

export const PRODUCTIVITY_ARTICLES: LearningArticle[] = [
  {
    slug: "preparing-for-exams-with-digital-notes",
    title: "Preparing for Exams Using Digital Study Notes",
    description:
      "Turn passive PDF collections into an active exam revision workflow using structured summaries, spaced review, and targeted practice.",
    category: "Student Productivity & Study Resources",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Collecting every slide deck in one folder is only step one. Passing exams consistently requires converting those files into active recall material before finals week.",
    docAnchor: "previewing-downloading",
    sections: [
      {
        id: "audit-syllabus",
        heading: "Audit Your Group Files Two Weeks Before Exams",
        paragraphs: [
          "Start by listing every syllabus topic alongside the files available in your study group. Identify gaps early—such as a missed guest lecture or an unreadable lab diagram—while classmates still have time to share clean copies.",
        ],
      },
      {
        id: "one-page-summaries",
        heading: "Condense Long Slide Decks Into One-Page Summaries",
        paragraphs: [
          "Reading 400 slides repeatedly creates an illusion of familiarity without testing recall. For each unit, write a concise one-page summary sheet covering definitions, formulas, edge cases, and common exam traps, then upload it to your group for peer feedback.",
        ],
        bullets: [
          "Highlight high-weightage derivations and diagrams separately.",
          "Turn section headings into self-test questions you answer before checking the PDF.",
          "Review weaker units at 1-day, 3-day, and 7-day intervals.",
        ],
      },
      {
        id: "in-app-previews",
        heading: "Use In-App Previews for Quick Cross-Checking",
        paragraphs: [
          "During revision, you often need to verify a single theorem or slide without cluttering your device with duplicate downloads. Use Fiilez's built-in document preview for PDFs, DOCX files, and presentations, and download only the core packs you need offline.",
        ],
      },
    ],
    relatedSlugs: [
      "best-practices-lecture-notes-and-pdfs",
      "active-recall-with-shared-question-banks",
      "building-a-collaborative-study-resource-library",
    ],
  },
  {
    slug: "active-recall-with-shared-question-banks",
    title: "Using Shared Question Banks for Active Recall",
    description:
      "How study groups can co-create topic-by-topic practice questions, avoid passive re-reading, and verify answers together before tests.",
    category: "Student Productivity & Study Resources",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Highlighting PDFs feels productive but yields low retention. When a four-person study group divides chapters to write practice questions, everyone studies faster and remembers more.",
    sections: [
      {
        id: "divide-and-conquer",
        heading: "Split Chapters Across Group Members",
        paragraphs: [
          "Assign each member one or two syllabus units to convert into a short PDF or Markdown question set with separate answer keys at the end. Uploading those sets into your shared subject group turns individual effort into a complete mock exam bank.",
        ],
      },
      {
        id: "separating-prompts-and-keys",
        heading: "Keep Questions and Solutions Separate",
        paragraphs: [
          "Never place the worked solution directly beneath each question. Put all answers on the final pages of the PDF so you are forced to attempt every problem cold before checking your reasoning.",
        ],
        bullets: [
          "Include 3–5 conceptual 'why' questions per unit, not just formula plug-ins.",
          "Mark tricky edge cases where previous classes lost marks.",
          "Version solved keys clearly (e.g., Unit3_Practice_PeerReviewed_v2.pdf).",
        ],
      },
    ],
    relatedSlugs: [
      "preparing-for-exams-with-digital-notes",
      "peer-note-taking-systems-for-lectures",
      "building-a-collaborative-study-resource-library",
    ],
  },
  {
    slug: "peer-note-taking-systems-for-lectures",
    title: "Peer Note-Taking Systems That Keep Everyone Caught Up",
    description:
      "Set up a rotating lecture-notes schedule so missed classes, sick days, and fast-paced seminars never leave gaps in your group's archive.",
    category: "Student Productivity & Study Resources",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Even dedicated students miss an occasional lecture or fall behind transcribing whiteboard proofs. A rotating peer-scribe system guarantees clean, complete notes every week.",
    sections: [
      {
        id: "rotating-scribe-model",
        heading: "The Rotating Scribe Schedule",
        paragraphs: [
          "In a 4- to 6-person study group, assign one designated 'lead scribe' per lecture week. While everyone still pays attention in class, the lead scribe is responsible for compiling clean typed or scanned notes and uploading them to the group within 24 hours.",
        ],
      },
      {
        id: "standard-template",
        heading: "Use a Shared 3-Part Note Template",
        paragraphs: [
          "Consistent structure makes peer notes easy to skim even when different classmates write them:",
        ],
        bullets: [
          "Header: Course code, lecture date, topic title, and scribe name.",
          "Core Concepts: Definitions, diagrams, and step-by-step derivations.",
          "Takeaways & Deadlines: Any quiz hints, assignment dates, or reading pages announced in class.",
        ],
      },
    ],
    relatedSlugs: [
      "organizing-college-study-materials",
      "create-and-manage-online-study-groups",
      "best-practices-lecture-notes-and-pdfs",
    ],
  },
  {
    slug: "managing-assignment-deadlines-and-lab-reports",
    title: "Managing Lab Reports and Multi-Part Assignments",
    description:
      "Keep lab datasets, starter code, grading rubrics, and submission drafts organized so you never upload the wrong file on deadline night.",
    category: "Student Productivity & Study Resources",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Lab courses generate messy combinations of PDFs, CSV data, screenshots, and source code. A repeatable folder and naming workflow eliminates last-minute submission mistakes.",
    sections: [
      {
        id: "pair-rubrics-with-drafts",
        heading: "Keep the Rubric Right Next to Your Drafts",
        paragraphs: [
          "Download or upload the official lab manual and grading rubric into your lab group before writing a single line of code or report text. Keeping requirements visible prevents missing small formatting marks like axis labels or complexity tables.",
        ],
      },
      {
        id: "staging-final-submissions",
        heading: "Separate Working Files From Final Submission Exports",
        paragraphs: [
          "When collaborating with a lab partner, distinguish clearly between raw data (`Lab04_RawData.csv`), editable drafts (`Lab04_Report_WIP.docx`), and the verified final PDF (`Lab04_Final_24BCE001.pdf`). Remove obsolete WIP files once final grading is done.",
        ],
      },
    ],
    relatedSlugs: [
      "avoiding-duplicate-files-and-version-confusion",
      "choosing-appropriate-document-formats",
      "collaborating-on-capstone-and-research-projects",
    ],
  },
  {
    slug: "reducing-digital-distractions-while-studying",
    title: "Reducing Digital Distractions During Online Study Sessions",
    description:
      "Why separating course files from social chat feeds improves deep focus and keeps study sessions on track.",
    category: "Student Productivity & Study Resources",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Opening a messaging app to grab one syllabus PDF often turns into twenty minutes of off-topic scrolling. Separating your study workspace from chat feeds protects your attention.",
    sections: [
      {
        id: "context-switching-cost",
        heading: "The Hidden Cost of File-Hunting in Chat Apps",
        paragraphs: [
          "Every time you open a social or messaging platform to find lecture slides, unread badges and side conversations compete for your working memory. Even a brief distraction breaks deep focus during problem sets or coding labs.",
        ],
      },
      {
        id: "focus-friendly-workspace",
        heading: "Build a Low-Noise Study Environment",
        paragraphs: [
          "Keep your active study materials inside a dedicated workspace like Fiilez, download or preview only the two documents needed for your current 45-minute block, and silence unrelated notifications until your timer ends.",
        ],
      },
    ],
    relatedSlugs: [
      "email-attachments-vs-dedicated-workspaces",
      "preparing-for-exams-with-digital-notes",
      "organizing-college-study-materials",
    ],
  },
  {
    slug: "creating-concise-formula-and-cheat-sheets",
    title: "Creating Concise Formula and Concept Sheets for Technical Courses",
    description:
      "Design high-density, readable 1-to-2 page reference sheets for math, physics, algorithms, and engineering exams.",
    category: "Student Productivity & Study Resources",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Writing a one-page formula sheet forces you to separate essential principles from filler. Shared in a study group, a great reference sheet helps every member spot relationships fast.",
    sections: [
      {
        id: "group-by-problem-type",
        heading: "Organize by Problem Type, Not Lecture Order",
        paragraphs: [
          "Exams rarely ask questions in the exact week-by-week order you learned them. Group equations and rules by the type of problem they solve, and note the exact assumptions required before applying each formula.",
        ],
      },
      {
        id: "clarity-and-export",
        heading: "Format for Fast Scanning and Print-Ready PDFs",
        paragraphs: [
          "Use two or three clean columns, label units and edge cases clearly, and export as a vector PDF so zoom remains razor-sharp on laptops and phones.",
        ],
      },
    ],
    relatedSlugs: [
      "preparing-for-exams-with-digital-notes",
      "best-practices-lecture-notes-and-pdfs",
      "active-recall-with-shared-question-banks",
    ],
  },
];
