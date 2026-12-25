import { LearningArticle } from "./types";

export const FUNDAMENTALS_ARTICLES: LearningArticle[] = [
  {
    slug: "how-cloud-file-sharing-works-for-students",
    title: "How Cloud File Sharing Works for Academic Teams",
    description:
      "Understand the difference between messaging attachments, public link drives, and private group-based object storage for college coursework.",
    category: "File Sharing Fundamentals",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Sending documents through chat threads feels fast in the moment, but it creates duplicates, broken histories, and privacy headaches. Here is how modern cloud file sharing works under the hood and why group-scoped storage is built differently.",
    docAnchor: "storage-behaviour",
    sections: [
      {
        id: "why-attachments-fail",
        heading: "Why Messaging Attachments Break Down Over a Semester",
        paragraphs: [
          "Most students first share lecture PDFs and lab sheets in group chats. That works for a single handout, yet within three weeks the same file is re-uploaded four times because newcomers cannot scroll back past hundreds of messages.",
          "Chat platforms also compress images aggressively and store files inside conversation streams rather than structured directories. When exam week arrives, finding Unit 3 slides requires searching fragmented chat logs instead of opening a single subject library.",
        ],
      },
      {
        id: "three-models",
        heading: "Three Common Ways Files Are Shared Online",
        paragraphs: [
          "Not all cloud sharing tools solve the same problem. Choosing the right model depends on whether you need one-off transfer, open publishing, or controlled cohort collaboration.",
        ],
        subsections: [
          {
            title: "1. Public Anyone-With-the-Link Drives",
            body: "Open sharing links are convenient for public handouts, but if a link leaks outside your class, anyone who receives it can forward or download private project work without authentication.",
          },
          {
            title: "2. Ephemeral Link Transfer Tools",
            body: "Temporary transfer sites delete files after a few days. They are helpful for sending a one-time video, but unusable for a 16-week course archive.",
          },
          {
            title: "3. Group-Scoped Private Object Storage",
            body: "Platforms like Fiilez store files in private cloud object storage (Cloudflare R2) and check your authenticated group membership on every preview or download request before issuing a short-lived signed URL.",
          },
        ],
      },
      {
        id: "direct-uploads",
        heading: "Direct-to-Storage Uploads vs. Server Proxies",
        paragraphs: [
          "In older web apps, your browser uploaded the entire file to an application server, which then forwarded it to cloud storage—doubling transfer time and causing timeouts on slow campus networks.",
          "Modern direct-to-storage architecture requests a short-lived signed upload URL after verifying your permissions, then streams bytes straight from your browser to object storage. Files under 16 MB upload in a single PUT request, while files from 16 MB up to 50 MB split into 5 MB multipart chunks automatically.",
        ],
        tip: "If your campus Wi-Fi drops mid-transfer on a larger file, multipart uploads let you retry cleanly without starting from zero.",
      },
    ],
    faqs: [
      {
        q: "Are files in Fiilez public on the internet?",
        a: "No. Objects are stored in a private Cloudflare R2 bucket and are only accessible via authenticated API checks and time-limited presigned URLs.",
      },
      {
        q: "Why do download links expire after a while?",
        a: "Short-lived presigned URLs ensure that even if a URL is copied from browser history later, it cannot be reused indefinitely outside an active authenticated session.",
      },
    ],
    relatedSlugs: [
      "sharing-large-files-reliably",
      "understanding-cloud-storage-and-file-access",
      "common-file-sharing-problems-and-solutions",
    ],
  },
  {
    slug: "sharing-large-files-reliably",
    title: "Sharing Large Files Reliably on Campus and Mobile Networks",
    description:
      "Practical steps for preparing, compressing, and uploading large slide decks, scanned textbooks, and project archives up to 50 MB without failed transfers.",
    category: "File Sharing Fundamentals",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Large PowerPoint decks with embedded media or high-DPI PDF scans frequently stall on hostel Wi-Fi or mobile data. Learn how multipart transfers work and how to keep files fast and reliable.",
    docAnchor: "uploading-files",
    sections: [
      {
        id: "why-large-uploads-fail",
        heading: "Why Large Uploads Fail on Student Networks",
        paragraphs: [
          "University networks and cellular connections often experience brief packet drops or bandwidth throttling. A single continuous 45 MB upload over an unstable connection fails completely if the socket resets at 92%.",
          "Separating large transfers into smaller 5 MB chunks—known as multipart uploading—reduces the impact of transient drops because only the affected chunk needs to be retried.",
        ],
      },
      {
        id: "multipart-thresholds",
        heading: "How Fiilez Handles Single vs. Multipart Transfers",
        paragraphs: [
          "Fiilez enforces a 50 MB maximum per-file upload limit and selects the optimal transfer method automatically based on file size:",
        ],
        bullets: [
          "Files under 16 MB upload in a single direct PUT request to Cloudflare R2 for minimal overhead.",
          "Files from 16 MB to 50 MB automatically switch to multipart upload using 5 MB parts.",
          "Once initialized, the upload modal closes so you can keep browsing while transfers finish in the bottom-right panel.",
        ],
      },
      {
        id: "shrink-before-upload",
        heading: "Three Ways to Reduce File Size Without Losing Quality",
        paragraphs: [
          "Before uploading a 48 MB file, check whether unnecessary bloat is inflating it. Shrinking a deck from 48 MB to 6 MB helps every classmate on slow mobile data.",
        ],
        bullets: [
          "PDF scans: Export at 150 DPI grayscale for text notes instead of 600 DPI full color.",
          "PowerPoint decks: Use File → Compress Pictures (150 ppi) to shrink embedded screenshots.",
          "Code & datasets: Exclude node_modules, build folders, or virtual environments before zipping.",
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
      "When to share PDF, DOCX, PPTX, XLSX, Markdown, or ZIP archives so classmates can preview and open your files on any device.",
    category: "File Sharing Fundamentals",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Sharing an editable Word file when you meant to distribute fixed reading notes breaks page layouts on phones. Matching the file format to the job saves everyone formatting headaches.",
    docAnchor: "supported-formats",
    sections: [
      {
        id: "fixed-vs-editable",
        heading: "Fixed-Layout vs. Editable Formats",
        paragraphs: [
          "The most common mistake in student groups is sharing editable `.docx` or `.pptx` files when recipients only need to read them. Different versions of Word, LibreOffice, or mobile viewers shift margins, equations, and fonts.",
          "Use fixed-layout PDFs whenever layout integrity matters, and reserve editable formats for collaborative drafts where teammates must edit text, formulas, or slides.",
        ],
      },
      {
        id: "format-cheat-sheet",
        heading: "Format Selection Guide by Use Case",
        paragraphs: [
          "Below is a practical guide for common academic deliverables:",
        ],
        bullets: [
          "PDF (.pdf): Final lecture notes, lab manuals, solved assignments, syllabus handouts, and scanned handwritten pages.",
          "Word (.docx / .doc): Collaborative essay drafts, lab report templates, and peer-edited project documentation.",
          "Presentations (.pptx): Group seminar decks when teammates need to add or rearrange slides.",
          "Spreadsheets (.xlsx / .csv): Lab measurements, experimental datasets, and survey results.",
          "Markdown / Plain Text (.md / .txt): Quick README instructions, study checklists, and code snippets.",
          "Archives (.zip): Multi-file coding assignments or asset bundles (excluding build artifacts).",
        ],
      },
      {
        id: "preview-compatibility",
        heading: "In-App Preview Support in Fiilez",
        paragraphs: [
          "Fiilez supports in-app previews for PDFs, `.docx` documents, `.pptx` slides, common images, and plain text/code files. Spreadsheets and `.zip` archives can be downloaded directly via authenticated presigned URLs.",
        ],
      },
    ],
    relatedSlugs: [
      "best-practices-lecture-notes-and-pdfs",
      "how-cloud-file-sharing-works-for-students",
      "avoiding-duplicate-files-and-version-confusion",
    ],
  },
  {
    slug: "understanding-cloud-storage-and-file-access",
    title: "Understanding Cloud Storage, Metadata, and File Access",
    description:
      "Learn how cloud platforms separate file bytes from metadata, why thumbnails load asynchronously, and how access checks protect private group files.",
    category: "File Sharing Fundamentals",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Knowing what happens behind the scenes when you upload or download a file helps you understand permissions, upload states, and why a newly uploaded file appears before its preview thumbnail finishes.",
    docAnchor: "storage-behaviour",
    sections: [
      {
        id: "metadata-vs-objects",
        heading: "Two Halves of Every Cloud File: Metadata and Object Bytes",
        paragraphs: [
          "Every file you see in a modern web workspace consists of two parts: a lightweight metadata record in a database (filename, size, uploader, group ID, timestamp) and the raw binary object stored in object storage.",
          "Separating metadata from file bytes allows group lists, search, and type filters to load in milliseconds without touching multi-megabyte files until you actually preview or download them.",
        ],
      },
      {
        id: "verification-and-thumbnails",
        heading: "Upload Verification and Non-Blocking Thumbnails",
        paragraphs: [
          "After your browser finishes transferring a file to Cloudflare R2, the backend verifies the object's existence and exact byte size before marking the upload ready for group members.",
          "Thumbnail generation (capped at 350 KB WebP images) runs asynchronously so classmates can download your document right away without waiting for image rendering to finish.",
        ],
      },
      {
        id: "browser-caching",
        heading: "How Local Browser Caching Speeds Up Revisits",
        paragraphs: [
          "Instead of re-downloading identical thumbnails on every page reload, Fiilez caches WebP thumbnail blobs in your browser's IndexedDB (`fs_thumbnail_cache_db`, 24-hour TTL) scoped to your signed-in user ID.",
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
      "Step-by-step fixes for oversized uploads, missing thumbnails, broken invite links, OTP delays, and access issues in student collaboration tools.",
    category: "File Sharing Fundamentals",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Even fast cloud platforms run into predictable hiccups on campus networks. Here is how to diagnose and resolve the most common upload, preview, invitation, and verification issues.",
    docAnchor: "troubleshooting",
    sections: [
      {
        id: "oversized-uploads",
        heading: "1. Upload Fails or Rejects a Large File",
        paragraphs: [
          "Check the file size before uploading. Fiilez supports files up to 50 MB each—files below 16 MB upload in a single direct transfer, while files from 16 MB to 50 MB automatically use 5 MB multipart uploads.",
          "If a video or uncompressed scan exceeds 50 MB, compress the PDF or split multi-unit recordings into smaller parts before retrying.",
        ],
      },
      {
        id: "missing-thumbnails",
        heading: "2. Missing or Delayed Document Thumbnail",
        paragraphs: [
          "Thumbnails for PDFs, images, and Office documents are generated asynchronously so your file becomes available to group members immediately without blocking the upload.",
          "If a newly uploaded document shows a file-type icon instead of a page preview, refresh the group view after a few seconds or open the full preview directly.",
        ],
      },
      {
        id: "expired-invites",
        heading: "3. Invitation Link Shows Expired or Unavailable",
        paragraphs: [
          "Group invitations can be revoked or rotated by a group administrator at any time. Ask an active admin of the group to open Group Info and share the current invitation link or permanent invite code.",
        ],
      },
      {
        id: "otp-delays",
        heading: "4. OTP Verification Email Does Not Arrive",
        paragraphs: [
          "Check your Spam or Promotions folder first, and confirm you typed your email address without extra spaces. Wait for the 60-second cooldown timer and click Resend Verification Code, or report the issue via Feedback & Support.",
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
      "Compare forwarding files over email chains against centralized group workspaces for college classes, lab partners, and student clubs.",
    category: "File Sharing Fundamentals",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Email was built for messages, not living course libraries. Understanding where email falls short helps student teams pick a cleaner workflow from day one.",
    docAnchor: "getting-started",
    sections: [
      {
        id: "reply-all-trap",
        heading: "The Reply-All Version Trap",
        paragraphs: [
          "When four project teammates email edits back and forth, someone inevitably replies to an older message and overwrites two hours of changes. Worse, anyone added to the team mid-semester misses every attachment sent before they joined.",
        ],
      },
      {
        id: "centralized-workspace-benefits",
        heading: "What Changes With a Group Workspace",
        paragraphs: [
          "In a dedicated group workspace, every member sees the exact same chronological list of files, regardless of when they joined the group. Uploading a corrected version or removing an obsolete draft updates the view for everyone immediately.",
        ],
        bullets: [
          "New members get instant access to all existing course files upon joining.",
          "File-type filters (PDF, Presentation, Document, Image, Archive) replace inbox searches.",
          "Uploaders and admins can delete outdated files cleanly without leaving stale copies in dozens of inboxes.",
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
