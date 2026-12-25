import { LearningArticle } from "./types";

export const ORGANIZATION_ARTICLES: LearningArticle[] = [
  {
    slug: "organizing-college-study-materials",
    title: "Organizing College Study Materials Effectively",
    description:
      "A practical system for organizing course PDFs, lab manuals, assignments, and revision guides so you can find any file in under five seconds.",
    category: "Digital Organization & File Management",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "You do not need complex productivity software to stay organized in college—just consistent naming, clear course boundaries, and a quick weekly reset.",
    sections: [
      {
        id: "why-search-fails-when-names-are-vague",
        heading: "Why 'Document (3).pdf' Wastes Hours Every Semester",
        paragraphs: [
          "Most students lose time not because they lack notes, but because their files are named after whatever default string the professor's LMS or phone scanner generated: `lec_final_2.pdf`, `CamScanner 10-14-2026.pdf`, `Untitled.docx`.",
          "When exam week arrives, you end up opening ten files one by one just to find the lecture on B-Trees. Fixing your naming habit takes three seconds per file and pays back hours over a four-year degree.",
          "A good file system is measured by retrieval speed under stress: if a teammate asks for Unit 3's lab starter sheet five minutes before a viva, you should be able to locate and open it in under five seconds without guessing.",
        ],
      },
      {
        id: "three-part-naming-formula",
        heading: "The 3-Part Academic Filename Formula",
        paragraphs: [
          "Use one short pattern everywhere—both on your laptop and inside Fiilez course groups: `[UnitOrWeek]_[Topic]_[Type].ext`. Putting the chronological or unit anchor first forces every folder and group list to sort in the exact order your syllabus is taught.",
        ],
        bullets: [
          "`00_Syllabus_Grading_2026.pdf` — anchors course policies and exam dates at the top.",
          "`W03_Deadlocks_Slides.pdf` and `W03_Deadlocks_Summary.pdf` — keeps lectures and your own notes side by side.",
          "`Lab05_SocketProgramming_Manual.pdf` — separates practicals cleanly from theory.",
          "`Exam1_Practice_Questions.pdf` — makes revision packets unmistakable.",
        ],
        subsections: [
          {
            title: "Use Leading Zeros for Numbers",
            body: "Write `W01` through `W09` instead of `W1` through `W9`. Alphabetical sorting puts `W10` right after `W1` if you skip the leading zero, scrambling the second half of your semester.",
          },
          {
            title: "Skip Spaces and Special Symbols",
            body: "Underscores (`_`) or hyphens (`-`) avoid `%20` URL clutter and stay readable across Windows, macOS, Linux, and mobile file pickers.",
          },
          {
            title: "Put High-Signal Keywords Front and Center",
            body: "On mobile screens, filenames truncate past ~28 characters. Write `U3_Paging_Summary.pdf` rather than `CS301_Operating_Systems_Fall2026_Unit3_Paging_Summary.pdf`—your Fiilez group already tells you the course name.",
          },
        ],
        tip: "Keep the most important keyword near the front of the filename—on mobile screens, anything past ~28 characters gets truncated.",
      },
      {
        id: "separating-raw-from-refined",
        heading: "Separate Raw Captures From Exam-Ready Notes",
        paragraphs: [
          "One major reason student folders feel overwhelming is that raw materials (30-page textbook chapters, unedited slide decks, scratch lab logs) sit mixed with distilled study assets (one-page summaries, formula sheets, solved past papers).",
          "Use explicit type suffixes (`_Slides`, `_Notes`, `_Summary`, `_Lab`, `_Practice`) so you immediately know whether a file is background reading or high-yield exam prep. During finals week, you can scan for `_Summary` and `_Practice` files first instead of wading through 400 raw slides.",
        ],
      },
      {
        id: "weekly-five-minute-reset",
        heading: "The Five-Minute Friday Reset",
        paragraphs: [
          "Organization fails when it is treated as a giant once-a-semester cleanup project. Instead, spend five minutes every Friday afternoon moving new downloads into the right course folder, renaming any `Scan_` files, and uploading missing shared summaries to your Fiilez group. Five minutes a week prevents a 300-file mess before midterms.",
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
      "How to combine annotated slides, handwritten derivations, and typed summaries into clean, compact, searchable PDFs for fast review.",
    category: "Digital Organization & File Management",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Lecture materials arrive from everywhere—professor slides, board photos, and personal notes. Turning them into clean unit PDFs makes studying effortless.",
    sections: [
      {
        id: "consolidating-fragmented-notes",
        heading: "Stop Leaving One Lecture Split Across Five Files",
        paragraphs: [
          "During a busy week, it is normal to end up with a professor's slide deck, two photos of a chalkboard derivation, and a half-page typed summary for a single topic. Left separate, half of those fragments get forgotten before finals.",
          "At the end of each week, combine related board photos into one clean PDF or attach your short summary page right alongside the topic name so everything lives together.",
          "For example, instead of uploading `IMG_4012.jpg`, `IMG_4013.jpg`, and `notes.txt`, merge them into a single `W06_Dijkstra_Derivation_Notes.pdf`. Anyone opening that file gets the complete explanation in the right order.",
        ],
      },
      {
        id: "pdf-hygiene-for-fast-loading",
        heading: "Keep Lecture PDFs Crisp, Upright, and Lightweight",
        paragraphs: [
          "A good lecture PDF loads quickly on campus Wi-Fi and stays readable on a 6-inch phone screen:",
        ],
        subsections: [
          {
            title: "Fix Page Orientation Before Uploading",
            body: "Rotate landscape whiteboard photos or upside-down phone scans upright before saving the PDF. Classmates should never have to fight screen rotation lock just to read page 4.",
          },
          {
            title: "Aim for Under 10 MB per Unit Packet",
            body: "Use 150–200 DPI grayscale document scanning for handwritten pages. You preserve sharp ink contrast while keeping file sizes small enough for instant single-PUT uploads (under Fiilez's 16 MB multipart threshold) and quick mobile previews.",
          },
          {
            title: "Keep Originals Separate From Annotated Copies",
            body: "If you highlight heavily on an iPad, name your marked-up copy `W04_Paging_Annotated.pdf` so anyone wanting a clean printable deck still has the original.",
          },
          {
            title: "Include a Quick Header Block on Handwritten Packets",
            body: "Write the course code, lecture date, and unit title in bold at the top of page 1 before scanning. That simple header acts as an instant visual title card when scrolling thumbnails.",
          },
        ],
        tip: "Add a one-line table of contents or topic list at the top of multi-lecture review packets so you can jump straight to the theorem or algorithm you need.",
      },
      {
        id: "typed-vs-handwritten-workflows",
        heading: "Choosing Typed vs. Handwritten Note Exports",
        paragraphs: [
          "Text-heavy courses (history, management, software engineering theory) work best as typed Markdown, Word, or Google Docs exported directly to PDF so every term is searchable with Ctrl+F. Math, physics, and circuit-heavy courses often go faster on paper or tablet—just remember to scan in high-contrast document mode and run OCR when available.",
        ],
      },
      {
        id: "common-pdf-mistakes",
        heading: "Common Lecture PDF Mistakes to Avoid",
        paragraphs: [
          "Before sharing a lecture packet with your study group, watch out for these four issues:",
        ],
        bullets: [
          "Uploading password-protected or encrypted PDFs that fail to render previews cleanly.",
          "Exporting 1-slide-per-page landscape decks at 30 MB when 2-up or 4-up compressed handouts are 2 MB and easier to print.",
          "Leaving dark gray shadows across notebook scans taken under dim dorm lighting.",
          "Combining two unrelated subjects into one giant PDF just because both happened on Tuesday.",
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
      "Build a repeatable end-of-term archive routine so old coursework stays searchable without cluttering your active semester workspace.",
    category: "Digital Organization & File Management",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Subjects build on earlier semesters—keeping past notes accessible without drowning your current dashboard requires a simple active-vs-archive boundary.",
    sections: [
      {
        id: "active-vs-archive",
        heading: "Separate Active Courses From Completed Semesters",
        paragraphs: [
          "Keeping 24 course groups from six past semesters mixed together on your main screen creates visual fatigue. You only actively upload to the 4–6 subjects you are taking right now.",
          "At the end of each semester, decide what is worth keeping long-term (core prerequisite notes, capstone reports, portfolio projects) and what can be safely left behind (temporary quiz reminders and raw scratch drafts).",
          "Without an archive step, your third-year workspace feels cluttered with first-year announcements, making it harder to spot active deadlines.",
        ],
      },
      {
        id: "end-of-semester-routine",
        heading: "A 15-Minute End-of-Term Archive Checklist",
        paragraphs: [
          "Right after final grades post, run this quick reset before your next term begins:",
        ],
        bullets: [
          "Download a clean local backup of your best project deliverables, lab reports, and core subject summaries into an `Archive/SemX/` folder on your drive or external backup.",
          "Save any reusable code snippets, LaTeX templates, or formula sheets into a permanent `Templates` folder so you never rebuild them from scratch.",
          "Leave finished temporary course groups in Fiilez so your active workspace shows only current courses and ongoing project teams.",
          "Check your group's shared files for any personal drafts containing your phone number or student ID and remove them if they are no longer needed.",
        ],
        subsections: [
          {
            title: "Plan Ahead for University Email Expiration",
            body: "Most campus `.edu` or `.ac.in` accounts deactivate 6–12 months after graduation. Never treat a temporary university mailbox or portal as your only permanent backup for portfolio work, research papers, or recommendation letters.",
          },
          {
            title: "Keep Prerequisite Reference Packs Handy",
            body: "Courses build in chains: Calculus feeds Signals, Data Structures feeds Algorithms, Operating Systems feeds Distributed Systems. Keeping one crisp 5-page summary PDF from each foundational course saves hours when a senior-year professor assumes you remember sophomore theorems.",
          },
        ],
        tip: "Prerequisite courses like Data Structures, Linear Algebra, and Operating Systems come back in technical interviews—keep one crisp summary PDF from each in a personal `Interview_Prep` archive.",
      },
      {
        id: "multi-device-consistency",
        heading: "Keeping Laptop, Tablet, and Phone Aligned",
        paragraphs: [
          "Students rarely work on just one screen anymore. Avoid keeping 'tablet-only' PDFs trapped in one local app and 'laptop-only' drafts sitting on your Desktop. Whenever a file reaches a clean milestone, place it in your consistent semester folder or Fiilez group so you can pull it up from any device before class.",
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
      "Eliminate `final_v2_REAL_FINAL.docx` chaos with clear version tags, single-owner edits, and prompt cleanup of outdated uploads.",
    category: "Digital Organization & File Management",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Nothing derails a team deadline faster than two members editing different copies of the same document. Simple versioning habits eliminate conflicting drafts.",
    sections: [
      {
        id: "how-version-drift-happens",
        heading: "How Version Drift Sneaks Into Student Projects",
        paragraphs: [
          "Version confusion starts innocently: Alice uploads `Report_v1.docx`, Bob downloads it, edits Section 2, and uploads `Report_Bob.docx`. Meanwhile Charlie downloaded `Report_v1.docx` an hour earlier, edited Section 4, and uploads `Report_Final.docx`. Now three different versions sit in the group and nobody knows which edits are missing.",
          "An hour before submission, the team wastes precious time manually diffing Word documents line by line—and still risks submitting an older draft with broken figures.",
        ],
      },
      {
        id: "simple-versioning-rules",
        heading: "Four Simple Rules That Stop Duplicate Clutter",
        paragraphs: [
          "You do not need complex enterprise document locks—just four habits your team agrees on in two minutes:",
        ],
        bullets: [
          "Use sequential `v01`, `v02`, `v03` (or ISO dates `2026-10-18`)—never vague words like `FINAL`, `NEW`, or `FIXED`.",
          "Delete or replace superseded drafts promptly once a new verified version is uploaded, keeping only the latest working file and milestone snapshots.",
          "Assign one 'integrator' during final report assembly so two teammates never edit the same `.docx` or `.pptx` offline at the same time.",
          "Export to `.pdf` only at the end (`Project_Submission_v04.pdf`) so everyone knows the PDF is the locked read-only deliverable.",
        ],
        subsections: [
          {
            title: "Use Initials Only for Parallel Section Drafts",
            body: "If three teammates are writing separate sections simultaneously, upload `Sec2_Methodology_RM.docx` and `Sec3_Results_AK.docx` individually, then merge them once into `FullReport_v02.docx`.",
          },
          {
            title: "Check Existing Uploads Before Posting Lecture Slides",
            body: "In large class groups, two students often download the professor's slides right after lecture and both upload them. Glance at the top of the group list for five seconds before uploading to avoid duplicate copies.",
          },
        ],
        tip: "Before uploading a file to a shared group, glance at the existing file list first—if someone already uploaded today's lecture slides, avoid uploading a second identical copy.",
      },
      {
        id: "when-to-keep-old-versions",
        heading: "When You Actually Should Keep an Older Version",
        paragraphs: [
          "Deleting intermediate drafts (`v01`, `v02`) keeps groups tidy, but keep major milestone versions—such as `Proposal_Submitted_v03.pdf` or `Midterm_Review_Slides_v05.pdf`—if your rubric asks you to show iteration or refer back to earlier feedback.",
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
      "A clean, shallow local folder tree (`Year/Semester/Course/Category`) that mirrors your Fiilez groups and stays effortless across all four years of college.",
    category: "Digital Organization & File Management",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Deeply nested folders break workflows and hide files. A shallow, three-level semester tree keeps local storage and cloud groups in sync.",
    sections: [
      {
        id: "why-shallow-trees-win",
        heading: "Keep Folder Depth Shallow (Maximum 3 Levels)",
        paragraphs: [
          "Students sometimes build 7-level folder mazes (`College/2026/Fall/CS/CS301/Lectures/Week3/Tuesday/`). Clicking through seven folders every time you save a PDF creates so much friction that you give up and dump everything on the Desktop.",
          "A three-level structure gives you instant clarity with almost zero clicking: `Semester -> Course -> 3 Subfolders`. Every file is at most three clicks from your root `College` directory.",
        ],
      },
      {
        id: "recommended-template",
        heading: "The 3-Subfolder Course Template",
        paragraphs: [
          "Inside each semester folder (such as `2026_Sem5`), create one folder per course (`CS301_OS`) containing just three subfolders:",
        ],
        bullets: [
          "`01_Lectures` — Official slides, unit PDFs, and your lecture summaries.",
          "`02_Labs_Assignments` — Lab manuals, raw `.csv` datasets, and submitted reports.",
          "`03_Exams_Prep` — Syllabus, formula sheets, and past-year practice papers.",
        ],
        subsections: [
          {
            title: "Mirror Local Folders With Your Fiilez Groups",
            body: "When your local `CS301_OS` folder uses the exact same naming style as your `CS301 Operating Systems` group in Fiilez, moving files between your laptop and your study group becomes completely automatic.",
          },
          {
            title: "Add a Dedicated `_Admin` Folder for Non-Course Documents",
            body: "Keep fee receipts, ID scans, internship offer letters, and transcripts in a separate private `College/_Admin_Private` folder on your own device—never inside course folders or shared study groups.",
          },
        ],
        tip: "Set up next semester's empty `2027_Sem6` course folders in two minutes before classes start—having the destination ready prevents Day 1 Downloads clutter.",
      },
      {
        id: "scaling-across-four-years",
        heading: "How This Architecture Scales From Freshman Year to Graduation",
        paragraphs: [
          "Because every semester sits cleanly under `2026_Sem1`, `2026_Sem2`, up through `2029_Sem8`, you never rename old folders or lose track of which year a project happened. When applying for internships or graduate school, pulling your best project reports takes seconds.",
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
      "A fast, zero-regret triage method to sort hundreds of mystery PDFs, duplicates, and installers out of your Downloads folder and keep it clean.",
    category: "Digital Organization & File Management",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Your Downloads folder is a temporary inbox, not a filing cabinet. This 15-minute triage clears months of digital clutter without risking important assignments.",
    sections: [
      {
        id: "treat-downloads-as-an-inbox",
        heading: "Why Downloads Turns Into a Digital Junk Drawer",
        paragraphs: [
          "Every browser download, LMS attachment, installer `.exe`/`.dmg`, and WhatsApp image lands in one folder by default. After two months of classes, 400 files sit mixed together—including `syllabus (1).pdf`, `syllabus (2).pdf`, and half a dozen random screenshots.",
          "Trying to clean that up by opening every file one by one feels exhausting, so most students avoid it until their laptop runs low on disk space right before finals.",
        ],
      },
      {
        id: "four-step-15-minute-triage",
        heading: "The 15-Minute Four-Step Triage",
        paragraphs: [
          "Do not inspect files one by one from A to Z—sort by **File Type** and **Date** to clear 80% of the clutter in five minutes:",
        ],
        subsections: [
          {
            title: "Step 1: Delete Installers and Archives You Already Used (3 min)",
            body: "Sort by file type or size and delete old `.exe`, `.msi`, `.dmg`, and already-extracted `.zip` installers. Those routinely reclaim gigabytes of disk space immediately without touching any actual study notes.",
          },
          {
            title: "Step 2: Trash Duplicate `(1)` / `(2)` Downloads (3 min)",
            body: "Search for `(1)` or `(2)` in Downloads. Verify the latest copy is already filed or uploaded to your Fiilez group, then delete the extra browser re-downloads.",
          },
          {
            title: "Step 3: Move Keepers Into Semester Folders (6 min)",
            body: "Sort remaining PDFs and `.docx` files by Date Modified. Drag current-semester keepers into their proper course folder (`01_Lectures`, `02_Labs_Assignments`) and upload any missing shared notes to Fiilez.",
          },
          {
            title: "Step 4: Sweep Anything Else Into `_Review_Archive` (3 min)",
            body: "For ambiguous leftovers you are scared to delete right before finals, move them into one dated `_ToSort_2026-10` subfolder. If you never open it for 30 days, delete it guilt-free.",
          },
        ],
        tip: "Set your browser's 'Ask where to save each file before downloading' toggle ON—choosing the exact course folder at download time keeps Downloads nearly empty permanently.",
      },
      {
        id: "preventing-re-clutter",
        heading: "Preventing Downloads Clutter Going Forward",
        paragraphs: [
          "Pair your browser's save prompt with one small habit: whenever you download a classmate's PDF just to glance at a single page, preview it directly inside Fiilez first instead of downloading a copy locally. Fewer unnecessary downloads mean a cleaner hard drive all semester.",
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
