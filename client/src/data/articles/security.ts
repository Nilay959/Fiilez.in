import { LearningArticle } from "./types";

export const SECURITY_ARTICLES: LearningArticle[] = [
  {
    slug: "securing-shared-academic-files",
    title: "Secure File-Sharing Practices for Students and Study Groups",
    description:
      "Protect group workspaces from unauthorized access using strong passwords, email OTP verification, private invite controls, and short-lived URLs.",
    category: "Security, Privacy & Best Practices",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Academic workspaces often hold original project code, personal assignment drafts, and private class notes. Applying a few straightforward security habits keeps those materials protected from unauthorized access.",
    docAnchor: "account-security",
    sections: [
      {
        id: "threat-model-for-students",
        heading: "Why Student File Spaces Need Real Access Control",
        paragraphs: [
          "Many study groups start by dropping PDFs and project folders into a public cloud link that anyone can forward. Within a week, that link is sitting in a 200-person group chat, and nobody knows who has downloaded unpublished lab code, draft essays, or personal study guides.",
          "Treating a class workspace like a real shared system does not require enterprise security tools. It comes down to three habits: verifying who is allowed in, keeping invitations scoped to the right people, and ensuring files are never exposed on permanent public URLs.",
        ],
      },
      {
        id: "strong-credentials",
        heading: "Use Unique Passwords and Verified Sign-In",
        paragraphs: [
          "Never reuse your university portal password across external web apps. If one third-party service suffers a credential leak, attackers routinely test those same email-and-password pairs against academic portals and personal email accounts.",
          "Fiilez enforces passwords of at least 8 characters containing uppercase, lowercase, and numeric characters, and hashes them with bcrypt before storing them in MongoDB Atlas. Even if you sign up with Google Identity Services, your Google ID token is verified server-side and new accounts still confirm email ownership with a 6-digit HMAC one-time verification code (OTP).",
        ],
        subsections: [
          {
            title: "Session Revocation When a Device Is Lost",
            body: "If you ever sign in on a shared library computer or lab workstation and forget to log out, changing your password or signing out from your account controls invalidates older sessions via server-side token versioning, preventing stale browser tabs from continuing to pull files.",
          },
          {
            title: "Avoid Sharing Account Logins Inside a Group",
            body: "Never create a single shared email-and-password login for an entire study group. When everyone uses their own verified account, uploads remain attributable, notifications reach the right person, and removing one former member never forces everyone else to reset a shared password.",
          },
        ],
      },
      {
        id: "invite-hygiene",
        heading: "Keep Group Invitations Controlled",
        paragraphs: [
          "An invitation link is essentially a key to your workspace. Anyone who receives it can preview the group name and request to join. In smaller project teams or exam-prep circles, treat that link with the same care as a private meeting room code.",
          "When an invitation link is accidentally posted in a larger cohort channel or a semester wraps up, group admins can regenerate or revoke the invitation link immediately. Existing members stay in the group, while the leaked URL stops working.",
        ],
        bullets: [
          "Share invite links in direct messages or verified course channels rather than public forums.",
          "Regenerate the invite link immediately if someone outside the intended section joins.",
          "Remove inactive or graduated members when a new term begins so old accounts do not retain access to new files.",
          "Use the Leave Group option whenever you finish a course to keep your own workspace focused and tidy.",
        ],
        tip: "When a group admin removes a member or revokes an invite, Fiilez deletes that membership record immediately so access is cut off on the very next request—not after a cached session expires.",
      },
      {
        id: "short-lived-urls",
        heading: "Why Short-Lived Presigned URLs Matter",
        paragraphs: [
          "Static public bucket URLs stay valid forever—even after you delete a file from your dashboard or leave a group. If someone bookmarked a static URL earlier in the semester, they could still fetch the object months later.",
          "Instead, Fiilez checks your authentication and group membership on every preview or download request before issuing a short-lived presigned Cloudflare R2 URL. Once that brief window closes, the link expires automatically and cannot be reused by unauthorized recipients.",
        ],
      },
      {
        id: "common-mistakes",
        heading: "Common Security Mistakes to Avoid",
        paragraphs: [
          "Most accidental leaks in college groups happen through convenience shortcuts rather than sophisticated attacks. Reviewing these four habits before midterms prevents most issues:",
        ],
        bullets: [
          "Uploading unredacted spreadsheets that contain student IDs, phone numbers, or grades into a general study group.",
          "Leaving an old lab partner in a repository group after teams are reshuffled mid-semester.",
          "Keeping sensitive personal documents (such as transcripts or internship offer letters) inside a shared course group instead of a private personal folder.",
          "Forwarding downloaded files with embedded author metadata or revision history when you meant to share a clean PDF.",
        ],
      },
    ],
    relatedSlugs: [
      "protecting-personal-information-when-sharing-files",
      "managing-group-permissions-and-invitations",
      "account-recovery-and-otp-troubleshooting",
    ],
  },
  {
    slug: "protecting-personal-information-when-sharing-files",
    title: "Protecting Personal Information When Sharing Files",
    description:
      "A practical checklist for stripping hidden metadata, student IDs, contact details, and sensitive screenshots before uploading study materials to a group.",
    category: "Security, Privacy & Best Practices",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Students often share graded assignments, lab reports, or screenshots without realizing personal details are still visible in the document body or embedded inside file properties.",
    docAnchor: "uploading-files",
    sections: [
      {
        id: "hidden-pii-in-documents",
        heading: "Where Personal Data Hides in Everyday Academic Files",
        paragraphs: [
          "When you upload a helpful reference report or a solved past paper for classmates, the main text is rarely the only thing inside the file. Word processors, spreadsheet apps, and PDF exporters routinely embed details you never meant to broadcast.",
          "Before sharing any document outside your immediate lab pair, scan both the visible pages and the underlying file properties for anything that identifies you or your teammates unnecessarily.",
        ],
        bullets: [
          "Cover pages and headers containing your full legal name, university roll number, or personal phone number.",
          "Document properties (Author, Company, Last Modified By) automatically saved by Word, PowerPoint, or LibreOffice.",
          "Spreadsheet tabs that still hold raw survey responses, email addresses, or peer-evaluation scores.",
          "Screenshot edges showing browser bookmarks, open Gmail tabs, WhatsApp previews, or university portal URLs.",
        ],
      },
      {
        id: "how-to-sanitize-files",
        heading: "A 60-Second Sanitization Workflow Before Uploading",
        paragraphs: [
          "Cleaning a file does not require specialized redaction software for everyday class notes. A consistent 60-second check before you drop a file into a group keeps your personal information out of circulation.",
        ],
        subsections: [
          {
            title: "1. Export a Clean Copy Instead of Uploading the Working Draft",
            body: "Save a separate copy named for the group (for example, DBMS_Unit3_Notes.pdf) and remove your roll number or personal header from that copy. Keep your graded submission with full identification strictly in your own private storage.",
          },
          {
            title: "2. Flatten Annotations and Strip Metadata",
            body: "In Word or Google Docs, review comments and tracked changes before exporting—deleted comments can sometimes remain visible in revision history. When exporting to PDF, use Print to PDF or a metadata-cleaning export option so author fields and editing history are not carried over.",
          },
          {
            title: "3. Crop Screenshots Tightly",
            body: "When capturing error messages, terminal output, or lecture slides, crop strictly to the relevant window. Avoid full-desktop screenshots that reveal notification banners, local usernames in terminal paths, or API keys in `.env` editors.",
          },
        ],
        tip: "Never use a black highlighter box over sensitive text in a preview app to 'redact' a PDF. Unless the underlying text layer is removed or flattened to an image, anyone can still select, copy, and paste the hidden text underneath.",
      },
      {
        id: "never-upload-these",
        heading: "Files That Do Not Belong in Shared Study Groups",
        paragraphs: [
          "Even in a trusted group of friends, shared academic workspaces are built for course materials—not personal identity records. Keeping a strict boundary between personal admin documents and class resources protects everyone in the room.",
        ],
        bullets: [
          "Government IDs, passport scans, fee receipts, or scholarship bank details.",
          "Unmasked `.env` files, database connection strings, API keys, or cloud credentials from software engineering projects.",
          "Medical notes, accommodation letters, or confidential advisor emails.",
          "Raw datasets containing real people's names, addresses, or health information without instructor-approved anonymization.",
        ],
      },
      {
        id: "if-you-upload-by-mistake",
        heading: "What to Do If You Upload Sensitive Data by Mistake",
        paragraphs: [
          "If you realize a file contains a roll number, API key, or private tab right after uploading, delete the file from the group immediately. In Fiilez, deleting a file removes both its MongoDB metadata record and its stored Cloudflare R2 object (along with any generated WebP thumbnail) so future requests cannot retrieve it.",
          "If the file contained an active credential—such as a GitHub token, MongoDB URI, or cloud API key—rotate that key immediately even after deleting the file, because someone in the group may already have synced or downloaded a copy.",
        ],
      },
    ],
    relatedSlugs: [
      "securing-shared-academic-files",
      "spotting-unsafe-downloads-and-malicious-files",
      "sharing-academic-resources-with-classmates",
    ],
  },
  {
    slug: "copyright-and-academic-integrity-when-sharing-notes",
    title: "Copyright and Academic Integrity When Sharing Study Materials",
    description:
      "Understand the difference between collaborative note-sharing and unauthorized distribution of copyrighted textbooks or graded individual coursework.",
    category: "Security, Privacy & Best Practices",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Sharing study resources helps everyone learn faster, provided groups respect instructor guidelines, publisher copyrights, and university academic integrity policies.",
    docAnchor: "uploading-files",
    sections: [
      {
        id: "what-is-appropriate-to-share",
        heading: "What Study Groups Can Safely Share",
        paragraphs: [
          "The best academic groups act as a collaborative library built by students for students. Original materials created by group members—when shared voluntarily with clear attribution—are both ethical and genuinely more useful than raw textbook dumps.",
          "Examples of high-value, low-risk materials include:",
        ],
        bullets: [
          "Your own handwritten or typed lecture summaries, concept maps, and formula sheets.",
          "Group-created study guides, flashcard decks, and practice problem walkthroughs written after class.",
          "Open-educational-resource (OER) handouts, Creative Commons datasets, and publicly licensed documentation.",
          "Official course syllabi, lab manuals, or sample papers that your instructor explicitly distributes for class-wide use.",
        ],
      },
      {
        id: "copyright-boundaries",
        heading: "Respecting Textbook and Coursepack Copyrights",
        paragraphs: [
          "Uploading full scanned copies of commercial textbooks, paid test banks, or proprietary publisher slide decks violates copyright law and platform terms. Even if a file is shared only inside a 15-person class group, redistributing paid publisher material without permission exposes both the uploader and the workspace to takedown requests.",
          "Instead of uploading an entire copyrighted book, share a concise reading guide: list the relevant chapter numbers, summarize the core definitions in your own words, and link to your university library's licensed e-book portal so classmates can access the full text legally.",
        ],
        subsections: [
          {
            title: "Instructor Slides Marked 'Do Not Distribute'",
            body: "Some professors share lecture slides or unpublished research manuscripts strictly for enrolled students with a notice not to repost them externally. Always check your syllabus before uploading instructor-authored files outside the university's official learning management system.",
          },
          {
            title: "Give Credit to Original Student Authors",
            body: "When a classmate spends six hours compiling a clean exam review packet, keep their name or attribution on the cover page or file description. Removing someone's name and re-uploading their notes undermines trust inside the group.",
          },
        ],
      },
      {
        id: "academic-integrity",
        heading: "Drawing the Line on Academic Integrity",
        paragraphs: [
          "Helping a classmate understand a concept is collaboration; handing over a completed individual assignment so someone else can submit it as their own is plagiarism or unauthorized collusion. Most university honor codes penalize both the student who copies and the student who knowingly supplies the solution.",
          "A simple rule of thumb keeps your group on the right side of academic integrity:",
        ],
        bullets: [
          "Share worked examples from previous semesters (when permitted by the course) or general practice problems—not active graded homework solutions before the submission deadline.",
          "Discuss architecture, debugging steps, and test cases in coding courses rather than uploading complete individual lab submissions.",
          "Keep shared project repositories clearly separated from solo coursework folders so teammates never accidentally submit someone else's draft.",
        ],
        tip: "When in doubt about whether a past exam or lab starter kit can be shared in a study group, check the syllabus collaboration policy or ask your teaching assistant in one sentence—it takes ten seconds and removes all ambiguity.",
      },
      {
        id: "reporting-and-cleanup",
        heading: "Keeping Your Group Clean Over Time",
        paragraphs: [
          "Group admins should periodically review shared folders at the end of a semester and remove outdated copyrighted handouts or sensitive assignment drafts. Leaving a clean archive of original student summaries, formula sheets, and approved reference guides makes the workspace genuinely helpful for future revision without carrying legal or honor-code risk.",
        ],
      },
    ],
    relatedSlugs: [
      "protecting-personal-information-when-sharing-files",
      "sharing-academic-resources-with-classmates",
      "using-ai-responsibly-for-academic-work",
    ],
  },
  {
    slug: "spotting-unsafe-downloads-and-malicious-files",
    title: "Spotting Unsafe Downloads and Suspicious Files in Shared Spaces",
    description:
      "Learn how double extensions, macro-enabled Office documents, suspicious archives, and misleading filenames work—and how to verify files before opening them.",
    category: "Security, Privacy & Best Practices",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Even in college study groups, carelessly forwarded archives or macro-enabled documents can carry malware. A few quick checks before opening an unfamiliar file keep your laptop safe.",
    docAnchor: "preview-and-download",
    sections: [
      {
        id: "common-file-tricks",
        heading: "How Misleading Files Disguise Themselves",
        paragraphs: [
          "Most students expect a study group upload to be a PDF, slide deck, or zipped code project. Attackers and careless forwarders exploit that expectation by hiding executable scripts inside filenames that look like ordinary notes.",
          "Because operating systems often hide known file extensions by default, a file named `Assignment_Notes.pdf.exe` can appear on screen as `Assignment_Notes.pdf` if you only glance at the label.",
        ],
        bullets: [
          "Double extensions such as `.pdf.exe`, `.docx.js`, or `.pptx.scr` that launch a program instead of opening a viewer.",
          "Macro-enabled Office formats (`.docm`, `.xlsm`, `.pptm`) asking you to click 'Enable Content' or 'Enable Macros' to view the text.",
          "Unexpected `.zip`, `.rar`, or `.7z` archives uploaded by someone who rarely participates, especially when a plain PDF would make more sense.",
          "HTML files (`.html`, `.htm`) pretending to be a login prompt or 'expired document viewer' that redirect to credential-phishing pages.",
        ],
      },
      {
        id: "safe-inspection-workflow",
        heading: "How to Inspect a File Before Opening It Locally",
        paragraphs: [
          "You do not need security software expertise to spot suspicious uploads. Follow a quick three-step habit whenever you see an unfamiliar file in a large class group:",
        ],
        subsections: [
          {
            title: "1. Use In-Browser Preview First",
            body: "For PDFs, images, and supported documents, previewing the file inside Fiilez lets you confirm the content visually before saving anything to your hard drive. If a file refuses to preview as a normal document or looks completely unrelated to the course, stop and check with the uploader.",
          },
          {
            title: "2. Check the Uploader and Context",
            body: "Every file in Fiilez shows who uploaded it and when. If a classmate you recognize uploaded `OS_Unit4_Notes.pdf` right after lecture, it is predictable. If an unknown account that just joined via a leaked invite link drops `Exam_Leak_2026.zip`, treat it as untrusted and alert a group admin.",
          },
          {
            title: "3. Turn On File Extensions in Your OS",
            body: "Enable 'File name extensions' in Windows File Explorer or 'Show all filename extensions' in macOS Finder. Seeing the true trailing extension (`.pdf` vs `.exe` or `.bat`) takes zero extra effort once enabled and eliminates double-extension tricks.",
          },
        ],
        tip: "Never click 'Enable Macros' or 'Enable Editing -> Enable Content' on a downloaded study guide or spreadsheet from a large group chat. Legitimate lecture notes and formula sheets do not require Visual Basic macros to be readable.",
      },
      {
        id: "comparing-safe-vs-risky-formats",
        heading: "Risk Profile of Common Student File Formats",
        paragraphs: [
          "Understanding which formats are passive data and which can execute code makes it easy to decide when to open a file immediately versus when to inspect it:",
        ],
        bullets: [
          "Low risk (passive content): `.png`, `.jpg`, `.webp`, `.txt`, `.md`, and standard `.pdf` opened in a modern browser viewer.",
          "Moderate risk (check source): `.docx`, `.xlsx`, `.pptx` (safe when macros remain disabled), and `.zip` code bundles from trusted teammates.",
          "High risk (never run blindly): `.exe`, `.msi`, `.bat`, `.cmd`, `.ps1`, `.vbs`, `.js`, `.jar`, `.docm`, and `.xlsm` from unverified senders.",
        ],
      },
      {
        id: "what-to-do-with-suspicious-uploads",
        heading: "Reporting and Removing Suspicious Files",
        paragraphs: [
          "If you spot a suspicious executable, phishing HTML file, or unknown archive in a shared group, do not download it 'just to check.' Message the uploader directly to confirm whether their account actually sent it, and ask a group admin to delete the file and regenerate the group invitation link if an unauthorized user slipped in.",
        ],
      },
    ],
    relatedSlugs: [
      "securing-shared-academic-files",
      "choosing-appropriate-document-formats",
      "protecting-personal-information-when-sharing-files",
    ],
  },
  {
    slug: "account-recovery-and-otp-troubleshooting",
    title: "Account Verification and OTP Troubleshooting Guide",
    description:
      "Step-by-step troubleshooting when a 6-digit email verification code is delayed, rejected, or expired during Fiilez registration or login.",
    category: "Security, Privacy & Best Practices",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Email verification protects your account and keeps study groups authentic. If a 6-digit verification code does not arrive right away or fails validation, a few targeted checks usually resolve it in under a minute.",
    docAnchor: "account-security",
    sections: [
      {
        id: "how-fiilez-otp-works",
        heading: "How Fiilez Email Verification Works",
        paragraphs: [
          "Every new Fiilez account—whether created with email and password or started via Google Sign-In—must confirm ownership of its email address with a 6-digit one-time verification code (OTP) before the account becomes active.",
          "Under the hood, Fiilez hashes the OTP with HMAC on the server and enforces an expiration window plus cooldown limits on resends. That design prevents automated guessing and ensures nobody can register an unverified address under your name.",
        ],
      },
      {
        id: "if-otp-does-not-arrive",
        heading: "What to Check When the OTP Email Does Not Arrive",
        paragraphs: [
          "Most missing-code issues are caused by inbox filtering or a small typo in the registration email rather than a server outage. Work through these checks in order before creating a duplicate account:",
        ],
        subsections: [
          {
            title: "1. Inspect Spam, Promotions, and University Quarantine",
            body: "Automated verification messages occasionally land in Gmail's Promotions or Spam folder, or get held briefly by university Microsoft 365 / institutional mail filters. Search your entire mailbox for 'Fiilez' or 'verification code' rather than checking only the Primary inbox.",
          },
          {
            title: "2. Confirm the Masked Email Address on Screen",
            body: "The Verify Email screen displays a masked version of the address you entered (for example, `2****@nirmauni.ac.in`). If you mistyped a character in your domain or username, use 'Change Email or Register Again' to correct it.",
          },
          {
            title: "3. Wait for the Cooldown and Use Resend Once",
            body: "Clicking Resend Verification Code immediately invalidates the previous code and issues a fresh 6-digit OTP. Wait 30–60 seconds for the newest email to arrive rather than tapping resend repeatedly, which can leave you entering an older superseded code.",
          },
        ],
      },
      {
        id: "why-valid-looking-codes-fail",
        heading: "Why a 6-Digit Code Can Be Rejected",
        paragraphs: [
          "If you definitely received the email but the verification form rejects the digits, one of three things usually happened:",
        ],
        bullets: [
          "You clicked Resend after the first email arrived, so the first email's code was invalidated when the newer code was generated.",
          "The OTP expired because too much time passed between requesting it and submitting it.",
          "An extra space or autocorrect digit slipped in when pasting from a mobile notification banner.",
        ],
        tip: "Always enter the code from the most recent verification email in your inbox. If multiple emails arrived close together, check the timestamp and use only the newest one.",
      },
      {
        id: "pending-account-behavior",
        heading: "Pending Accounts and Password Recovery",
        paragraphs: [
          "Until you complete OTP verification, your account remains in a pending state and cannot access groups or upload files. If you closed the browser tab before entering the code, simply return to the sign-in or registration screen with the same email to trigger a fresh verification step.",
          "If you forgot your password on an already verified email/password account, use the password reset flow rather than creating a second account with a different email—keeping one verified account preserves all your group memberships and uploaded files.",
        ],
      },
    ],
    relatedSlugs: [
      "google-sign-in-vs-email-password-accounts",
      "securing-shared-academic-files",
      "common-file-sharing-problems-and-solutions",
    ],
  },
  {
    slug: "google-sign-in-vs-email-password-accounts",
    title: "Google Sign-In vs. Email and Password Accounts: Which Should You Choose?",
    description:
      "Compare Google Identity Services authentication and standard email-plus-password registration on Fiilez—including security, OTP verification, and university email tips.",
    category: "Security, Privacy & Best Practices",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Fiilez supports both Google Sign-In and traditional email-and-password accounts. Knowing how each option works helps you pick the most reliable sign-in method for your college workflow.",
    docAnchor: "account-security",
    sections: [
      {
        id: "how-the-two-methods-compare",
        heading: "How the Two Sign-In Methods Differ",
        paragraphs: [
          "Both sign-in paths give you the exact same workspace features, group permissions, and upload limits once authenticated. The difference lies in how your identity is verified at login and what happens if you ever change schools or lose access to an inbox.",
        ],
        subsections: [
          {
            title: "Google Sign-In (Google Identity Services)",
            body: "When you choose Continue with Google, Google verifies your session and returns a signed ID token that Fiilez validates on the server. You do not need to invent or remember a separate Fiilez password. For brand-new Google accounts, Fiilez still sends a quick 6-digit OTP to confirm inbox access before activating the profile.",
          },
          {
            title: "Email and Password Registration",
            body: "You register directly with any valid email address and a strong password (minimum 8 characters including uppercase, lowercase, and a number), hashed on the server with bcrypt. After confirming the 6-digit email OTP, you can sign in from any browser or device—even one where you do not want to stay signed into your Google account.",
          },
        ],
      },
      {
        id: "choosing-for-your-situation",
        heading: "Which Option Fits Your Daily Setup?",
        paragraphs: [
          "Students use laptops, phones, and occasionally shared lab machines. Picking the right method upfront avoids friction later in the semester:",
        ],
        bullets: [
          "Choose Google Sign-In if your primary college or personal inbox is already on Google Workspace/Gmail and you prefer fewer passwords to manage.",
          "Choose Email and Password if your university uses Microsoft Outlook / custom webmail, or if you often sign in on shared lab computers where you do not want to log into your full Google profile.",
          "Use a password manager with Email and Password if you want quick autofill across phone and laptop without tying your file workspace to one OAuth provider.",
        ],
      },
      {
        id: "university-email-vs-personal-email",
        heading: "University Email vs. Personal Email",
        paragraphs: [
          "Many students register with their `.edu` or `.ac.in` campus address because it makes them instantly recognizable to classmates in a study group. That works great during your degree, as long as you remember one important detail: most universities deactivate student email accounts 6 to 12 months after graduation.",
          "If you plan to keep personal study archives or portfolio projects accessible after graduating, consider using a long-term personal email—or exporting your key files before your campus inbox expires.",
        ],
        tip: "Stick to one consistent email address across all your study groups. Creating one account with Google using your personal Gmail and a second account with your university email splits your groups across two separate profiles.",
      },
      {
        id: "common-login-confusion",
        heading: "Avoiding Duplicate-Account Confusion",
        paragraphs: [
          "The most common login hiccup happens when a student registers with email and password in September, then clicks Continue with Google in November (or vice versa) using a different email address and wonders why their groups are missing. Before troubleshooting a 'missing group,' double-check which email address is shown in your profile menu.",
        ],
      },
    ],
    relatedSlugs: [
      "account-recovery-and-otp-troubleshooting",
      "securing-shared-academic-files",
      "email-attachments-vs-dedicated-workspaces",
    ],
  },
];
