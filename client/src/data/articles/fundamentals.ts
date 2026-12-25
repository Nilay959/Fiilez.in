import { LearningArticle } from "./types";

export const FUNDAMENTALS_ARTICLES: LearningArticle[] = [
  {
    slug: "how-cloud-file-sharing-works-for-students",
    title: "How Cloud File Sharing Works for Academic Teams",
    description:
      "Understand how direct browser-to-object-storage uploads, metadata indexing, and short-lived presigned URLs make academic file sharing fast and reliable.",
    category: "File Sharing Fundamentals",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Modern cloud file sharing separates lightweight metadata from heavy file bytes so study groups can browse, upload, and preview documents without waiting on a single bottlenecked server.",
    docAnchor: "storage-behaviour",
    sections: [
      {
        id: "two-halves-of-cloud-sharing",
        heading: "Why Modern File Sharing Splits Metadata and File Bytes",
        paragraphs: [
          "Older web apps handled uploads by streaming your entire PDF or slide deck through the application backend before saving it to disk. When ten students uploaded 30 MB lab manuals before a deadline, that single backend server choked on memory and bandwidth.",
          "Modern cloud platforms like Fiilez split the job into two specialized layers. File bytes travel directly from your browser to Cloudflare R2 object storage using short-lived presigned URLs, while MongoDB Atlas stores lightweight metadata—the filename, MIME type, size, uploader, group ID, and timestamp.",
        ],
        subsections: [
          {
            title: "Direct Browser-to-R2 Transfers",
            body: "When you pick a file in Fiilez, the backend checks your authentication and group membership, creates a pending metadata record, and returns a time-limited presigned upload URL. Your browser then sends the file straight to Cloudflare R2 without routing megabytes through the API server.",
          },
          {
            title: "Completion Verification Before Visibility",
            body: "Once the transfer finishes, the client notifies `/api/files/upload/complete`, which verifies that the object actually exists in R2 with the exact expected byte size before marking the file ready for other group members.",
          },
        ],
      },
      {
        id: "single-put-vs-multipart",
        heading: "Single-Request Uploads vs. Multipart Uploads",
        paragraphs: [
          "Small lecture handouts and large project archives behave very differently over campus Wi-Fi. Sending a 2 MB PDF in one HTTP PUT request finishes in a second, whereas sending a 45 MB video or CAD bundle in one unbroken stream risks timing out if your laptop switches access points.",
          "Fiilez automatically chooses the right transfer strategy based on file size: files under 16 MB use a single direct PUT request, while files from 16 MB up to the 50 MB limit use multipart upload in 5 MB chunks (with up to 3 parts uploading concurrently). If one chunk hits a brief network blip, only that 5 MB piece retries.",
        ],
        tip: "You can queue multiple files at once in Fiilez's non-blocking upload panel—up to 3 files transfer concurrently while you keep browsing your groups.",
      },
      {
        id: "how-group-members-see-updates",
        heading: "How Previews, Thumbnails, and Downloads Stay Fast",
        paragraphs: [
          "Opening a group workspace with 40 files should not force your phone to download 40 full PDFs just to render the grid. Instead, Fiilez generates compact WebP thumbnails (up to 350 KB) and caches them locally in your browser's IndexedDB (`fs_thumbnail_cache_db`) for 24 hours.",
          "When you click a file to preview or download, Fiilez verifies that you are still an active member of that group and generates a short-lived presigned read URL. Even if someone copies that URL, it expires quickly and cannot be used indefinitely outside the group.",
        ],
      },
      {
        id: "common-misconceptions",
        heading: "Common Misconceptions About Cloud Study Workspaces",
        paragraphs: [
          "Understanding what happens behind the scenes prevents a lot of avoidable frustration during exam week:",
        ],
        bullets: [
          "Closing the tab mid-upload cancels the browser's active transfer—wait until the bottom-right upload panel shows a green checkmark before shutting your laptop.",
          "Deleting a file removes both the MongoDB record and the underlying R2 object (plus its thumbnail), so deleted drafts do not linger silently.",
          "Refreshing the page fetches the latest authoritative file list directly from MongoDB rather than relying on stale chat scrollback.",
        ],
      },
    ],
    relatedSlugs: [
      "sharing-large-files-reliably",
      "understanding-cloud-storage-and-file-access",
      "email-attachments-vs-dedicated-workspaces",
    ],
  },
  {
    slug: "sharing-large-files-reliably",
    title: "Sharing Large Files Reliably on Campus and Mobile Networks",
    description:
      "Practical ways to prepare, compress, and upload 16–50 MB presentations, lab datasets, and scanned packets without stalled transfers on campus Wi-Fi.",
    category: "File Sharing Fundamentals",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Large slide decks, high-resolution scans, and project bundles frequently fail on congested campus Wi-Fi unless you understand chunked uploads and basic file optimization.",
    docAnchor: "uploading-files",
    sections: [
      {
        id: "why-large-uploads-fail",
        heading: "Why Large Uploads Stall on Campus Wi-Fi",
        paragraphs: [
          "Campus networks look fast when loading a webpage, yet upload bandwidth is often a fraction of download speed—especially between classes when hundreds of students are syncing backups at once. Walking between buildings can also trigger brief Wi-Fi handoffs that drop long-running single connections.",
          "In addition, many students accidentally try to upload bloated files: a 12-slide PowerPoint with uncompressed 12-megapixel phone photos pasted inside can easily swell from 3 MB to 48 MB for zero extra visual quality.",
        ],
      },
      {
        id: "how-multipart-protects-large-transfers",
        heading: "How Multipart Transfers Protect 16–50 MB Files",
        paragraphs: [
          "Fiilez supports files up to 50 MB and automatically switches to multipart upload at 16 MB. Instead of pushing one fragile 40 MB request, your browser splits the file into 5 MB parts and uploads up to 3 parts in parallel directly to Cloudflare R2.",
          "If a momentary packet drop interrupts Part 4, the uploader retries only Part 4 rather than starting over from 0%. Once all parts succeed, R2 assembles the final object and the server verifies the exact byte count before publishing the file to your group.",
        ],
        subsections: [
          {
            title: "When to Split or Trim Before Uploading",
            body: "If your project folder includes `node_modules`, `.git` history, build artifacts (`dist/`, `target/`), or raw `.wav` recordings alongside source code, exclude those generated folders before zipping. A 90 MB project archive often shrinks to 4 MB once `node_modules` is left out.",
          },
          {
            title: "Compressing Heavy PDFs and Slide Decks",
            body: "In PowerPoint or Keynote, run 'Compress Pictures' (150 ppi for screen viewing) before exporting. For scanned handwritten notes, export at 150–200 DPI grayscale rather than 600 DPI full color.",
          },
        ],
      },
      {
        id: "comparison-table-habits",
        heading: "Quick Comparison: Bloated vs. Optimized Academic Files",
        paragraphs: [
          "Comparing typical unoptimized exports against quick 30-second cleanup shows why file prep saves everyone time:",
        ],
        bullets: [
          "20-page phone scan at full camera resolution: ~42 MB -> grayscale document scan at 150 DPI: ~4 MB.",
          "PowerPoint with uncropped PNG screenshots: ~38 MB -> compressed media + PDF export: ~3.5 MB.",
          "Full project zip including `node_modules`: ~85 MB (exceeds 50 MB limit) -> clean source zip with `package.json`: ~1.2 MB.",
        ],
        tip: "Keep your browser tab open until the bottom-right upload progress panel turns green, especially on mobile hotspots where background tabs may be suspended by the OS.",
      },
      {
        id: "checklist-for-deadlines",
        heading: "Pre-Deadline Upload Checklist",
        paragraphs: [
          "Before uploading a large deliverable right before a lab or presentation:",
        ],
        bullets: [
          "Confirm the file is 50 MB or smaller after removing build caches or compressing embedded photos.",
          "Test opening the exported PDF or archive locally so you do not upload a corrupted half-saved export.",
          "Use stable Wi-Fi rather than a moving campus shuttle whenever possible for 20+ MB files.",
        ],
      },
    ],
    relatedSlugs: [
      "common-file-sharing-problems-and-solutions",
      "best-practices-lecture-notes-and-pdfs",
      "choosing-appropriate-document-formats",
    ],
  },
  {
    slug: "choosing-appropriate-document-formats",
    title: "Choosing Appropriate Document Formats for Coursework",
    description:
      "When to share PDF, DOCX, PPTX, Markdown, CSV, or ZIP archives so classmates can preview notes instantly without broken fonts or missing assets.",
    category: "File Sharing Fundamentals",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Picking the right file format decides whether classmates can open your notes in two seconds on any device or spend ten minutes fighting broken equations and missing fonts.",
    docAnchor: "supported-formats",
    sections: [
      {
        id: "reading-vs-editing-rule",
        heading: "The Core Rule: Share Read-Ready Formats vs. Editable Formats Deliberately",
        paragraphs: [
          "Most formatting headaches in college groups happen because someone shares an editable working format (`.docx` or `.pptx`) when classmates only need to read it—or shares a flattened `.pdf` when teammates still need to edit tables and slide text.",
          "Decide before exporting whether the group needs to **read and study** the file or **co-edit and compile** it. That single decision tells you which extension to upload.",
        ],
      },
      {
        id: "format-breakdown",
        heading: "When to Use Each Common Academic Format",
        paragraphs: [
          "Every major format has a clear strength in university coursework:",
        ],
        subsections: [
          {
            title: "PDF (.pdf) — Best for Final Notes, Readings, and Submissions",
            body: "PDF locks fonts, mathematical equations, margins, and diagrams in place across Windows, macOS, Linux, iOS, and Android. Use PDF for lecture summaries, lab reports, formula sheets, and final slide handouts so nothing shifts on someone else's screen.",
          },
          {
            title: "Word & Docs (.docx) — Best for Active Co-Writing",
            body: "Share `.docx` when teammates still need to add sections, revise paragraphs, or leave inline edits on a group report. Once the draft is locked, export a final `.pdf` for clean distribution.",
          },
          {
            title: "Presentations (.pptx) — Best for Live Slide Editing",
            body: "Use `.pptx` while building a team presentation so members can adjust speaker notes, animations, and charts. For exam revision afterward, exporting the deck as PDF makes it far faster to preview on phones.",
          },
          {
            title: "Images (.png, .jpg, .webp) and Plain Text (.txt, .md, .csv)",
            body: "Use `.png` or `.webp` for crisp diagrams, circuit schematics, and screenshots; use `.jpg` for photos; and use `.csv` or `.md` for lightweight tabular datasets and README instructions.",
          },
        ],
      },
      {
        id: "avoiding-broken-layouts",
        heading: "Common Format Mistakes in Student Groups",
        paragraphs: [
          "Watch out for these three recurring pitfalls when sharing technical coursework:",
        ],
        bullets: [
          "Uploading proprietary `.pages` or `.key` files from macOS to a mixed Windows/Linux class group—export to `.pdf` or `.docx`/`.pptx` first.",
          "Sharing raw screenshots of multi-page code instead of `.txt`, `.md`, or a small `.zip` archive so classmates cannot copy or test snippets.",
          "Leaving custom fonts unembedded in `.pptx` decks, causing equations and bullets to wrap awkwardly on another laptop.",
        ],
        tip: "If you want instant in-browser previewing across every phone and laptop in your group, `.pdf` and `.png`/`.webp` are the most reliable formats.",
      },
      {
        id: "quick-format-decision-guide",
        heading: "Quick Format Decision Guide",
        paragraphs: [
          "Still unsure which format to pick? If teammates need to edit text or formulas, upload `.docx` or `.pptx` during drafting; the moment the content is ready for studying, grading, or mobile preview, export a clean `.pdf` so every classmate sees identical pagination and typography.",
        ],
      },
    ],
    relatedSlugs: [
      "best-practices-lecture-notes-and-pdfs",
      "how-cloud-file-sharing-works-for-students",
      "making-pdfs-readable-for-humans-and-tools",
    ],
  },
  {
    slug: "understanding-cloud-storage-and-file-access",
    title: "Understanding Cloud Storage, Metadata, and File Access",
    description:
      "Learn how object storage keys, database metadata records, and permission checks work together to keep group files fast, private, and consistent.",
    category: "File Sharing Fundamentals",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Behind every file card in your group workspace is a clear separation between where raw bytes live and how permissions, names, and group memberships are checked.",
    docAnchor: "storage-behaviour",
    sections: [
      {
        id: "object-storage-vs-database",
        heading: "Object Storage vs. Database Metadata",
        paragraphs: [
          "When you upload `DBMS_Midterm_Notes.pdf`, the file itself is not stuffed inside a database table. Heavy binary bytes belong in object storage (Cloudflare R2), which is engineered to stream megabytes efficiently across global edge networks.",
          "Meanwhile, MongoDB Atlas stores the structured record describing that file: its display name, byte size, MIME type, uploader user ID, target group ID, upload status (`pending`, `uploading`, or `ready`), and unique object key. Keeping those two layers synchronized is what makes listings fast and clean.",
        ],
      },
      {
        id: "why-upload-status-matters",
        heading: "Why Pending Uploads Stay Hidden Until Verified",
        paragraphs: [
          "Have you ever seen a broken file entry in a chat app when someone's upload cut out halfway through? To prevent half-uploaded or missing files from cluttering your group, Fiilez tracks upload lifecycle states explicitly.",
          "A new record starts as pending while your browser sends bytes directly to R2. Only after `/api/files/upload/complete` confirms the object exists in R2 with the exact expected byte size does its status flip to `ready`, making it visible to the rest of the group.",
        ],
        subsections: [
          {
            title: "Immediate Cleanup on Deletion",
            body: "When an authorized uploader or group admin deletes a file, Fiilez removes the MongoDB metadata record alongside the R2 object and any cached thumbnail derivative—so deleted files do not leave orphaned storage clutter behind.",
          },
          {
            title: "Client-Side Thumbnail Caching Without Stale Lists",
            body: "File lists always come fresh from MongoDB when you load or refresh a group, while small WebP preview thumbnails are cached locally in IndexedDB (`fs_thumbnail_cache_db`) for 24 hours to keep scrolling instant.",
          },
        ],
      },
      {
        id: "access-control-on-every-request",
        heading: "How Permission Checks Protect Every File Read",
        paragraphs: [
          "Every group in Fiilez is isolated by server-side `GroupMember` records. Before issuing a short-lived presigned preview or download URL, the backend verifies both your JWT session (including `tokenVersion`) and your active membership in that file's group.",
          "If a member leaves or is removed by an admin, their `GroupMember` record is deleted immediately—so any attempt to open or download files from that group fails right away on the next request.",
        ],
        tip: "Never share raw temporary download links copied from your browser network bar—they expire quickly and are meant strictly for your authenticated session.",
      },
      {
        id: "keeping-metadata-and-storage-consistent",
        heading: "Why Consistency Beats Manual File Links",
        paragraphs: [
          "Because MongoDB remains the authoritative index of every group's files and R2 holds the verified objects, refreshing your browser always shows the true current state of your group—no ghost files from aborted uploads, and no broken links left behind after a file is deleted.",
        ],
      },
    ],
    relatedSlugs: [
      "how-cloud-file-sharing-works-for-students",
      "securing-shared-academic-files",
      "common-file-sharing-problems-and-solutions",
    ],
  },
  {
    slug: "common-file-sharing-problems-and-solutions",
    title: "Common File-Sharing Problems and Their Solutions",
    description:
      "Diagnose and fix everyday upload failures, missing group files, broken previews, and expired invite links in student workspaces.",
    category: "File Sharing Fundamentals",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "When an upload stalls right before a lab or a classmate cannot open a shared file, knowing the exact cause lets you resolve it in seconds instead of re-uploading blindly.",
    docAnchor: "troubleshooting",
    sections: [
      {
        id: "upload-rejected-or-stalled",
        heading: "1. Upload Rejected Immediately or Stalled Mid-Way",
        paragraphs: [
          "If an upload fails before reaching 100%, check two things first: file size and network stability. Fiilez enforces a 50 MB per-file maximum; a 54 MB zip archive or raw video will be rejected on initialization.",
          "If the file is under 50 MB (especially 16–50 MB where multipart chunks are used) and stalls on campus Wi-Fi, avoid closing the browser tab. Check whether your device switched Wi-Fi networks or entered sleep mode, then use the Retry action in the upload progress panel.",
        ],
      },
      {
        id: "file-uploaded-but-classmate-cannot-see-it",
        heading: "2. A Classmate Says They Cannot See Your Uploaded File",
        paragraphs: [
          "When you upload a file and a friend says it is missing on their screen, one of three simple things is usually happening:",
        ],
        bullets: [
          "They are looking at a different group (for example, `CS301 Lab` instead of `CS301 Theory`) or haven't refreshed their browser view yet.",
          "Your upload is still finishing in the bottom-right queue—files appear to other members only after completion verification succeeds.",
          "They are signed into a second account (such as a personal Gmail instead of their university email) that is not a member of the group.",
        ],
      },
      {
        id: "preview-unavailable-or-blank",
        heading: "3. In-Browser Preview Fails While Download Works",
        paragraphs: [
          "Browsers natively render PDFs, PNGs, JPGs, and WebP images directly inside the preview modal. Proprietary formats, corrupted PDF exports, or large `.zip` archives cannot always be rendered inline by a browser engine.",
          "When an inline preview looks blank, download the file locally first to confirm the export itself wasn't corrupted before re-uploading a clean PDF.",
        ],
        tip: "If a PDF shows blank pages in preview, re-export it from your editor with standard fonts embedded instead of saving an encrypted or password-locked PDF.",
      },
      {
        id: "invite-link-expired-or-access-denied",
        heading: "4. Invite Link Says Invalid or Group Access Denied",
        paragraphs: [
          "Group admins can regenerate or revoke invitation links at any time. If an old link from last month stops working, ask the group admin to copy the current link from the Group Info drawer.",
          "Similarly, if you see an access-denied message on a group you used to open, verify that you are signed into the right email account and confirm with the admin that you were not removed during a semester cleanup.",
        ],
      },
      {
        id: "when-to-report-a-bug",
        heading: "When to Refresh vs. Report an Issue",
        paragraphs: [
          "If a group list looks stale after switching devices, perform a quick browser refresh to pull the latest metadata from MongoDB. If an upload under 50 MB repeatedly fails on a stable connection, note the file type and size and submit a bug report through the in-app Feedback form so it can be investigated cleanly.",
        ],
      },
    ],
    relatedSlugs: [
      "sharing-large-files-reliably",
      "managing-group-permissions-and-invitations",
      "account-recovery-and-otp-troubleshooting",
    ],
  },
  {
    slug: "email-attachments-vs-dedicated-workspaces",
    title: "Email Attachments vs. Dedicated Study Workspaces",
    description:
      "Compare email threads, chat groups, and dedicated academic workspaces for organizing course notes, large files, and team deliverables.",
    category: "File Sharing Fundamentals",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Email and messaging apps are built for short conversations, not semester-long file libraries. Dedicated group workspaces eliminate attachment limits and buried threads.",
    docAnchor: "getting-started",
    sections: [
      {
        id: "why-email-and-chat-break-down",
        heading: "Why Email Attachments and Chat Threads Break Down Mid-Semester",
        paragraphs: [
          "Sending a 3 MB syllabus by email in Week 1 feels effortless. By Week 8, however, your course has 15 lecture PDFs, 6 lab handouts, 4 corrected answer keys, and 12 teammates replying to different threads.",
          "Email servers typically cap attachments around 20–25 MB (and shrink even smaller after base64 encoding overhead), split updates across `Re: Re: Lab 4` chains, and lock out anyone who joined the project late because they were not CC'd on earlier messages.",
        ],
      },
      {
        id: "side-by-side-comparison",
        heading: "Email Threads vs. Chat Apps vs. Dedicated Workspaces",
        paragraphs: [
          "Each tool has a place in college life—the key is not forcing chat or email to act as your file repository:",
        ],
        subsections: [
          {
            title: "Email Attachments",
            body: "Best for formal one-off submissions to a professor or external advisor. Poor for ongoing group study because latecomers miss older threads, versions fork across reply chains, and files cannot be updated cleanly in place.",
          },
          {
            title: "Messaging Apps (WhatsApp / Discord / Telegram)",
            body: "Great for quick coordination ('Room changed to B-204!'). Poor as a study archive because lecture PDFs get buried under 300 memes, images are often compressed aggressively, and finding Unit 2 notes before finals takes endless scrolling.",
          },
          {
            title: "Dedicated Group Workspaces (Fiilez)",
            body: "Built specifically as a structured file library per course or team. Every member sees the exact same clean list, new joiners get instant access to existing group files, uploads support up to 50 MB directly to cloud storage, and deleting outdated drafts keeps the library tidy for everyone.",
          },
        ],
      },
      {
        id: "best-combined-workflow",
        heading: "How to Combine Chat and Workspaces Effectively",
        paragraphs: [
          "You do not need to abandon your class WhatsApp or Discord server—just separate **discussion** from **storage**. Keep quick announcements and questions in chat, and keep every PDF, slide deck, and lab resource inside your Fiilez course group.",
          "Whenever someone uploads new revision notes to the group, drop one short message in chat: 'Uploaded Week 6 OS notes to Fiilez.' Everyone gets notified without flooding phones with duplicate downloads.",
        ],
        tip: "When a new classmate joins your study group mid-semester, sharing one Fiilez invite link gives them every past unit's notes immediately—no forwarding 40 old chat attachments one by one.",
      },
      {
        id: "migrating-mid-semester",
        heading: "Switching From Chat Threads Mid-Semester Takes Five Minutes",
        paragraphs: [
          "You do not have to wait for a new semester to clean up a messy class chat. Create one Fiilez group for the course, upload the last three weeks' key PDFs with clear names, and share the single invite link in your chat—from that day forward, every new resource stays organized in one place.",
        ],
      },
    ],
    relatedSlugs: [
      "how-cloud-file-sharing-works-for-students",
      "avoiding-duplicate-files-and-version-confusion",
      "create-and-manage-online-study-groups",
    ],
  },
];
