import { LearningArticle } from "./types";

export const SECURITY_ARTICLES: LearningArticle[] = [
  {
    slug: "securing-shared-academic-files",
    title: "Secure File-Sharing Practices for Students and Study Groups",
    description:
      "Protect group workspaces from unauthorized access using strong passwords, email OTP verification, private invite controls, and short-lived URLs.",
    category: "Security, Privacy & Best Practices",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Academic workspaces often hold original project code, personal assignment drafts, and private class notes. Applying a few straightforward security habits keeps those materials safe.",
    docAnchor: "account-security",
    sections: [
      {
        id: "strong-credentials",
        heading: "Use Unique Passwords and Verified Sign-In",
        paragraphs: [
          "Never reuse your university portal password across external apps. Fiilez requires passwords to be at least 8 characters with uppercase, lowercase, and a number, and hashes them with bcrypt before storing them in MongoDB Atlas.",
          "If you sign in with Google, your Google identity is verified server-side, and new accounts must still confirm their email via a 6-digit OTP.",
        ],
      },
      {
        id: "private-storage-urls",
        heading: "Why Private Storage and Short-Lived Presigned URLs Matter",
        paragraphs: [
          "Public cloud buckets allow anyone who guesses or forwards a URL to download files indefinitely. Fiilez keeps all files inside private Cloudflare R2 storage and checks your JWT session and group membership before issuing a temporary download URL.",
        ],
      },
      {
        id: "shared-computer-hygiene",
        heading: "Sign Out on Lab and Library Computers",
        paragraphs: [
          "When accessing your study workspace from a shared campus lab PC, always click Log Out when finished. Logging out clears local workspace caches, removes your token from browser storage, and prevents the next student at that desk from accessing your groups.",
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
    title: "Protecting Personal Information Before Uploading Documents",
    description:
      "Check PDFs, screenshots, and Word documents for hidden metadata, phone numbers, student IDs, and private tokens before sharing with a group.",
    category: "Security, Privacy & Best Practices",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "It is easy to accidentally share a phone number, home address, or API key inside a screenshot or lab report. Run a 20-second privacy check before clicking upload.",
    sections: [
      {
        id: "check-screenshots-and-code",
        heading: "Inspect Screenshots, Terminal Logs, and `.env` Files",
        paragraphs: [
          "When sharing coding lab results or bug reports, never zip `.env` files, database URIs, or OAuth secrets alongside your source code. Before uploading a full-screen screenshot, crop out browser tabs, email addresses, or personal messages.",
        ],
      },
      {
        id: "redact-personal-ids",
        heading: "Redact Personal Details on Sample Forms",
        paragraphs: [
          "If you share an example internship form or graded assignment template with classmates, remove your phone number, address, or government ID numbers first.",
        ],
      },
    ],
    relatedSlugs: [
      "securing-shared-academic-files",
      "copyright-and-academic-integrity-when-sharing-notes",
      "sharing-academic-resources-with-classmates",
    ],
  },
  {
    slug: "copyright-and-academic-integrity-when-sharing-notes",
    title: "Copyright and Academic Integrity When Sharing Study Materials",
    description:
      "Understand the line between helpful peer collaboration and unauthorized distribution of textbooks, solutions, or graded assessments.",
    category: "Security, Privacy & Best Practices",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Knowing what is safe to share—and what violates copyright or university honor codes—keeps your study groups helpful and compliant.",
    sections: [
      {
        id: "what-is-appropriate",
        heading: "What Belongs in a Student Study Group",
        paragraphs: [
          "Original class notes, peer-created summaries, study checklists, public syllabus outlines, and instructor-approved handouts are ideal for collaborative study groups.",
        ],
      },
      {
        id: "what-to-avoid",
        heading: "Materials You Should Not Upload",
        paragraphs: [
          "Do not upload pirated commercial textbooks, paid third-party question banks, or active graded exams/solutions where your instructor prohibits sharing. Respecting copyright and academic policies protects every member of your group.",
        ],
      },
    ],
    relatedSlugs: [
      "sharing-academic-resources-with-classmates",
      "securing-shared-academic-files",
      "managing-group-permissions-and-invitations",
    ],
  },
  {
    slug: "spotting-unsafe-downloads-and-malicious-files",
    title: "Spotting Unsafe Downloads and Suspicious Files in Shared Spaces",
    description:
      "Learn how to recognize disguised executables, double extensions, and risky archives before opening files shared online.",
    category: "Security, Privacy & Best Practices",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Even inside peer groups, someone can forward an unverified archive from the wider internet. Knowing basic file-safety red flags keeps your laptop clean.",
    sections: [
      {
        id: "double-extensions",
        heading: "Watch Out for Double Extensions and Executables",
        paragraphs: [
          "Be cautious of filenames like `Assignment_Notes.pdf.exe` or `.bat`, `.cmd`, `.scr`, or `.vbs` scripts disguised as documents. Check the file extension and MIME type shown in Fiilez before downloading.",
        ],
      },
      {
        id: "preview-first",
        heading: "Use In-App Document Previews Before Downloading",
        paragraphs: [
          "For PDFs, `.docx`, `.pptx`, and images, previewing the file directly inside Fiilez lets you verify that the contents are genuine lecture material before saving anything to your device.",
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
    title: "Email OTP Verification, Password Resets, and Account Recovery",
    description:
      "How Fiilez verifies new accounts with 6-digit OTPs, invalidates old sessions on password change, and helps you recover access smoothly.",
    category: "Security, Privacy & Best Practices",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Locked out of your account or waiting on a 6-digit verification code? Here is how Fiilez's OTP and password reset flow works and what to check if an email is delayed.",
    docAnchor: "otp-and-google",
    sections: [
      {
        id: "how-otp-works",
        heading: "How 6-Digit Email OTP Verification Works",
        paragraphs: [
          "Whenever a new account registers via email/password or Google Sign-In, Fiilez generates a short-lived 6-digit verification code, stores an HMAC hash of the code in MongoDB, and sends the code to your email address.",
          "If the code expires or you miss it, wait for the 60-second resend timer and click Resend Verification Code.",
        ],
      },
      {
        id: "password-reset-flow",
        heading: "Resetting a Forgotten Password Safely",
        paragraphs: [
          "On the Sign In page, click Forgot Password, enter your account email, and verify with the 6-digit reset OTP. Updating your password increments your account's tokenVersion, automatically signing out any old sessions on other devices.",
        ],
      },
    ],
    relatedSlugs: [
      "securing-shared-academic-files",
      "common-file-sharing-problems-and-solutions",
      "google-sign-in-vs-email-password-accounts",
    ],
  },
  {
    slug: "google-sign-in-vs-email-password-accounts",
    title: "Google Sign-In vs. Email & Password Accounts Explained",
    description:
      "Understand how Fiilez handles Google OAuth registration, passwordless Google accounts, and standard email/password authentication.",
    category: "Security, Privacy & Best Practices",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Choosing between Google Sign-In and a dedicated email/password login affects how you verify and recover your account. Here is how both options work in Fiilez.",
    docAnchor: "otp-and-google",
    sections: [
      {
        id: "passwordless-google",
        heading: "How Google Sign-In Works for Students",
        paragraphs: [
          "When you register with Continue with Google, Fiilez verifies your Google ID token via Google Identity Services without asking you to create or share a separate password. New Google accounts still complete a quick 6-digit email OTP confirmation before entering workspaces.",
        ],
      },
      {
        id: "consistent-sign-in-method",
        heading: "Use the Same Sign-In Method You Registered With",
        paragraphs: [
          "Accounts created with email and password cannot bypass password login via Google Sign-In unless linked from Account Settings. Likewise, accounts created via Google Sign-In should continue using Continue with Google.",
        ],
      },
    ],
    relatedSlugs: [
      "account-recovery-and-otp-troubleshooting",
      "securing-shared-academic-files",
      "common-file-sharing-problems-and-solutions",
    ],
  },
];
