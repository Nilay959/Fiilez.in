import { LearningArticle } from "./types";

export const COLLABORATION_ARTICLES: LearningArticle[] = [
  {
    slug: "create-and-manage-online-study-groups",
    title: "How to Create and Manage Online Study Groups",
    description:
      "Learn how to set up invite-only study groups, onboard classmates with shareable invite links, assign responsibilities, and keep shared workspaces clutter-free.",
    category: "Collaboration & Group Work",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "An online study group works best when membership is intentional, roles are clear, and everyone knows what belongs in the workspace. Follow this blueprint to run productive peer groups.",
    docAnchor: "creating-groups",
    sections: [
      {
        id: "clear-scope",
        heading: "Start With Clear Scope and Naming",
        paragraphs: [
          "A group named 'Study' quickly turns into a dumping ground. Give each workspace a specific scope—such as 'Sem-4 Computer Networks (Div B)' or 'Gate 2027 Peer Prep'—along with a short description explaining what members should upload.",
          "Narrower groups keep notifications relevant and ensure members only see files for courses or projects they actually share.",
        ],
      },
      {
        id: "invite-safely",
        heading: "Invite Classmates Safely Using Group Links",
        paragraphs: [
          "Instead of manually adding dozens of emails, use the group's invitation link or invite code from the Group Info panel. Anyone who opens an invite link sees a preview of the group name, description, and member count before joining.",
          "If a user is signed out, they are guided through sign-in or registration first and returned directly to the invitation preview so they can join in one click.",
        ],
      },
      {
        id: "accurate-membership",
        heading: "Keep Membership Accurate Over Time",
        paragraphs: [
          "At the start of a new semester or project phase, review the member list inside Group Info. Group admins can remove inactive or unintended members, and members who no longer need access can leave the group on their own at any time.",
          "Once a member is removed or leaves, their access to the group's workspace and private R2 download links is revoked immediately.",
        ],
      },
      {
        id: "upload-etiquette",
        heading: "Establish Simple Upload Etiquette",
        paragraphs: [
          "Agree on two lightweight rules with your peers: check whether a file has already been uploaded before posting a duplicate, and use readable filenames so others can find it via search.",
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
      "How to collaborate openly with peers while respecting copyright, academic integrity rules, and private group boundaries.",
    category: "Collaboration & Group Work",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Collaborative file sharing helps whole cohorts learn faster, but responsible sharing protects you, your classmates, and your institution's academic policies.",
    docAnchor: "inviting-members",
    sections: [
      {
        id: "original-notes",
        heading: "Share Original Notes and Authorized Course Handouts",
        paragraphs: [
          "The most valuable resources in any student workspace are student-written summaries, solved tutorial walkthroughs, formula sheets, lab setup guides, and instructor-distributed handouts.",
          "Avoid uploading pirated commercial textbooks, paid test banks, or copyrighted material that you do not have permission to redistribute.",
        ],
      },
      {
        id: "group-boundaries",
        heading: "Respect Group Privacy and Invite Boundaries",
        paragraphs: [
          "Fiilez groups are private by default—only authenticated members of a group can view or download its files. Before sharing a group invite link in a larger channel, check with the group creator or admin so private project files are not exposed beyond the intended team.",
        ],
      },
      {
        id: "attribution-and-drafts",
        heading: "Attribute Collaborators and Distinguish Drafts",
        paragraphs: [
          "When sharing solved past-paper attempts or peer-written study guides, note clearly that they are student-prepared notes rather than official answer keys. Adding a quick version tag or author credit helps classmates verify concepts and report corrections.",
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
      "Design a long-lived subject library where an entire class or cohort contributes clean notes, lab templates, and exam prep packs without chaos.",
    category: "Collaboration & Group Work",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "When 40 classmates share one workspace, structure matters. A few clear conventions turn a crowded folder into a high-trust class library everyone relies on.",
    sections: [
      {
        id: "subject-first-groups",
        heading: "Organize Groups by Course or Cohort",
        paragraphs: [
          "Create one Fiilez group per course or division rather than dumping all four semesters into a single room. Course-scoped groups keep search results relevant and let students leave completed classes cleanly without losing access to active ones.",
        ],
      },
      {
        id: "curators-and-quality",
        heading: "Appoint Two Group Admins for Light Curation",
        paragraphs: [
          "Have one or two reliable peers act as group moderators. Once a week, they can delete accidental duplicates, remove blurry unreadable scans, and confirm filenames follow the group's agreed naming pattern.",
        ],
      },
      {
        id: "filter-by-uploader",
        heading: "Use Uploader Filters and Search Together",
        paragraphs: [
          "In Fiilez, you can filter a group's files by uploader or search by filename keyword. Encouraging consistent prefixes like `Syllabus_`, `Lec-05_`, and `PastPaper_` makes retrieval effortless for everyone.",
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
      "How group admins and members control who enters a workspace, revoke old invites, remove members, or leave groups cleanly.",
    category: "Collaboration & Group Work",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Good collaboration requires both easy onboarding for teammates and reliable offboarding when someone leaves a project or course.",
    docAnchor: "managing-membership",
    sections: [
      {
        id: "admin-vs-member",
        heading: "Group Admin vs. Member Capabilities",
        paragraphs: [
          "Every group creator starts as a group administrator. Admins can manage group invitations, remove members from the group, delete files inside the group, or delete the group workspace itself. Regular members can upload files, preview/download group files, delete their own uploads, and leave the group at any time.",
        ],
      },
      {
        id: "revoking-and-removing",
        heading: "What Happens When Someone Leaves or Is Removed",
        paragraphs: [
          "In Fiilez, removing a member deletes their GroupMember record in MongoDB immediately. The group disappears from their dashboard on refresh, and any direct API or download request to that group returns an access-denied response.",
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
      "Keep literature review PDFs, experiment logs, slide decks, and final deliverables structured across a multi-month student project.",
    category: "Collaboration & Group Work",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Long-term capstone teams accumulate dozens of reference papers, architecture diagrams, and presentation revisions. A dedicated team group prevents lost citations and version mix-ups.",
    sections: [
      {
        id: "literature-naming",
        heading: "Name Reference Papers by Author and Year",
        paragraphs: [
          "Files downloaded from journals often have cryptic names like `1-s2.0-S016412122300112X-main.pdf`. Rename papers before uploading—for example `2024_Zhang_DistributedConsensus.pdf`—so teammates can cite them immediately.",
        ],
      },
      {
        id: "milestone-checkpoints",
        heading: "Tag Deliverables by Review Milestone",
        paragraphs: [
          "Prefix team slides and reports with the review stage (`M1_Proposal_Slides.pptx`, `M2_Midterm_Report_v3.pdf`, `Final_Defense_Deck.pptx`) so everyone presents from the same approved file.",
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
      "A quick checklist for welcoming late-joining students into a study group so they find the syllabus, core notes, and rules right away.",
    category: "Collaboration & Group Work",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    summary:
      "Students often switch electives or join project groups two or three weeks into the term. A clean group setup lets them catch up in minutes without spamming the team.",
    sections: [
      {
        id: "keep-core-docs-findable",
        heading: "Ensure the Syllabus and Schedule Are Easy to Find",
        paragraphs: [
          "Keep the official course syllabus prefixed with `00_Syllabus_` so a new member can type `Syllabus` in the group search bar and immediately understand course topics and grading weights.",
        ],
      },
      {
        id: "share-invite-with-context",
        heading: "Send the Invite Link With a One-Line Naming Note",
        paragraphs: [
          "When sharing your Fiilez `/invite/...` link with a new classmate, include one sentence explaining your filename convention so their first upload fits cleanly alongside existing files.",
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
