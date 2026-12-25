import { LearningArticle } from "./types";

export const COLLABORATION_ARTICLES: LearningArticle[] = [
  {
    slug: "create-and-manage-online-study-groups",
    title: "How to Create and Manage Online Study Groups",
    description:
      "Set up focused course groups, onboard classmates with clean invitation links, establish upload norms, and keep shared workspaces organized all semester.",
    category: "Collaboration & Group Work",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "A well-run online study group feels calm and predictable: every member knows where files belong, what naming convention to use, and how access is managed.",
    docAnchor: "creating-groups",
    sections: [
      {
        id: "one-group-per-course-or-team",
        heading: "Start With Clear Group Boundaries",
        paragraphs: [
          "The most common mistake when creating study groups is tossing every subject from an entire semester into one giant 'Sem 4 Stuff' space. Within three weeks, Calculus problem sets are mixed with Database slides and Operating Systems lab manuals.",
          "Instead, create one Fiilez group per course or project team—for example, `CS301 Operating Systems` or `Capstone Team 04`. Focused groups keep file lists short, make searching effortless, and let students leave an elective group cleanly if they drop the course.",
          "Clear boundaries also protect privacy: your 4-person lab team does not need 60 classmates scrolling through your ungraded project drafts, and your 60-person lecture group does not need lab-specific hardware logs.",
        ],
      },
      {
        id: "launching-the-group-cleanly",
        heading: "Step-by-Step Setup in the First Week",
        paragraphs: [
          "Spend five minutes during Week 1 getting the structure right so the rest of the semester runs on autopilot:",
        ],
        subsections: [
          {
            title: "1. Seed the Group Before Inviting Everyone",
            body: "Upload the course syllabus and Week 1 lecture slides before sharing the invite link. When classmates join and immediately see two properly named PDFs (`00_Syllabus.pdf`, `W01_L01_Intro.pdf`), they naturally follow that naming pattern.",
          },
          {
            title: "2. Share the Group Invite Link or Code",
            body: "Open the Group Info drawer, copy the invite link (or permanent group code), and post it in your verified class section channel. Classmates can preview the group name and join in one click after signing in.",
          },
          {
            title: "3. Agree on Two Lightweight House Rules",
            body: "Keep rules short enough that everyone remembers them: (a) prefix files with unit or week numbers, and (b) delete superseded `Draft_v1` uploads once the final clean PDF is posted.",
          },
          {
            title: "4. Designate 1–2 Co-Maintainers for Large Courses",
            body: "In a 40-student course group, having one backup person checking for duplicates or unlabeled scans keeps the workspace tidy even during busy lab weeks.",
          },
        ],
        tip: "If your course has both a 120-student lecture and a 4-person lab team, keep two separate groups: one for general lecture notes and a private one for your lab team's working drafts.",
      },
      {
        id: "mid-semester-maintenance",
        heading: "Keeping the Group Healthy Mid-Semester",
        paragraphs: [
          "Every few weeks, a group admin should scan for duplicate uploads (`Notes (1).pdf`), unlabeled phone photos (`IMG_20261012.jpg`), or members who dropped the class. Keeping the workspace clean takes two minutes and keeps everyone trusting the group as their primary study source.",
          "At the end of the term, let members export any key summaries they want to keep, and regenerate or revoke the invite link if the group is meant to stay archived.",
        ],
      },
    ],
    relatedSlugs: [
      "sharing-academic-resources-with-classmates",
      "managing-group-permissions-and-invitations",
      "building-a-collaborative-study-resource-library",
    ],
  },
  {
    slug: "sharing-academic-resources-with-classmates",
    title: "Sharing Academic Resources with Classmates Responsibly",
    description:
      "How to contribute high-signal study notes, credit original authors, respect course policies, and keep group libraries helpful for everyone.",
    category: "Collaboration & Group Work",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Great study groups thrive on reciprocity and trust—sharing accurate, well-formatted resources while respecting classmates' effort and university rules.",
    docAnchor: "inviting-members",
    sections: [
      {
        id: "high-signal-contributions",
        heading: "Quality Over Quantity: What Makes a Resource Worth Sharing",
        paragraphs: [
          "Uploading 15 blurry, uncropped photos of a textbook page adds noise rather than value. One crisp, properly rotated PDF with a descriptive filename helps 30 classmates in seconds.",
          "Before uploading to a shared group, ask yourself: 'If I opened this file two days before the exam, would I immediately know what topic it covers and be able to read every line?'",
        ],
        bullets: [
          "Merge multi-page whiteboard or notebook scans into a single ordered PDF.",
          "Include the lecture date, unit number, and topic in the filename.",
          "Double-check that your own personal roll number or private comments are removed if not needed.",
          "Briefly review AI-assisted or peer-compiled summaries against lecture slides before posting.",
        ],
      },
      {
        id: "giving-credit-and-avoiding-freeloader-burnout",
        heading: "Crediting Authors and Avoiding Burnout",
        paragraphs: [
          "In many batches, two conscientious students end up doing 90% of the note-taking while 40 people silently download. Left unchecked, those contributors burn out and stop sharing before finals.",
          "Keep attribution visible—leave the author's name on the cover header or acknowledge them in group chat—and split work across topics or weeks so nobody carries the entire course alone.",
        ],
        subsections: [
          {
            title: "Separate Shared Study Guides From Solo Submissions",
            body: "Share concept explanations, formula sheets, and approved past-paper walkthroughs freely. Never upload your completed individual graded homework before the deadline—it puts both you and anyone who downloads it at risk under academic integrity rules.",
          },
          {
            title: "Respect Textbook and Publisher Boundaries",
            body: "Avoid uploading full scanned commercial textbooks or paid test banks. Share your own original unit summaries and point classmates to the university library's licensed copy instead.",
          },
        ],
        tip: "If you spot a mistake in a classmate's shared formula sheet, message them politely and upload a clearly labeled corrected version (e.g., `Unit3_Formulas_v2_Fixed.pdf`) rather than silently leaving an error in the group.",
      },
      {
        id: "reciprocity-in-practice",
        heading: "Small Ways Every Student Can Contribute",
        paragraphs: [
          "You do not have to write a 20-page textbook summary to help your group. Writing 10 clean practice questions for Unit 2, scanning one missed lab board derivation cleanly, or organizing an exam-week syllabus checklist are all high-value contributions that keep the whole group balanced.",
        ],
      },
    ],
    relatedSlugs: [
      "create-and-manage-online-study-groups",
      "copyright-and-academic-integrity-when-sharing-notes",
      "managing-group-permissions-and-invitations",
    ],
  },
  {
    slug: "building-a-collaborative-study-resource-library",
    title: "Building a Collaborative Study Resource Library for Your Batch",
    description:
      "Turn one-off file dumps into a curated, semester-long academic library with consistent naming, unit coverage, and clean curation.",
    category: "Collaboration & Group Work",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "A batch resource library outlives a single midterm when a few student curators organize core syllabi, unit notes, lab guides, and practice sets cleanly.",
    sections: [
      {
        id: "library-vs-dump",
        heading: "The Difference Between a File Dump and a Resource Library",
        paragraphs: [
          "A file dump is what happens when 30 people upload randomly named PDFs (`scan1.pdf`, `doc2.pdf`, `final_notes_NEW.pdf`) all term. Nobody trusts what is current, so students still waste hours asking for files in chat.",
          "A collaborative resource library uses simple, predictable structure: every file has a clear prefix, duplicates are pruned promptly, and gaps in unit coverage are easy to spot at a glance.",
        ],
      },
      {
        id: "curation-blueprint",
        heading: "A Simple Blueprint Any Class Can Maintain",
        paragraphs: [
          "Assign 2–3 volunteer curators per subject group and follow a consistent prefix scheme:",
        ],
        bullets: [
          "`00_Syllabus_&_Schedule.pdf` — Official course outline, textbook chapters, and grading weights.",
          "`U1_` through `U5_` — Unit-level lecture notes and clean topic summaries (`U2_Normalization_Notes.pdf`).",
          "`Lab01_` through `Lab10_` — Starter manuals, sample inputs, and reference guides.",
          "`Prep_` — Formula sheets, mock quizzes, and curated practice question banks (`Prep_Midterm_Questions.pdf`).",
        ],
        subsections: [
          {
            title: "Audit Coverage Two Weeks Before Midterms",
            body: "Curators spend five minutes checking whether any unit is missing clean notes. If Unit 4 is empty, someone from the group volunteers to upload their summary before crunch week begins.",
          },
          {
            title: "Archive Outdated Revisions",
            body: "When an updated syllabus or corrected formula sheet arrives, remove the old version immediately so classmates never accidentally study outdated exam weights.",
          },
          {
            title: "Keep File Sizes Mobile-Friendly",
            body: "Exporting compressed PDFs under 10 MB ensures classmates on campus Wi-Fi or cellular data can open any library document without stalling, while Fiilez's 350 KB WebP thumbnails load previews rapidly.",
          },
        ],
        tip: "Keep file sizes lean (well below Fiilez's 50 MB limit—ideally under 10 MB for PDFs) so classmates on mobile data can preview and download any library file in seconds.",
      },
      {
        id: "passing-the-torch",
        heading: "Handing Off a Clean Library to Next Year's Batch",
        paragraphs: [
          "If your department or club maintains long-lived study groups for core subjects, review the library once a year to remove copyrighted materials, keep only original student-written guides and official open syllabi, and update any changed course codes.",
        ],
      },
    ],
    relatedSlugs: [
      "organizing-college-study-materials",
      "create-and-manage-online-study-groups",
      "avoiding-duplicate-files-and-version-confusion",
    ],
  },
  {
    slug: "managing-group-permissions-and-invitations",
    title: "Managing Group Permissions, Invite Links, and Member Access",
    description:
      "How Fiilez group admins control membership with invite links, link regeneration, invite revocation, and immediate member removal.",
    category: "Collaboration & Group Work",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Knowing when to share, regenerate, or revoke an invite link—and how member removal behaves—keeps your study groups private and clutter-free.",
    docAnchor: "managing-membership",
    sections: [
      {
        id: "admin-vs-member-roles",
        heading: "Group Admins vs. Regular Members",
        paragraphs: [
          "Every Fiilez group distinguishes between the group administrator(s) who manage access and regular members who collaborate inside the space. Regular members can view, upload, preview, and download group files, or leave the group whenever a course ends.",
          "Group admins carry extra controls in the Group Info drawer: copying or sharing the group invite link, regenerating a fresh invite code, revoking an active invite link completely, and removing members who no longer belong in the workspace.",
        ],
      },
      {
        id: "invite-link-lifecycle",
        heading: "When to Share, Regenerate, or Revoke an Invite Link",
        paragraphs: [
          "Your invite strategy should match how private the group is:",
        ],
        subsections: [
          {
            title: "Share Link Normally During Onboarding",
            body: "During the first week of class, share the group invitation URL directly with your teammates or section. Anyone opening the link sees a clean group preview before confirming they want to join.",
          },
          {
            title: "Regenerate Link After Unexpected Joins or Leaks",
            body: "If an invite link meant for a 4-person capstone team gets forwarded into a public batch chat, click Regenerate Link immediately. The old URL stops working right away while current members stay unaffected.",
          },
          {
            title: "Revoke Link Once a Team Is Locked",
            body: "For closed lab teams or research groups where all members have already joined, revoking the invitation link ensures nobody else can join until an admin explicitly creates a new invite later.",
          },
        ],
      },
      {
        id: "immediate-member-removal",
        heading: "How Member Removal Works Behind the Scenes",
        paragraphs: [
          "In some poorly built apps, a removed member can still refresh an open tab and keep reading files until their login cookie expires. Fiilez enforces membership on every group and file request: removing a member deletes their `GroupMember` record immediately.",
          "On their very next refresh or API request, the removed group disappears from their dashboard and any attempt to fetch previews or presigned download URLs for that group is denied.",
        ],
        tip: "At the end of a semester, remove graduated or inactive members from ongoing club or lab groups before uploading new term materials.",
      },
      {
        id: "common-permission-questions",
        heading: "Common Access Control Questions",
        paragraphs: [
          "Students frequently ask two things when managing a group: first, does regenerating an invite link kick out existing members? No—only future join attempts using the old URL are blocked. Second, if a member leaves on their own, can they rejoin? Only if they still have an active, unrevoked invite link or code.",
        ],
      },
    ],
    relatedSlugs: [
      "create-and-manage-online-study-groups",
      "securing-shared-academic-files",
      "protecting-personal-information-when-sharing-files",
    ],
  },
  {
    slug: "collaborating-on-capstone-and-research-projects",
    title: "Collaborating on Capstone, Thesis, and Research Projects",
    description:
      "Coordinate multi-month engineering capstones and research papers across code, literature PDFs, datasets, and presentation decks without losing files.",
    category: "Collaboration & Group Work",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Long-term capstone and thesis teams juggle literature PDFs, experiment logs, figures, and draft chapters for months. Clear file conventions prevent costly rework.",
    sections: [
      {
        id: "why-capstones-get-messy",
        heading: "Why Multi-Month Projects Outgrow Ad-Hoc Sharing",
        paragraphs: [
          "A single-week lab report has four or five files. A two-semester capstone or research project accumulates 25 cited papers, survey CSVs, architecture diagrams, demo slides, supervisor feedback PDFs, and weekly draft chapters.",
          "Without a shared source of truth, teammates accidentally cite an outdated dataset, overwrite someone else's figure, or waste the night before the viva hunting for the latest slide deck.",
        ],
      },
      {
        id: "capstone-file-conventions",
        heading: "Structuring Your Capstone Workspace",
        paragraphs: [
          "Pair Git (for source code) with a dedicated Fiilez capstone group (for papers, datasets, reports, and slides). Use four clear prefixes so every artifact sits in plain sight:",
        ],
        bullets: [
          "`Lit_` for key reference papers (`Lit_2025_Transformer_Compression.pdf`).",
          "`Data_` for frozen experiment inputs and benchmark outputs (`Data_Run03_Accuracy.csv`).",
          "`Fig_` for high-resolution architecture diagrams and charts (`Fig_System_Architecture_v2.png`).",
          "`Report_` and `Slides_` with ISO dates or version tags (`Report_MidReview_2026-10-14_v2.docx`).",
        ],
        subsections: [
          {
            title: "Freeze Milestone Snapshots",
            body: "After every major review—Proposal, Mid-Term Demo, and Final Defense—upload one locked PDF snapshot (`Milestone_MidDemo_Submitted.pdf`) and delete intermediate `Draft_test` clutter so your final submission archive stays crystal clear.",
          },
          {
            title: "Keep Literature Notes Linked to Exact PDFs",
            body: "When summarizing 15 IEEE or ACM papers for your literature survey, match the summary filename to the paper (`Lit_04_ResNet_Notes.pdf` alongside `Lit_04_ResNet.pdf`) so any teammate checking a citation finds the original source instantly.",
          },
        ],
        tip: "Keep raw source code in GitHub/GitLab rather than zipping `.git` and `node_modules` repeatedly; use your Fiilez group for heavy PDFs, slide decks, datasets, and supervisor-ready deliverables up to 50 MB.",
      },
      {
        id: "supervisor-review-workflow",
        heading: "Preparing Clean Review Packets for Faculty Advisors",
        paragraphs: [
          "Before weekly advisor meetings, bundle your latest figures and progress summary into one crisp PDF (`Review_W08_Progress.pdf`) rather than emailing six separate attachments. Advisors appreciate clear formatting, and your team builds a chronological record of every decision made across the project.",
        ],
      },
    ],
    relatedSlugs: [
      "avoiding-duplicate-files-and-version-confusion",
      "managing-assignment-deadlines-and-lab-reports",
      "managing-digital-academic-resources",
    ],
  },
  {
    slug: "onboarding-new-classmates-to-a-study-group",
    title: "Onboarding New Classmates Mid-Semester Without Confusion",
    description:
      "Bring late-enrolling students or new lab partners up to speed in five minutes using clean group libraries, starter files, and clear invite flows.",
    category: "Collaboration & Group Work",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Add-drop periods and mid-semester lab reshuffles happen every term. A tidy group workspace lets a new classmate catch up in minutes instead of begging for 30 old files.",
    sections: [
      {
        id: "the-late-joiner-problem",
        heading: "Why Chat Groups Fail Late Joiners",
        paragraphs: [
          "Anyone who has switched sections during add-drop week knows the pain: you join a class chat on Day 12, and every syllabus, lab manual, and Week 1–2 note packet was posted before you arrived. You either scroll through 800 messages or awkwardly ask classmates to re-upload everything.",
          "Meanwhile, existing members hesitate to spam the chat again with 10 old PDFs, leaving the new student scrambling right before the first quiz.",
        ],
      },
      {
        id: "five-minute-onboarding-checklist",
        heading: "A Five-Minute Onboarding Flow in Fiilez",
        paragraphs: [
          "Because Fiilez groups act as persistent shared libraries, new members immediately see every existing file the moment they join. Make onboarding seamless with four quick habits:",
        ],
        bullets: [
          "Pin or prefix essentials with `00_` (`00_Syllabus.pdf`, `00_Lab_Setup_Guide.pdf`) so they stand out right away.",
          "Send the single group invitation link instead of attaching five separate PDFs in a DM.",
          "Point the new member to the latest summary or peer-note packet for missed weeks.",
          "Share your group's simple filename rule (`W##_Topic.pdf`) so their first upload fits right in.",
        ],
        subsections: [
          {
            title: "Handling Section Transfers Cleanly",
            body: "If a student switches out of your section, encourage them to use Leave Group (or have an admin remove them) so their dashboard stays focused on their actual enrolled courses.",
          },
          {
            title: "Checking Signed-In Email During Invite Redirects",
            body: "If a classmate opens an invite link while logged out, Fiilez prompts them to sign in or register (including the 6-digit email OTP step for new accounts) and automatically brings them right back to the group preview to finish joining.",
          },
        ],
        tip: "If a brand-new user has never used Fiilez before, remind them to complete the 6-digit email OTP verification step right after clicking the invite link—they will be routed straight back to join the group automatically.",
      },
      {
        id: "onboarding-new-lab-partners",
        heading: "Onboarding a New Lab or Project Teammate",
        paragraphs: [
          "When lab partners are reassigned mid-term, give the incoming partner a 2-minute tour of your group's naming prefixes (`Data_`, `Report_v##`, `Fig_`) and delete any obsolete scratch files so they know immediately which version is active.",
        ],
      },
    ],
    relatedSlugs: [
      "create-and-manage-online-study-groups",
      "building-a-collaborative-study-resource-library",
      "organizing-college-study-materials",
    ],
  },
];
