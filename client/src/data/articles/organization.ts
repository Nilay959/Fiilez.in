import { LearningArticle } from "./types";

export const ORGANIZATION_ARTICLES: LearningArticle[] = [
  {
    slug: "organizing-college-study-materials",
    title: "Organizing College Study Materials Effectively",
    description:
      "A practical system for naming, structuring, and maintaining semester-long lecture notes, slides, and lab files so you never lose track before exams.",
    category: "Digital Organization & File Management",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Most students do not struggle because they lack study materials—they struggle because files are scattered across chat threads, downloads folders, and duplicate links. Here is a repeatable structure that scales across every semester.",
    sections: [
      {
        id: "why-chats-fail",
        heading: "Why Chat Apps Break Down for Course Files",
        paragraphs: [
          "Messaging threads are designed for quick conversation, not long-term retrieval. When a 40-slide deck or lab manual is buried under 300 messages, students spend valuable revision time scrolling, re-asking classmates for links, or downloading outdated drafts.",
          "Separating course materials into a dedicated workspace per subject or batch keeps every PDF, presentation, and assignment sheet in one predictable place with a clear upload history.",
        ],
      },
      {
        id: "naming-convention",
        heading: "Use a Consistent File Naming Convention",
        paragraphs: [
          "Before uploading any file to a shared workspace, rename it so the topic and sequence are obvious without opening the document. A clean naming pattern prevents confusion when multiple classmates upload notes from the same week.",
        ],
        bullets: [
          "Prefix with unit or lecture order: Unit-02_Database-Normalization.pdf instead of doc(3).pdf.",
          "Include version or date for lab manuals and updated syllabi: CS301_Lab-04_v2.docx.",
          "Avoid vague names like notes.pdf, final_final.pptx, or WhatsApp Image 2026.",
        ],
      },
      {
        id: "reference-vs-practice",
        heading: "Separate Reference Material From Active Practice",
        paragraphs: [
          "Not every file in a course serves the same purpose. Lecture slides and textbooks act as reference material, while past papers, tutorial sheets, and solved examples are active practice.",
          "Inside a Fiilez group, you can filter by file type or search by filename keyword, so prefixing practice sets with Exam- or Tutorial- lets the entire group pull up revision sheets in seconds.",
        ],
      },
      {
        id: "weekly-cleanup",
        heading: "Weekly 10-Minute Cleanup Habit",
        paragraphs: [
          "Set aside ten minutes every weekend to check your group's recent uploads. Remove duplicate drafts you uploaded by mistake, confirm that scanned handwritten notes are legible, and verify that every unit from the week is accounted for.",
        ],
      },
    ],
    relatedSlugs: [
      "best-practices-lecture-notes-and-pdfs",
      "managing-digital-academic-resources",
      "avoiding-duplicate-files-and-version-confusion",
    ],
  },
  {
    slug: "best-practices-lecture-notes-and-pdfs",
    title: "Best Practices for Organizing Lecture Notes and PDFs",
    description:
      "Practical techniques for converting handwritten pages, compressing oversized slide exports, and structuring PDFs so they load fast on both phones and laptops.",
    category: "Digital Organization & File Management",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Large, unindexed scans and blurry photos slow down everyone in a study group. A few formatting habits make lecture PDFs faster to upload, easier to preview, and effortless to search.",
    sections: [
      {
        id: "combine-scans",
        heading: "Combine Multi-Page Scans Into One PDF",
        paragraphs: [
          "Uploading 18 separate JPEG photos for a single lecture forces classmates to download and open 18 files in order. Combine multi-page handwritten notes into a single ordered PDF before uploading.",
          "A single PDF generates one clean thumbnail preview, opens in the built-in viewer with page navigation, and stays together when someone downloads it for offline study.",
        ],
      },
      {
        id: "practical-sizes",
        heading: "Keep File Sizes Practical for Mobile Connections",
        paragraphs: [
          "Raw phone camera scans often exceed 5–8 MB per page, producing a 90 MB PDF for a ten-page handout. Exporting at 150–200 DPI or grayscale document mode typically cuts file size by 70–85% while keeping equations and diagrams crisp.",
          "Keeping files well below Fiilez's 50 MB per-file upload limit ensures fast uploads on campus Wi-Fi or mobile data.",
        ],
      },
      {
        id: "selectable-text",
        heading: "Preserve Selectable Text Whenever Possible",
        paragraphs: [
          "When exporting from Word, PowerPoint, Google Docs, or LaTeX, always export directly to PDF rather than printing and scanning. Direct PDF exports preserve searchable text, crisp vector fonts, and much smaller file sizes.",
        ],
      },
      {
        id: "orientation-and-cover",
        heading: "Check Orientation and First-Page Clarity",
        paragraphs: [
          "Rotate sideways pages before uploading and include a clear title or unit header on page one. Because Fiilez renders a thumbnail of the first page, a clean cover or heading helps classmates recognize the right document at a glance.",
        ],
      },
    ],
    relatedSlugs: [
      "organizing-college-study-materials",
      "preparing-for-exams-with-digital-notes",
      "sharing-large-files-reliably",
    ],
  },
  {
    slug: "managing-digital-academic-resources",
    title: "Managing Digital Academic Resources Across Semesters",
    description:
      "Build a durable archive of coursework, project files, and reference code that stays useful for internships, capstones, and future courses.",
    category: "Digital Organization & File Management",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Courses build on earlier prerequisites. Keeping clean digital archives from previous semesters saves hours when you revisit fundamentals for advanced electives or technical interviews.",
    sections: [
      {
        id: "archive-high-value",
        heading: "Archive Only High-Value Reference Materials",
        paragraphs: [
          "At the end of each term, you do not need every temporary draft or administrative notice. Keep syllabus outlines, core formula sheets, clean project reports, and well-commented lab templates.",
        ],
      },
      {
        id: "future-proof-formats",
        heading: "Use Standard, Future-Proof Formats",
        paragraphs: [
          "Proprietary or app-specific note formats can be hard to open two years later. Export final summaries to standard PDF, Markdown, DOCX, or plain text so they remain readable on any operating system without special software.",
        ],
      },
      {
        id: "personal-backups",
        heading: "Keep Personal Backups of Critical Work",
        paragraphs: [
          "While Fiilez stores uploaded group files securely in private cloud object storage, group admins can delete groups or remove outdated files at the end of a term. Download local copies of any thesis drafts, capstone code, or portfolio reports you want to preserve long-term.",
        ],
      },
    ],
    relatedSlugs: [
      "organizing-college-study-materials",
      "semester-wise-academic-folder-architecture",
      "choosing-appropriate-document-formats",
    ],
  },
  {
    slug: "avoiding-duplicate-files-and-version-confusion",
    title: "Avoiding Duplicate Files and Version Confusion in Study Groups",
    description:
      "Practical versioning and naming rules so classmates never study from an outdated slide deck or submit yesterday's draft.",
    category: "Digital Organization & File Management",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Nothing wastes group energy faster than three slightly different copies of the same document named `final.pdf`, `final2.pdf`, and `final_REAL.pdf`. Here is how to eliminate version drift.",
    sections: [
      {
        id: "search-before-uploading",
        heading: "Search the Group Before Uploading",
        paragraphs: [
          "Before uploading lecture slides or a handout, run a quick filename search inside your Fiilez group. If an earlier version exists and you have an updated correction from your professor, delete the superseded copy (if you are the uploader or group admin) after uploading the new version.",
        ],
      },
      {
        id: "explicit-version-tags",
        heading: "Use Explicit `v1`, `v2`, or ISO Date Suffixes",
        paragraphs: [
          "Replace adjectives like `new`, `latest`, or `final` with unambiguous suffixes: `OS_Lab03_v1.pdf`, `OS_Lab03_v2.pdf`, or `2026-10-14_Lecture08.pdf`. Alphabetical and visual scanning becomes immediate.",
        ],
      },
    ],
    relatedSlugs: [
      "organizing-college-study-materials",
      "collaborating-on-capstone-and-research-projects",
      "building-a-collaborative-study-resource-library",
    ],
  },
  {
    slug: "semester-wise-academic-folder-architecture",
    title: "Designing a Semester-Wise File Architecture That Scales",
    description:
      "Mirror your university timetable into clean group names and local download folders so every course from Semester 1 to graduation stays findable.",
    category: "Digital Organization & File Management",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "A predictable folder structure on your laptop paired with matching course groups in Fiilez eliminates desktop clutter and makes end-of-term archiving automatic.",
    sections: [
      {
        id: "mirror-course-codes",
        heading: "Mirror Official Course Codes in Group and Folder Names",
        paragraphs: [
          "Prefix local folders and group names with the semester and course code—such as `S4-CS402-Algorithms` and `S4-MA401-Probability`. Sorting by name automatically groups all active semester courses together.",
        ],
      },
      {
        id: "four-subfolders",
        heading: "Four Subfolders Inside Every Local Course Directory",
        paragraphs: [
          "Keep your local downloads organized into just four buckets per subject: `01_Lectures`, `02_Labs`, `03_Assignments`, and `04_ExamPrep`. Any file you download from Fiilez drops straight into one of those four places.",
        ],
      },
    ],
    relatedSlugs: [
      "organizing-college-study-materials",
      "managing-digital-academic-resources",
      "cleaning-up-downloads-folder-for-students",
    ],
  },
  {
    slug: "cleaning-up-downloads-folder-for-students",
    title: "How to Clean Up a Cluttered Student Downloads Folder in 15 Minutes",
    description:
      "A fast triage method to sort hundreds of randomly named downloads into course archives and reclaim disk space without losing important files.",
    category: "Digital Organization & File Management",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Every browser download lands in the same chaotic folder. Use this quick four-step triage once a month so important lab reports never get buried under installers and temp ZIPs.",
    sections: [
      {
        id: "sort-by-type-and-size",
        heading: "Sort by File Type and Size First",
        paragraphs: [
          "Open your Downloads folder sorted by Size descending to spot old `.zip` installers, ISO images, or duplicate video exports immediately. Deleting stale installers often clears gigabytes in sixty seconds.",
        ],
      },
      {
        id: "move-course-files-to-groups",
        heading: "Upload Shared Notes to Your Group, Delete Local Duplicates",
        paragraphs: [
          "Once clean PDFs or reference handouts are safely uploaded to your Fiilez course group and organized into your semester folder, remove temporary browser duplicates like `Lecture1 (1).pdf` and `Lecture1 (2).pdf`.",
        ],
      },
    ],
    relatedSlugs: [
      "semester-wise-academic-folder-architecture",
      "avoiding-duplicate-files-and-version-confusion",
      "managing-digital-academic-resources",
    ],
  },
];
