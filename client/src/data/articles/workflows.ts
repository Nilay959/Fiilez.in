import { LearningArticle } from "./types";

export const WORKFLOW_ARTICLES: LearningArticle[] = [
  {
    slug: "how-ai-helps-understand-study-documents",
    title: "How AI Can Help Students Understand Study Documents",
    description:
      "How AI-assisted summaries, concept breakdowns, and document Q&A complement—without replacing—deep reading and critical thinking.",
    category: "AI, Documents & Modern Workflows",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "AI study tools are most effective when used as an interactive tutor grounded in your actual course readings rather than a shortcut around learning.",
    sections: [
      {
        id: "breaking-down-dense-papers",
        heading: "Breaking Down Dense Academic Papers and Slides",
        paragraphs: [
          "Long technical PDFs and research papers often assume familiarity with terminology introduced pages earlier. Asking an AI assistant to outline a document's structure, define unfamiliar terms in plain language, and list key takeaways gives you a mental map before a deep read.",
        ],
      },
      {
        id: "active-qa",
        heading: "Turning Passive Reading Into Active Q&A",
        paragraphs: [
          "Instead of asking broad questions detached from your syllabus, document-grounded Q&A lets you test your understanding against the exact material your professor assigned—for example, asking how two algorithms compared in Chapter 4 differ in time complexity.",
        ],
      },
      {
        id: "verify-outputs",
        heading: "Always Verify AI Outputs Against Source Material",
        paragraphs: [
          "Large language models can occasionally misread complex mathematical notation, tables, or scanned diagrams. Treat AI-generated study notes and practice quizzes as study aids—always cross-check formulas, dates, and definitions against the original PDF or lecture slides.",
        ],
      },
      {
        id: "fiilez-ai-status",
        heading: "Current Status of AI Study Notes in Fiilez",
        paragraphs: [
          "Fiilez's optional AI Study Notes pipeline is temporarily paused in the live workspace while core storage, security, and group collaboration features are prioritized. All core group sharing, previews, and file management remain fully active.",
        ],
      },
    ],
    relatedSlugs: [
      "preparing-for-exams-with-digital-notes",
      "making-pdfs-readable-for-humans-and-tools",
      "using-ai-responsibly-for-academic-work",
    ],
  },
  {
    slug: "using-ai-responsibly-for-academic-work",
    title: "Using AI Responsibly for Academic Reading and Revision",
    description:
      "Practical boundaries for using AI study aids ethically—building comprehension and self-testing without outsourcing original thinking or violating course rules.",
    category: "AI, Documents & Modern Workflows",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "AI tools can accelerate comprehension when paired with honest study habits, or undermine your own learning if used to generate unverified submissions. Here is how to draw a smart line.",
    sections: [
      {
        id: "comprehension-over-generation",
        heading: "Use AI for Clarification and Self-Testing, Not Ghostwriting",
        paragraphs: [
          "Using AI to explain a confusing proof step, generate practice flashcards from your own lecture notes, or critique your outline strengthens mastery. Submitting AI-generated essays or unverified code as your own work leaves you unprepared for exams and often violates university honor codes.",
        ],
      },
      {
        id: "citation-and-fact-checking",
        heading: "Fact-Check Every Claim Against Primary Sources",
        paragraphs: [
          "Never rely on an AI summary alone for citations, lab constants, or legal/medical definitions. Open the primary PDF or textbook in Fiilez and confirm exact figures before citing them.",
        ],
      },
    ],
    relatedSlugs: [
      "how-ai-helps-understand-study-documents",
      "active-recall-with-shared-question-banks",
      "copyright-and-academic-integrity-when-sharing-notes",
    ],
  },
  {
    slug: "making-pdfs-readable-for-humans-and-tools",
    title: "Making PDFs Clean, Searchable, and Accessible for Everyone",
    description:
      "Why vector text, clear headings, and proper OCR make study PDFs faster to search, easier to read on mobile, and ready for study tools.",
    category: "AI, Documents & Modern Workflows",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "A flat image-only PDF cannot be searched with Ctrl+F or copied for citations. A few quick export habits turn any document into a fast, accessible study asset.",
    sections: [
      {
        id: "vector-vs-raster",
        heading: "Export Vector PDFs Instead of Screenshots",
        paragraphs: [
          "When saving slides, Word docs, or web handouts as PDF, use File → Export as PDF or Print to PDF rather than taking screenshots. Vector PDFs keep text selectable, weigh a fraction of image PDFs, and stay crisp at any zoom level.",
        ],
      },
      {
        id: "ocr-for-handwritten-scans",
        heading: "Run OCR on Typed Printed Handouts",
        paragraphs: [
          "If your professor distributes a paper handout that you scan with a phone, running a quick OCR pass makes every keyword searchable in seconds when revising for open-book exams.",
        ],
      },
    ],
    relatedSlugs: [
      "best-practices-lecture-notes-and-pdfs",
      "how-ai-helps-understand-study-documents",
      "choosing-appropriate-document-formats",
    ],
  },
  {
    slug: "mobile-first-study-workflows-between-classes",
    title: "Mobile-First Study Workflows for Reviewing Notes Between Classes",
    description:
      "How to preview slides, queue uploads, and organize quick revision sessions from your phone without filling up local storage.",
    category: "AI, Documents & Modern Workflows",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Much of campus studying happens in 15-minute windows between lectures or on a commute. A browser-based workspace lets you review materials on mobile without downloading gigabytes.",
    sections: [
      {
        id: "preview-without-clutter",
        heading: "Preview Documents in-Browser Instead of Re-Downloading",
        paragraphs: [
          "Instead of downloading the same 20 MB slide deck onto your phone every week, open the group in Fiilez and tap the file to preview it directly. Cached thumbnails in your browser make group lists feel instant on repeat visits.",
        ],
      },
      {
        id: "background-uploads-on-mobile",
        heading: "Upload Lab Photos or PDFs Without Blocking Your Screen",
        paragraphs: [
          "Once you start an upload in Fiilez, the upload dialog closes automatically and tracks progress in the background so you can keep navigating other groups while the transfer completes.",
        ],
      },
    ],
    relatedSlugs: [
      "sharing-large-files-reliably",
      "preparing-for-exams-with-digital-notes",
      "understanding-cloud-storage-and-file-access",
    ],
  },
  {
    slug: "building-a-paperless-student-workflow",
    title: "Building a Paperless Student Workflow With Zero Lock-In",
    description:
      "Combine standard file formats, clean group sharing, and simple local backups so your notes stay portable from freshman year to graduation.",
    category: "AI, Documents & Modern Workflows",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Going paperless fails when your notes are trapped inside proprietary apps. Using open formats alongside structured group workspaces keeps your academic archive portable forever.",
    sections: [
      {
        id: "open-formats-first",
        heading: "Standardize on Open, Widely Supported File Types",
        paragraphs: [
          "Store reading notes in PDF or Markdown, datasets in CSV, and editable drafts in DOCX. Ten years from now, every operating system will still open those formats natively.",
        ],
      },
      {
        id: "sync-and-backup-rhythm",
        heading: "Pair Cloud Collaboration With End-of-Term Exports",
        paragraphs: [
          "Use Fiilez groups for live semester collaboration with classmates, and download a clean archive of your completed coursework at the end of every term.",
        ],
      },
    ],
    relatedSlugs: [
      "managing-digital-academic-resources",
      "choosing-appropriate-document-formats",
      "semester-wise-academic-folder-architecture",
    ],
  },
];
