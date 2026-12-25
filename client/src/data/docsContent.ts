export interface DocCallout {
  variant: "info" | "warning";
  title: string;
  text: string;
}

export interface DocLink {
  label: string;
  path: string;
}

export interface DocSection {
  id: string;
  group: "Basics" | "Groups" | "Files & Storage" | "Safety & Help";
  title: string;
  summary: string;
  steps?: string[];
  paragraphs?: string[];
  bullets?: string[];
  callout?: DocCallout;
  relatedLinks?: DocLink[];
}

export const DOC_SECTIONS: DocSection[] = [
  {
    id: "getting-started",
    group: "Basics",
    title: "Getting started with Fiilez",
    summary:
      "Fiilez is a private, group-scoped academic file-sharing workspace built for university classes, lab cohorts, and student project teams.",
    paragraphs: [
      "Unlike general chat threads where lecture slides and notes get buried under messages, Fiilez organizes every course or team into its own dedicated group workspace. Only authenticated members of a group can view, search, preview, or download its files.",
      "To begin using Fiilez, register or sign in, create or join a study group, and upload course materials directly from your browser.",
    ],
    steps: [
      "Create an account with email/password or Continue with Google.",
      "Verify your email address with the 6-digit OTP code.",
      "Create a new study group or join an existing one with an invite link or code.",
      "Upload PDFs, slides, documents, or project archives up to 50 MB each.",
    ],
    relatedLinks: [
      { label: "Creating an account", path: "#creating-an-account" },
      { label: "Guide: Organizing College Study Materials", path: "/learn/organizing-college-study-materials" },
    ],
  },
  {
    id: "creating-an-account",
    group: "Basics",
    title: "Creating an account",
    summary:
      "Register with an email and password or use Google Sign-In to access Fiilez workspaces.",
    paragraphs: [
      "Visit the Register page and enter your full name, email address, and a password. Passwords must be at least 8 characters long and include uppercase, lowercase, and numeric characters.",
      "You can also register without creating a separate password by clicking Continue with Google on the Sign Up or Sign In screen.",
    ],
    bullets: [
      "Passwords are hashed with bcrypt before being stored in MongoDB Atlas.",
      "Optional academic profile fields (department, semester, division, batch, roll number) can be updated later in Account Settings.",
    ],
    relatedLinks: [
      { label: "Email OTP verification and Google sign-in", path: "#otp-and-google" },
      { label: "Account and security guidance", path: "#account-security" },
    ],
  },
  {
    id: "otp-and-google",
    group: "Basics",
    title: "Email OTP verification and Google sign-in",
    summary:
      "Every new Fiilez account—whether created with email/password or Google—completes a 6-digit email OTP confirmation before entering workspaces.",
    paragraphs: [
      "After registering, Fiilez sends a 6-digit one-time verification code (OTP) to your email address. Enter the 6 digits on the Verify Email screen to activate your account.",
      "If you sign up with Google, Fiilez verifies your Google ID token via Google Identity Services and triggers the same 6-digit email confirmation without asking you to invent an extra password.",
    ],
    callout: {
      variant: "info",
      title: "Did not receive your code?",
      text: "Check your Spam or Promotions folder, wait for the 60-second resend timer, and click Resend Verification Code. Never share your OTP with anyone.",
    },
    relatedLinks: [
      { label: "Guide: Google Sign-In vs. Email & Password Accounts", path: "/learn/google-sign-in-vs-email-password-accounts" },
      { label: "Guide: Email OTP & Account Recovery", path: "/learn/account-recovery-and-otp-troubleshooting" },
    ],
  },
  {
    id: "creating-groups",
    group: "Groups",
    title: "Creating and managing groups",
    summary:
      "Organize each course, lab, or project into a private workspace with clear naming and admin controls.",
    paragraphs: [
      "After signing in, click New Group in the left sidebar. Provide a descriptive group name—such as a course code and division—and an optional description.",
      "The creator of a group is automatically assigned as the group administrator and can manage invitations, members, files, or delete the group.",
    ],
    relatedLinks: [
      { label: "Inviting members", path: "#inviting-members" },
      { label: "Guide: How to Create and Manage Online Study Groups", path: "/learn/create-and-manage-online-study-groups" },
    ],
  },
  {
    id: "inviting-members",
    group: "Groups",
    title: "Inviting members",
    summary:
      "Onboard classmates quickly using a group invitation link or permanent invite code.",
    paragraphs: [
      "Open a group and click the info icon in the workspace header to open the Group Info drawer. Copy the group's secure invitation URL or permanent invite code to share with classmates.",
      "When someone opens an invitation URL (/invite/...), they see a safe preview showing the group name, description, and member count without exposing any files. Signed-out users are guided through Sign In or Register and automatically returned to the invitation to join.",
    ],
    relatedLinks: [
      { label: "Managing group membership", path: "#managing-membership" },
      { label: "Guide: Managing Group Permissions and Invitations", path: "/learn/managing-group-permissions-and-invitations" },
    ],
  },
  {
    id: "managing-membership",
    group: "Groups",
    title: "Managing group membership",
    summary:
      "Group admins can remove members, and any member can leave a group cleanly from Group Info.",
    paragraphs: [
      "Inside Group Info, members can review who belongs to the workspace. Any member can click Leave Group to exit a group they no longer need.",
      "Group administrators can remove members directly from the member list. Removing a member immediately deletes their membership record, removes the group from their dashboard, and blocks access to all group files and download endpoints.",
    ],
    callout: {
      variant: "warning",
      title: "Immediate access revocation",
      text: "Once a member is removed or leaves a group, they cannot preview or download files from that group unless re-invited.",
    },
  },
  {
    id: "uploading-files",
    group: "Files & Storage",
    title: "Uploading files",
    summary:
      "Upload files up to 50 MB directly from your browser to Cloudflare R2 with a non-blocking progress panel.",
    steps: [
      "Open the target group workspace and click Upload File.",
      "Select a file from your device or drag and drop it into the upload dialog.",
      "Click Upload. Once initialized, the modal closes automatically so you can continue browsing or queueing additional files.",
      "Monitor live upload progress, retry failed transfers, or cancel in-progress uploads from the bottom-right upload notification panel.",
    ],
    paragraphs: [
      "Up to three uploads run concurrently; additional uploads are queued automatically.",
    ],
    relatedLinks: [
      { label: "Understanding upload and storage behaviour", path: "#storage-behaviour" },
      { label: "Guide: Sharing Large Files Reliably", path: "/learn/sharing-large-files-reliably" },
    ],
  },
  {
    id: "storage-behaviour",
    group: "Files & Storage",
    title: "Understanding upload and storage behaviour",
    summary:
      "How Fiilez combines MongoDB metadata with direct-to-Cloudflare R2 transfers and local browser caching.",
    paragraphs: [
      "When you start an upload, the backend verifies your authentication and group membership, creates a pending metadata record in MongoDB, and issues short-lived presigned Cloudflare R2 upload URLs. File bytes travel directly from your browser to Cloudflare R2 without passing through backend proxy memory.",
      "Files under 16 MB upload in a single PUT request; files 16 MB and larger use multipart upload with 5 MB parts. Upon completion, the backend checks the exact object size in R2 before marking the file ready.",
      "Thumbnails (WebP, capped at 350 KB) are generated asynchronously so uploads finish quickly, and your browser caches thumbnails locally in IndexedDB (24-hour TTL) for fast repeat loads.",
    ],
    relatedLinks: [
      { label: "Guide: Understanding Cloud Storage and File Access", path: "/learn/understanding-cloud-storage-and-file-access" },
    ],
  },
  {
    id: "previewing-downloading",
    group: "Files & Storage",
    title: "Previewing and downloading files",
    summary:
      "Preview common academic documents inside Fiilez or download originals via authenticated presigned URLs.",
    paragraphs: [
      "Click any file row or card to open the in-app preview viewer. PDFs, Word (.docx) documents, PowerPoint (.pptx) presentations, images, and plain text/code files render directly in your browser.",
      "When you click Download, the backend verifies your active group membership and generates a short-lived presigned Cloudflare R2 download URL with the original filename.",
    ],
  },
  {
    id: "deleting-files",
    group: "Files & Storage",
    title: "Deleting files",
    summary:
      "File uploaders and group administrators can remove outdated or duplicate files from a workspace.",
    paragraphs: [
      "Open the file actions menu (three-dot menu) on any file you uploaded—or any file in a group you administer—and choose Delete. Confirming deletion removes the file metadata from MongoDB as well as the physical object and thumbnail from Cloudflare R2.",
    ],
    callout: {
      variant: "warning",
      title: "Deletion is permanent",
      text: "Deleted files cannot be restored. Keep personal backups of critical thesis drafts, project reports, or submissions.",
    },
  },
  {
    id: "supported-formats",
    group: "Files & Storage",
    title: "Supported file formats and actual limitations",
    summary:
      "Exact file size limits, multipart thresholds, and supported document categories in Fiilez.",
    paragraphs: [
      "Below are the verified platform limits enforced by the current backend and frontend:",
    ],
    bullets: [
      "Maximum upload size: 50 MB per file.",
      "Single vs. multipart upload: Files below 16 MB use single-PUT presigned URLs; files 16 MB to 50 MB use 5 MB multipart chunks.",
      "Supported categories: PDFs, Word & text (.doc, .docx, .txt, .rtf, .odt), presentations (.ppt, .pptx, .odp), spreadsheets (.xls, .xlsx, .csv, .ods), images, and archives (.zip, .rar, .7z, .tar).",
      "In-app previews: PDF, .docx, .pptx, images, and plain text/code files.",
      "Thumbnails & Feedback attachments: WebP thumbnails are capped at 350 KB; public feedback screenshots support PNG, JPG, and WebP up to 5 MB.",
      "AI Study Notes: Temporarily paused in the live production workspace while core storage, security, and group workflows are prioritized.",
    ],
  },
  {
    id: "account-security",
    group: "Safety & Help",
    title: "Account and security guidance",
    summary:
      "How Fiilez protects accounts, sessions, and administrator actions, plus recommended user practices.",
    paragraphs: [
      "Fiilez uses signed JWT session tokens paired with server-side tokenVersion checks—logging out, changing your password, or resetting your password invalidates prior tokens. Administrator routes additionally require a 15-minute password re-authentication token (X-Admin-Reauth) and block Google OAuth sign-in for admin accounts.",
      "Always log out when using shared campus lab computers, avoid uploading sensitive personal credentials inside archives, and verify group invite recipients before sharing links.",
    ],
    relatedLinks: [
      { label: "Guide: Secure File-Sharing Practices", path: "/learn/securing-shared-academic-files" },
      { label: "Privacy Policy", path: "/privacy-policy" },
    ],
  },
  {
    id: "troubleshooting",
    group: "Safety & Help",
    title: "Troubleshooting common problems",
    summary:
      "Quick fixes for OTP delays, upload stalls, missing thumbnails, and group access errors.",
    bullets: [
      "OTP code not arriving: Check Spam/Promotions, confirm email spelling, wait 60 seconds, and click Resend Verification Code.",
      "Upload fails on a large file: Verify the file is 50 MB or smaller; for unstable Wi-Fi, retry from the bottom-right upload panel.",
      "Generic file icon instead of thumbnail: Thumbnails generate asynchronously after upload; refresh after a few seconds or open the full preview.",
      "Group missing after refresh: A group admin may have removed your membership or deleted the group.",
      "Need further help? Submit a report via Feedback & Support or email collegefilez1818@gmail.com.",
    ],
    relatedLinks: [
      { label: "Guide: Common File-Sharing Problems and Solutions", path: "/learn/common-file-sharing-problems-and-solutions" },
      { label: "Open Feedback & Support", path: "/feedback" },
    ],
  },
  {
    id: "docs-faq",
    group: "Safety & Help",
    title: "Frequently asked questions",
    summary:
      "Answers to common questions about Fiilez documentation, permissions, and support.",
    paragraphs: [
      "For a full list of product questions and answers, visit the dedicated FAQ page or browse our Learning Centre study guides.",
    ],
    relatedLinks: [
      { label: "Open Full FAQ", path: "/faq" },
      { label: "Browse Learning Centre", path: "/learn" },
      { label: "Contact Support", path: "/contact" },
    ],
  },
];
