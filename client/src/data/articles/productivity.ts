import { LearningArticle } from "./types";

export const PRODUCTIVITY_ARTICLES: LearningArticle[] = [
  {
    slug: "preparing-for-exams-with-digital-notes",
    title: "Preparing for Exams Using Digital Study Notes",
    description:
      "Turn scattered lecture PDFs, lab sheets, and group summaries into a structured two-week exam revision plan that actually sticks.",
    category: "Student Productivity & Study Resources",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Having 50 PDFs saved in a folder does not equal exam readiness. A clear triage, active recall, and timed practice workflow turns digital notes into high scores.",
    docAnchor: "previewing-downloading",
    sections: [
      {
        id: "stop-rereading-passively",
        heading: "Why Re-Reading Digital PDFs Fails Before Exams",
        paragraphs: [
          "Scrolling through 300 lecture slides the night before a midterm feels productive because the text looks familiar. Psychologists call this the fluency illusion: recognizing a bullet point on screen is much easier than recalling and applying that concept on a blank exam sheet.",
          "Digital notes only outperform paper when you use them to organize, test, and condense—not just scroll.",
        ],
      },
      {
        id: "three-stage-revision-loop",
        heading: "A Practical Three-Stage Exam Revision Loop",
        paragraphs: [
          "Two weeks before exams, structure your digital revision into three concrete passes:",
        ],
        subsections: [
          {
            title: "Stage 1: Triage by Syllabus Weight (Day 1–2)",
            body: "Open your course group, check the official syllabus against the uploaded lecture PDFs, and list every unit. Mark topics as Green (confident), Yellow (need practice problems), or Red (must re-learn). Spend 70% of your revision hours on Red and Yellow units.",
          },
          {
            title: "Stage 2: Condense Into One-Page Topic Sheets (Day 3–8)",
            body: "For each Red or Yellow unit, close the full slide deck and write a single-page summary or formula sheet in your own words. Check back against the original PDF only to fill gaps.",
          },
          {
            title: "Stage 3: Timed Practice Without Notes (Day 9–14)",
            body: "Solve past-year papers and tutorial sheets with a timer running and your notes closed. Afterward, open your group's reference PDFs strictly to grade your mistakes and update a short 'Mistakes Log.'",
          },
        ],
        tip: "Keep your group's highest-yield summary PDFs downloaded locally the evening before an exam so patchy hallway Wi-Fi never interrupts your final 15-minute review.",
      },
      {
        id: "common-digital-study-mistakes",
        heading: "Common Digital Exam-Prep Mistakes",
        paragraphs: [
          "Avoid these three time-wasters that trap students during finals week:",
        ],
        bullets: [
          "Spending six hours color-coding headings in a note app instead of solving practice problems.",
          "Downloading five different classmates' overlapping note packets without picking one primary source.",
          "Keeping 14 browser tabs open with social media and messaging notifications buzzing while trying to read a dense PDF.",
        ],
      },
      {
        id: "exam-week-file-checklist",
        heading: "48-Hour Exam Readiness Checklist",
        paragraphs: [
          "Two days before the exam, open your course group and confirm you have one clean summary per unit, one formula sheet, and at least two solved practice sets. Put away raw 80-page textbook chapters unless you need to check a single derivation—focusing strictly on condensed notes and timed problems keeps your recall sharp without triggering last-minute overwhelm.",
        ],
      },
    ],
    relatedSlugs: [
      "best-practices-lecture-notes-and-pdfs",
      "active-recall-with-shared-question-banks",
      "creating-concise-formula-and-cheat-sheets",
    ],
  },
  {
    slug: "active-recall-with-shared-question-banks",
    title: "Using Shared Question Banks for Active Recall",
    description:
      "How study groups can build, organize, and quiz each other using shared question banks, worked solutions, and spaced repetition schedules.",
    category: "Student Productivity & Study Resources",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Pooling practice questions across a study group multiplies your exam readiness—provided questions are separated from answers and organized by topic.",
    sections: [
      {
        id: "why-shared-question-banks-work",
        heading: "Why Group-Built Question Banks Beat Solo Flashcards",
        paragraphs: [
          "Writing 100 high-quality practice questions on your own takes hours. When five classmates each contribute 15 thoughtful questions from one assigned lecture week, the group gets a 75-question mock exam in a fraction of the time.",
          "Better still, writing questions yourself forces you to think like the professor: you have to identify what is testable, spot tricky edge cases, and verify the exact reasoning behind the answer.",
        ],
      },
      {
        id: "how-to-structure-a-question-bank",
        heading: "How to Structure a Clean Question Bank File",
        paragraphs: [
          "The biggest mistake groups make is putting the answer right underneath every question. Your eyes automatically read the answer before your brain attempts recall. Use a two-part structure instead:",
        ],
        subsections: [
          {
            title: "Part A: Questions Only (Pages 1–4)",
            body: "Group questions by unit or lecture number, include point estimates or difficulty tags (`[Concept]`, `[Derivation]`, `[Code Trace]`), and leave space to attempt them cold.",
          },
          {
            title: "Part B: Worked Solutions & Common Traps (Pages 5+)",
            body: "Place step-by-step solutions at the back of the PDF—or in a separate `_Solutions.pdf` file—along with one sentence explaining why common wrong answers fail.",
          },
        ],
        tip: "Name question files clearly—such as `CN_Unit3_PracticeQuestions_v1.pdf` and `CN_Unit3_Solutions_v1.pdf`—so teammates can download only the blank test first.",
      },
      {
        id: "spaced-repetition-cadence",
        heading: "A Simple 1-3-7 Spaced Review Cadence",
        paragraphs: [
          "Do not save the question bank for the night before the exam. Run a lightweight spaced schedule across the semester:",
        ],
        bullets: [
          "Day 1 (after lecture): Answer the 5–10 core concept questions for that week.",
          "Day 3: Re-try only the questions you missed on Day 1 without looking at the solution sheet.",
          "Day 7 & Pre-Midterm: Shuffle questions from all recent units into a timed 30-minute mini-quiz with your group.",
        ],
      },
      {
        id: "avoiding-bad-questions",
        heading: "What Makes a Practice Question Worth Solving",
        paragraphs: [
          "Avoid filling a shared bank with trivial true/false recall like 'What year was TCP invented?' unless your professor tests trivia. Prioritize application questions: trace an algorithm on a 5-node graph, predict the output of a tricky SQL join, or explain why an assumption fails. One thoughtful application question teaches more than ten definition flashcards.",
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
      "Set up a fair rotating note-taker schedule, consistent template, and 24-hour upload rule so nobody falls behind when sick or swamped.",
    category: "Student Productivity & Study Resources",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Rotating lecture note duties across 4–6 classmates ensures every class has clean, searchable notes without burning out any single student.",
    sections: [
      {
        id: "why-ad-hoc-note-sharing-fails",
        heading: "Why 'Can Someone Send Today's Notes?' Rarely Works",
        paragraphs: [
          "In most college chats, nobody volunteers until someone misses class, and then the group gets three blurry phone photos of half a notebook page. When everyone assumes someone else is taking clean notes, nobody does.",
          "A rotating peer note-taking system fixes that with zero awkwardness: each student takes full ownership for just one lecture every two or three weeks.",
        ],
      },
      {
        id: "setting-up-the-rotation",
        heading: "How to Run a 5-Person Lecture Rotation",
        paragraphs: [
          "At the start of the semester, agree on three simple rules inside your study group:",
        ],
        subsections: [
          {
            title: "1. Assign Weeks Upfront",
            body: "Rotate alphabetically or by lab pair so everyone knows their dates before midterms hit. If someone has a heavy lab week, they can swap slots with a teammate in advance.",
          },
          {
            title: "2. Use a Consistent 4-Part Note Template",
            body: "Every lecture file should include: (a) Course, Lecture #, and Date at the top; (b) Key definitions and formulas; (c) Worked examples from the board; and (d) Any homework hints or exam announcements the professor mentioned aloud.",
          },
          {
            title: "3. Follow the 24-Hour Upload Rule",
            body: "Upload the clean PDF (`W04_L08_Paging_Notes.pdf`) to your Fiilez group within 24 hours of class while board diagrams and side remarks are still fresh in memory.",
          },
        ],
        tip: "Even when it is not your turn to be the lead note-taker, jot down only tricky questions during class—it keeps you engaged while freeing your focus for listening.",
      },
      {
        id: "quality-and-fairness",
        heading: "Keeping Quality High and Participation Fair",
        paragraphs: [
          "A peer system collapses if one member uploads illegible scraps while others spend an hour formatting clean PDFs. Keep standards practical rather than perfectionist: legible handwriting scanned in document mode or tidy typed bullets is plenty.",
          "If someone repeatedly skips their rotation without swapping, group admins can keep the core note-sharing group focused on active contributors so everyone pulls their weight.",
        ],
      },
      {
        id: "reviewing-notes-together",
        heading: "Quick Weekly Peer Verification",
        paragraphs: [
          "Pair each note-taker with one 'reviewer' from the next week's slot. Spending three minutes skimming your teammate's uploaded PDF catches missed negative signs in board equations or unclear abbreviations while the lecture is still fresh—turning single-student notes into group-verified study material.",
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
      "Break multi-week lab reports, coding deliverables, and group assignments into clean milestones, shared assets, and stress-free final submissions.",
    category: "Student Productivity & Study Resources",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Last-minute formatting errors, missing screenshots, and lost lab data cause more grade deductions than hard concepts. A simple milestone workflow prevents deadline chaos.",
    sections: [
      {
        id: "breaking-down-deliverables",
        heading: "Separate Data Collection, Writing, and Final Packaging",
        paragraphs: [
          "Trying to run experiments, analyze results, generate plots, and format a 12-page lab report in one Sunday night session is a recipe for missing captions and broken citations.",
          "Treat every multi-part assignment as three distinct mini-deadlines: capture raw results right in the lab, draft the analysis 48 hours before due date, and freeze a clean submission PDF at least 3 hours early.",
        ],
      },
      {
        id: "organizing-lab-artifacts",
        heading: "Keep Lab Assets Clean Inside Your Team Workspace",
        paragraphs: [
          "Lab teams often lose half an hour hunting for 'which phone has the oscilloscope screenshot.' Upload raw artifacts immediately after your lab session using clear prefixes:",
        ],
        bullets: [
          "`Lab04_RawData.csv` for measurements and logs.",
          "`Lab04_SetupPhoto.jpg` and `Lab04_Plot1.png` for figures.",
          "`Lab04_Draft_v1.docx` while partners edit sections.",
          "`Lab04_TeamB_FINAL.pdf` once everyone signs off on formatting.",
        ],
        subsections: [
          {
            title: "Run a 5-Minute Pre-Submission Sanity Check",
            body: "Before uploading to your university LMS, open the final PDF and verify: every team member's name and roll number is spelled right, all figures have axis labels, equations rendered cleanly, and the file size fits the LMS cap.",
          },
        ],
        tip: "Never delete raw `.csv` data files until after final grades are posted—if a TA asks to verify a calculation, having the original dataset in your group saves you.",
      },
      {
        id: "avoiding-last-minute-panic",
        heading: "Common Submission Mistakes to Catch Early",
        paragraphs: [
          "Double-check these frequent deductions before clicking submit:",
        ],
        bullets: [
          "Submitting `Draft_v2.docx` instead of `FINAL.pdf` because both files sat in the same Downloads folder.",
          "Broken relative image paths in `.html` or LaTeX bundles when zipped without the `images/` subfolder.",
          "Missing execution screenshots or sample test outputs required by grading rubrics.",
        ],
      },
      {
        id: "post-lab-wrap-up",
        heading: "Close the Loop Right After Submission",
        paragraphs: [
          "Once your team submits the final PDF to your university portal, delete intermediate `Draft_v1` and `Draft_v2` files from your Fiilez group while keeping the final submitted PDF and raw `.csv` data intact. Keeping only the verified deliverable makes it effortless to review lab concepts before your final practical exam.",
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
      "Practical environment tweaks to stop context switching, separate study files from noisy chat apps, and finish deep work sessions faster.",
    category: "Student Productivity & Study Resources",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Even a 10-second glance at a messaging app breaks concentration for minutes. Separating where you store study files from where you chat cuts study time dramatically.",
    sections: [
      {
        id: "hidden-cost-of-chat-file-hunting",
        heading: "Why Opening Chat Apps to Find Notes Ruins Focus",
        paragraphs: [
          "If your lecture PDFs live inside WhatsApp or Discord, every single study session begins by opening a social app. Before you even scroll up to find yesterday's notes, you see unread badges, campus memes, and side conversations.",
          "Moving your study materials into a dedicated file workspace like Fiilez removes that trigger completely: you open your course group, grab the exact PDF you need, and start working without wading through unrelated messages.",
        ],
      },
      {
        id: "four-practical-focus-habits",
        heading: "Four Low-Friction Habits for Deep Study Blocks",
        paragraphs: [
          "You do not need extreme digital minimalism—just remove the easiest distractions during 45-minute focus blocks:",
        ],
        subsections: [
          {
            title: "1. Pull All Session Files First, Then Mute Notifications",
            body: "Spend 60 seconds downloading or opening the 2–3 PDFs you need for the block, then switch your phone to Do Not Disturb and close messaging tabs.",
          },
          {
            title: "2. Use a Dedicated Browser Profile for Study",
            body: "Create a clean 'University' browser profile with bookmarks strictly for your LMS, Fiilez, and library databases—no logged-in social feeds or video recommendations in the new-tab bar.",
          },
          {
            title: "3. Work Full-Screen on One Document at a Time",
            body: "Split-screen between a PDF and a note editor (or full-screen PDF reader) prevents the constant micro-temptation of clicking other browser tabs.",
          },
          {
            title: "4. Batch File Uploads at the End of a Block",
            body: "Instead of uploading every screenshot the instant you take it, finish your 45-minute session and batch-upload your cleaned summary or lab files during your 5-minute break.",
          },
        ],
        tip: "If you catch yourself tab-switching every few minutes, set a 25-minute timer and challenge yourself to finish one problem set before checking any unread messages.",
      },
      {
        id: "measuring-real-focus",
        heading: "Protect Your First 20 Minutes of Study",
        paragraphs: [
          "The hardest part of any study session is the first 10 minutes before momentum kicks in. If you keep your study files organized inside Fiilez rather than buried in chat history, you eliminate the biggest excuse to check your phone at the start of a block—getting straight into problem solving with zero friction.",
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
      "Design scannable, high-density formula sheets for math, physics, and engineering exams—plus what to include and what to leave out.",
    category: "Student Productivity & Study Resources",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "A great formula sheet is not a miniature copy of the entire textbook—it is a precision map of conditions, units, edge cases, and decision rules.",
    sections: [
      {
        id: "what-makes-a-formula-sheet-useful",
        heading: "Why Cramming Every Word onto One Page Backfires",
        paragraphs: [
          "When professors allow a one-page cheat sheet, many students shrink 20 pages of slides into 5-point font. During a 90-minute exam, wasting three minutes squinting for one equation costs you precious problem-solving time.",
          "The best formula sheets leave breathing room, group formulas by problem type, and emphasize **when** an equation applies—not just the symbols.",
        ],
      },
      {
        id: "what-to-include",
        heading: "Four Things Every Technical Formula Sheet Needs",
        paragraphs: [
          "Whether you build your sheet in LaTeX, Word, or neat pen-and-paper scanned to PDF, include these four elements:",
        ],
        bullets: [
          "Exact assumptions and validity bounds (e.g., 'ideal gas only,' 'sorted array required,' or 'steady-state incompressible flow').",
          "Variable definitions with SI units so you never mix milliseconds with seconds or radians with degrees.",
          "A tiny worked 'anchor example' or sign-convention diagram next to tricky theorems.",
          "Common exam traps highlighted in a small box (e.g., 'Remember 0-indexed vs 1-indexed recurrence base case').",
        ],
      },
      {
        id: "build-it-progressively",
        heading: "Build Your Sheet Week by Week, Not Overnight",
        paragraphs: [
          "Add formulas right after finishing each weekly homework while the mistakes you made are still fresh. By finals week, your sheet is already battle-tested on real assignments.",
          "Sharing your group's clean formula PDF in Fiilez—clearly named like `EE204_Signals_FormulaSheet_v2.pdf`—gives everyone a crisp, printable reference they can review on mobile or desktop.",
        ],
        tip: "Test your formula sheet on two timed practice problems before the exam. If you hesitate for more than 10 seconds trying to locate a formula, reorganize that section with bolder headings.",
      },
      {
        id: "closed-book-vs-open-sheet",
        heading: "Even in Closed-Book Exams, Making the Sheet Is Half the Learning",
        paragraphs: [
          "Even if your professor does not allow reference sheets inside the exam hall, writing a strict one-page summary forces you to compress an entire unit into its essential relationships. Reviewing that single crisp page the morning of the exam activates your memory far faster than flipping through 120 lecture slides.",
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
