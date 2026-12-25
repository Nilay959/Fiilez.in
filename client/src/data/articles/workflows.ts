import { LearningArticle } from "./types";

export const WORKFLOW_ARTICLES: LearningArticle[] = [
  {
    slug: "how-ai-helps-understand-study-documents",
    title: "How AI Can Help Students Understand Study Documents",
    description:
      "How AI-assisted summaries, concept breakdowns, and document Q&A complement—without replacing—deep reading and critical thinking.",
    category: "AI, Documents & Modern Workflows",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "AI study tools are most effective when used as an interactive tutor grounded in your actual course readings rather than a shortcut around learning.",
    sections: [
      {
        id: "breaking-down-dense-papers",
        heading: "Breaking Down Dense Academic Papers and Slides",
        paragraphs: [
          "Long technical PDFs and research papers often assume familiarity with terminology introduced pages earlier. Asking an AI assistant to outline a document's structure, define unfamiliar terms in plain language, and list key takeaways gives you a clear mental map before you commit to a full read.",
          "Think of that initial pass like skimming a textbook chapter's headings and summary box before reading the body. Once you already know what problem the paper is solving and how the sections connect, the technical details stick much faster.",
        ],
        subsections: [
          {
            title: "Use Multi-Pass Reading Instead of One-Click Summaries",
            body: "Start with a high-level structural outline, read the original introduction and figures yourself, and then ask targeted questions about the specific theorem, experiment setup, or algorithm step that felt unclear.",
          },
          {
            title: "Request Plain-Language Analogies Alongside Formal Definitions",
            body: "If a slide deck gives only a dense mathematical formula, ask for both an intuitive everyday analogy and the exact constraints under which the formula holds. That pairing bridges intuition and exam-ready precision.",
          },
        ],
      },
      {
        id: "active-qa",
        heading: "Turning Passive Reading Into Active Q&A",
        paragraphs: [
          "Reading a 40-page slide deck from start to finish often creates an illusion of competence: every bullet makes sense while you look at it, yet you blank out when faced with an exam question. Turning your notes into active recall prompts fixes that gap.",
          "Instead of asking an AI tool to simply 'summarize this PDF,' give it prompts that force you to think:",
        ],
        bullets: [
          "'Generate 8 short-answer conceptual questions from Section 3 without showing the answers yet.'",
          "'Compare Method A and Method B from these lecture notes in a 3-row table covering complexity, memory use, and failure cases.'",
          "'Here is my own 4-sentence explanation of virtual memory paging—what critical detail did I miss compared to the lecture slides?'",
          "'Create three edge-case examples where this algorithm behaves differently from the standard case.'",
        ],
        tip: "When your course syllabus allows AI study tools, keep the source PDF open side by side with the chat so you can verify every claim against the original equations and diagrams.",
      },
      {
        id: "common-pitfalls",
        heading: "Where AI Document Summaries Fall Short",
        paragraphs: [
          "Language models are strong at paraphrasing prose, but they still stumble on specific academic artifacts—especially when a PDF is poorly formatted or visually dense.",
        ],
        bullets: [
          "Mathematical derivations, subscript indices, and boundary conditions can be subtly altered during paraphrasing.",
          "Charts, circuit diagrams, and hand-drawn whiteboard photos may be misread unless the underlying text is clear.",
          "Course-specific conventions (such as whether array indexing starts at 0 or 1, or which sign convention an engineering professor uses) may be replaced by generic textbook defaults.",
        ],
      },
      {
        id: "note-on-fiilez-ai",
        heading: "Availability of AI Features in Fiilez",
        paragraphs: [
          "Fiilez is designed to keep your group's source files clean, organized, and fast to preview first. While AI Study Notes is currently paused in the live Fiilez workspace, preparing clean, well-structured PDFs and organized study folders ensures your materials work smoothly both in human study sessions and in any approved external study tools you use alongside Fiilez.",
        ],
      },
    ],
    relatedSlugs: [
      "using-ai-responsibly-for-academic-work",
      "making-pdfs-readable-for-humans-and-tools",
      "active-recall-with-shared-question-banks",
    ],
  },
  {
    slug: "using-ai-responsibly-for-academic-work",
    title: "Using AI Responsibly for Academic Work and Exam Preparation",
    description:
      "Practical guardrails for using AI tools ethically in college: verifying outputs, avoiding hallucinations, protecting private data, and following honor codes.",
    category: "AI, Documents & Modern Workflows",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "AI tools can accelerate revision and clarify tough concepts, but unverified outputs and over-reliance can hurt both your grades and your understanding.",
    sections: [
      {
        id: "verification-first",
        heading: "Verify Every Fact, Citation, and Formula",
        paragraphs: [
          "General-purpose AI models can sound completely confident while inventing paper titles, misquoting theorem conditions, or altering numerical constants. Treating an AI response as a first draft—never as a final authority—is the single most important habit for academic work.",
          "Before copying any definition, formula, or code snippet into your study notes, cross-check it directly against your professor's slides, the textbook, or a working compiler/calculator.",
        ],
        subsections: [
          {
            title: "Never Cite Unchecked References",
            body: "If an AI assistant suggests three academic papers to support a report, search for each title and DOI in Google Scholar or your university library before citing it. Fabricated citations are one of the fastest ways to fail an assignment review.",
          },
          {
            title: "Test Code on Real Edge Cases",
            body: "In programming courses, run suggested snippets against boundary inputs—empty arrays, negative numbers, null pointers, or large inputs—rather than assuming the first passing example is complete.",
          },
        ],
      },
      {
        id: "avoiding-the-comprehension-trap",
        heading: "Use AI to Build Skill, Not Replace Practice",
        paragraphs: [
          "Assignments exist to train problem-solving muscle memory before timed exams. If you paste an entire problem statement into a chatbot and submit the output, you lose the exact debugging and reasoning practice that midterm questions test.",
          "A healthier boundary is to attempt the problem yourself for at least 15 minutes first. When you get stuck, share your attempted approach and ask for a hint about the next step rather than the complete solution.",
        ],
        bullets: [
          "Good use: 'Explain why my recursive base case causes a stack overflow on input N = 0.'",
          "Good use: 'Quiz me on the differences between TCP and UDP congestion control.'",
          "Risky use: Generating full lab reports, essays, or graded code submissions without your own analysis or verification.",
        ],
      },
      {
        id: "privacy-and-syllabus-rules",
        heading: "Protect Private Data and Respect Course Policies",
        paragraphs: [
          "Different professors—and even different assignments in the same course—set very different rules for AI usage. Some encourage AI-assisted brainstorming with disclosure; others prohibit AI entirely on take-home exams.",
          "Just as importantly, avoid pasting sensitive personal information, unpublished lab datasets, or proprietary research partner files into public AI chat tools that may log prompts for model review.",
        ],
        tip: "When a course requires an AI disclosure statement, keep a brief note of which prompts you used (for example, grammar review or concept clarification) so you can document your workflow transparently.",
      },
      {
        id: "collaborative-group-standards",
        heading: "Setting Clear Expectations Inside Your Study Group",
        paragraphs: [
          "When uploading shared study guides to a class group, label AI-assisted summaries clearly and only upload notes you have personally reviewed against the lecture slides. Your classmates rely on shared group files during crunch week—accurate, human-verified notes build trust across the whole cohort.",
        ],
      },
    ],
    relatedSlugs: [
      "how-ai-helps-understand-study-documents",
      "copyright-and-academic-integrity-when-sharing-notes",
      "making-pdfs-readable-for-humans-and-tools",
    ],
  },
  {
    slug: "making-pdfs-readable-for-humans-and-tools",
    title: "Making PDFs Readable for Both Humans and Study Tools",
    description:
      "How to create clean, searchable, lightweight PDFs with selectable text, legible scans, and logical page orientation for classmates and previewers.",
    category: "AI, Documents & Modern Workflows",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "A crisp, searchable PDF is dramatically easier to read on a phone, faster to upload, and far more useful for keyword search and study tools than a sideways 45 MB photo scan.",
    docAnchor: "uploading-files",
    sections: [
      {
        id: "selectable-text-vs-flat-images",
        heading: "Why Selectable Text Beats Flat Image Scans",
        paragraphs: [
          "Not all PDFs are built the same way. A PDF exported directly from Google Docs, Word, LaTeX, or PowerPoint stores real text characters: you can press Ctrl+F to jump to a formula, highlight definitions cleanly, and read razor-sharp letters at any zoom level.",
          "By contrast, a PDF created by snapping photos of printed pages and saving them straight into a wrapper is just a stack of heavy JPEG images. Text search fails, file sizes balloon toward the 50 MB limit, and classmates on slow mobile connections wait longer just to load one chapter.",
        ],
      },
      {
        id: "scanning-handwritten-notes-well",
        heading: "How to Scan Handwritten Notes Cleanly",
        paragraphs: [
          "Handwritten derivations, circuit diagrams, and chalkboard proofs still need to be scanned. A few small adjustments while scanning turn dim, skewed photos into crisp, compact study packets:",
        ],
        subsections: [
          {
            title: "Use Document Mode and Even Lighting",
            body: "Shoot near a window or under even overhead light without casting your phone's shadow across the page. Enable black-and-white or 'Document' contrast mode in your scanning app so off-white notebook paper becomes clean white and ink stays dark.",
          },
          {
            title: "Fix Rotation and Crop Desk Edges Before Exporting",
            body: "Rotate sideways pages upright and crop out desk wood, fingers, and margins before saving. Classmates reading on a laptop should never have to tilt their heads or manually rotate every third page.",
          },
          {
            title: "Run OCR When Your Scanner Supports It",
            body: "Modern mobile scanners and desktop PDF tools can run Optical Character Recognition (OCR) automatically during export, adding a searchable text layer behind your scanned pages without changing how your handwriting looks.",
          },
        ],
        tip: "Keep exported PDFs compact: 150–200 DPI in grayscale or document mode is plenty for sharp lecture notes and keeps a 20-page packet well under 5–10 MB instead of hitting 45+ MB.",
      },
      {
        id: "formatting-digital-exports",
        heading: "Checklist for Digital Lecture and Assignment PDFs",
        paragraphs: [
          "When exporting typed notes or slide decks for a study group, check these four details before uploading:",
        ],
        bullets: [
          "Export directly via File -> Export / Save as PDF rather than taking screenshots of slides.",
          "Use clear headings and consistent font sizes (at least 11 pt body text) so pages remain legible on a 6-inch phone screen.",
          "Include page numbers in multi-page study guides so classmates can reference 'page 7' in group chat.",
          "Check that code blocks and tables are not clipped off the right margin in portrait PDF exports.",
        ],
      },
      {
        id: "how-clean-pdfs-help-in-fiilez",
        heading: "Faster Previews and Thumbnails in Fiilez",
        paragraphs: [
          "Clean, standard-sized PDFs also pay off inside Fiilez: below 16 MB they upload in a single direct request to Cloudflare R2, generate crisp WebP thumbnails (up to 350 KB) that cache locally in your browser for 24 hours, and open smoothly in the in-browser PDF viewer without stalling mobile data connections.",
        ],
      },
    ],
    relatedSlugs: [
      "choosing-appropriate-document-formats",
      "how-ai-helps-understand-study-documents",
      "sharing-large-files-reliably",
    ],
  },
  {
    slug: "mobile-first-study-workflows-between-classes",
    title: "Mobile-First Study Workflows for Reviewing Notes Between Classes",
    description:
      "Make the most of 10-minute breaks, commutes, and lab queues with fast mobile previews, readable layouts, and smart upload habits.",
    category: "AI, Documents & Modern Workflows",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Much of campus studying happens on a phone between lectures or on the commute home. Designing your group's file habits around mobile screens saves time every single day.",
    docAnchor: "preview-and-download",
    sections: [
      {
        id: "ten-minute-study-windows",
        heading: "Designing for 10-Minute Campus Windows",
        paragraphs: [
          "Waiting outside a lecture hall, riding the campus bus, or queuing before a lab viva rarely gives you time to unpack a laptop. Yet those 10-minute gaps add up to several hours a week—if your notes open quickly and read cleanly on a phone.",
          "When study groups upload 40 MB raw camera photos or wide landscape spreadsheets with tiny fonts, mobile review becomes frustrating and students put it off until the night before the exam.",
        ],
      },
      {
        id: "habits-that-help-mobile-readers",
        heading: "Upload Habits That Make Mobile Review Effortless",
        paragraphs: [
          "A few small choices by whoever uploads the file make a huge difference for everyone opening it on a phone:",
        ],
        subsections: [
          {
            title: "Prefer Portrait PDFs Over Raw Slide Decks for Reading",
            body: "PowerPoint files often reflow awkwardly or require downloading a separate viewer app on phones. Exporting a clean PDF (or 2-slides-per-page portrait handout for dense decks) lets classmates preview immediately inside the browser.",
          },
          {
            title: "Name Files So the Important Part Fits on a Narrow Screen",
            body: "On mobile, long filenames truncate after ~28 characters. Put the topic and unit first (`Unit3_Deadlocks_Summary.pdf` instead of `CS301_OperatingSystems_Fall2026_Final_Unit3_Deadlocks.pdf`) so you can spot the right file without guessing.",
          },
          {
            title: "Bundle Related Whiteboard Photos Into One PDF",
            body: "If a professor fills four chalkboards during one derivation, combine those four photos into a single ordered PDF (`Lec12_Chalkboard_Derivation.pdf`) instead of uploading four unlabelled `IMG_4821.jpg` files.",
          },
        ],
      },
      {
        id: "uploading-from-phone-without-waiting",
        heading: "Uploading From Campus Wi-Fi Without Blocking Your Workflow",
        paragraphs: [
          "Right after class, you often want to snap a lab sheet or upload a quick summary and head to your next building. Fiilez's non-blocking upload panel lets you queue files (up to 3 concurrent direct-to-R2 transfers at a time, up to 50 MB per file), close the modal immediately, and keep browsing groups or checking another file while the upload finishes in the bottom-right corner.",
          "And because generated WebP thumbnails are cached in your browser's IndexedDB (`fs_thumbnail_cache_db`) for 24 hours, scrolling back through your group's file grid on campus Wi-Fi feels snappy instead of re-fetching every card image from scratch.",
        ],
        tip: "If you are uploading a large 25–45 MB packet on patchy hallway Wi-Fi, wait until you reach stable Wi-Fi or let multipart upload (automatically used at 16 MB and above) handle the 5 MB chunks cleanly.",
      },
      {
        id: "offline-fallback-before-exams",
        heading: "Keep One Offline Copy Before Exam Hall Dead Zones",
        paragraphs: [
          "Basement lecture halls and crowded exam corridors often have weak cellular reception. Five minutes before an exam or lab practical, download the 2 or 3 essential summary PDFs directly to your phone's local storage so your last-minute review never depends on signal bars.",
        ],
      },
    ],
    relatedSlugs: [
      "making-pdfs-readable-for-humans-and-tools",
      "building-a-paperless-student-workflow",
      "best-practices-lecture-notes-and-pdfs",
    ],
  },
  {
    slug: "building-a-paperless-student-workflow",
    title: "Building a Paperless Student Workflow From Lecture to Exam",
    description:
      "Connect capture, organization, group sharing, and revision into one repeatable paperless system that carries you smoothly through the semester.",
    category: "AI, Documents & Modern Workflows",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Going paperless is not about buying expensive apps—it is about having one predictable path from capturing class material to reviewing it before exams.",
    docAnchor: "getting-started",
    sections: [
      {
        id: "four-stages-of-a-paperless-week",
        heading: "The Four-Stage Weekly Loop",
        paragraphs: [
          "Most 'paperless' setups fall apart by Week 4 because students dump everything into an unsorted Downloads folder and never touch it again until finals. A sustainable workflow has four lightweight stages that take less than 20 minutes a week outside class:",
        ],
        subsections: [
          {
            title: "1. Capture During or Right After Class",
            body: "Whether you type Markdown/Docs notes on a laptop or write on paper/tablet, convert each week's material into one clean PDF or document right after the lecture ends. Snap whiteboard proofs in document mode and merge multi-page sheets immediately.",
          },
          {
            title: "2. Standardize and Share in the Right Course Group",
            body: "Rename the file with a predictable pattern (`W05_Graphs_BFS_DFS.pdf`) and upload it to the matching course group in Fiilez. Uploading right away keeps your group's timeline chronological and saves you from hunting through WhatsApp chats later.",
          },
          {
            title: "3. Weekly 15-Minute Friday Cleanup",
            body: "Every Friday, clear your laptop's Downloads folder, delete superseded draft uploads (`Draft_v1`), and verify that each subject group has this week's slides, lab sheet, and summary.",
          },
          {
            title: "4. Pre-Exam Consolidation",
            body: "Two weeks before midterms, combine your key definitions, tricky lab edge cases, and past-paper solutions into one master revision PDF per subject. Everything else in the group becomes backup reference.",
          },
        ],
      },
      {
        id: "hybrid-paper-plus-digital",
        heading: "You Do Not Have to Abandon Paper Completely",
        paragraphs: [
          "Going paperless for file storage does not mean you must give up pen and paper if you think better with a notebook. Many top students solve math and physics problems on paper, scan only the clean final worked sheets once a week into a searchable PDF, and recycle the scratch pages.",
          "The goal is zero lost information and instant retrieval across devices—not forcing yourself to draw calculus integrals with a trackpad.",
        ],
        tip: "Keep one small physical folder for temporary weekly scratch sheets and scan the keepers every Friday. You get the focus of paper during class and the searchability of cloud groups afterward.",
      },
      {
        id: "end-of-semester-archive",
        heading: "Closing Out a Semester Cleanly",
        paragraphs: [
          "When final grades are posted, spend ten minutes wrapping up your digital workspace:",
        ],
        bullets: [
          "Download a clean local backup of your best project reports, code archives, and portfolio artifacts.",
          "Leave temporary course groups you no longer need so your active dashboard stays focused on next semester's subjects.",
          "Keep permanent reference groups (such as core degree handbooks or placement prep) cleanly curated without old clutter.",
        ],
      },
      {
        id: "common-mistakes-paperless",
        heading: "Common Mistakes That Break a Paperless Setup",
        paragraphs: [
          "Even motivated students abandon digital systems when the friction gets too high. Watch out for these three traps:",
          "First, saving files with vague auto-generated names like `Scan_2026_09_14.pdf` guarantees you will never find them in November. Second, keeping three copies of the same syllabus across your laptop desktop, phone downloads, and a group chat creates instant version drift. Third, skipping the weekly cleanup turns one small backlog into an overwhelming 200-file mess right before midterms.",
        ],
      },
    ],
    relatedSlugs: [
      "mobile-first-study-workflows-between-classes",
      "semester-wise-academic-folder-architecture",
      "organizing-college-study-materials",
    ],
  },
];
