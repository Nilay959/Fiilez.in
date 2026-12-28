import React, { useEffect, useState } from "react";
import { BrandLogo } from "../components/BrandLogo";
import {
  Bug,
  Lightbulb,
  MessageSquare,
  HelpCircle,
  Mail,
  Shield,
  FileText,
  ArrowRight,
  Folder,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { User } from "../services/api";
import { FeedbackForm, FeedbackCategory } from "../components/FeedbackForm";
import WaveBackground from "../components/WaveBackground";
import { DocsView } from "../components/public/DocsView";
import { LearningCenterView } from "../components/public/LearningCenterView";
import { AdsterraDisplayBanner } from "../components/public/AdsterraAds";
import { PublicLink } from "../components/public/PublicLink";

export type PublicPageRoute =
  | "/feedback"
  | "/about"
  | "/contact"
  | "/privacy-policy"
  | "/terms"
  | "/faq"
  | "/docs"
  | "/learn";

interface PublicPageProps {
  route: PublicPageRoute | string;
  articleSlug?: string;
  user: User | null;
  isAuthenticated: boolean;
  onNavigate: (path: string) => void;
}

const SUPPORT_EMAIL = "collegefilez1818@gmail.com";

const FAQ_ITEMS = [
  {
    q: "Who can access files uploaded to a Fiilez group?",
    a: "Only authenticated members of that specific group can view, preview, or download its files. Files are stored in a private Cloudflare R2 bucket and accessed exclusively through authenticated API checks and short-lived presigned URLs.",
  },
  {
    q: "What file types and file sizes can I upload?",
    a: "You can upload PDFs, Word documents (.doc, .docx), PowerPoint presentations (.ppt, .pptx), spreadsheets (.xls, .xlsx, .csv), images, plain text, source code, and archives up to 50 MB per file. Files under 16 MB upload in a single direct transfer, while files 16 MB and larger use 5 MB multipart uploads automatically.",
  },
  {
    q: "How do group invitations work?",
    a: "Group members can share an invitation link or invite code from the Group Info drawer. Opening an invite link shows a preview of the group name, description, and member count. Signed-in users can join in one click, while signed-out users are guided through login or registration and returned to the group preview.",
  },
  {
    q: "Can I leave a group or remove a member?",
    a: "Yes. Any member can leave a group from the Group Info panel at any time. Group administrators can also remove members, which immediately revokes that user's access to the group's workspace and files.",
  },
  {
    q: "How does authentication and email verification work?",
    a: "Fiilez supports email/password registration and Google Sign-In. New accounts verify their email address with a 6-digit one-time verification code (OTP) before accessing workspaces. Administrator accounts always require email, password, and a 15-minute password re-authentication check.",
  },
  {
    q: "Is AI Study Notes currently available?",
    a: "AI Study Notes is temporarily paused in the live workspace while core file-sharing, upload reliability, and security features are prioritized. When active, it extracts text from supported documents and uses the Google Gemini API only when a user explicitly requests analysis.",
  },
  {
    q: "Do I need an account to submit feedback or report a bug?",
    a: "No. Anyone can submit bug reports, feature suggestions, or general questions on the public Feedback & Support page without signing in.",
  },
  {
    q: "What happens when I submit feedback?",
    a: "Your submission is saved in MongoDB with a unique reference ID, and an email notification is sent to the Fiilez support inbox for review. You can optionally attach a PNG, JPG, or WebP screenshot up to 5 MB.",
  },
  {
    q: "How can I delete my uploaded files or my account?",
    a: "File uploaders and group admins can delete individual files directly from the group workspace, which removes both the database record and the Cloudflare R2 object. You can also permanently delete your account from Account Settings.",
  },
];

const PRIVACY_TOC = [
  { id: "pp-1", label: "1. Account & Profile Information" },
  { id: "pp-2", label: "2. Password Hashing & Authentication" },
  { id: "pp-3", label: "3. MongoDB Atlas Data Storage" },
  { id: "pp-4", label: "4. Cloudflare R2 File Storage & Access" },
  { id: "pp-5", label: "5. Google OAuth & Email OTP" },
  { id: "pp-6", label: "6. AI Document Processing (When Enabled)" },
  { id: "pp-7", label: "7. Browser Storage (Local, Session, IndexedDB)" },
  { id: "pp-8", label: "8. Analytics, Cookies & Google AdSense" },
  { id: "pp-9", label: "9. Feedback & Support Submissions" },
  { id: "pp-10", label: "10. Data Retention & Deletion" },
  { id: "pp-11", label: "11. Security Practices" },
  { id: "pp-12", label: "12. Your Rights & Contact Information" },
];

const TERMS_TOC = [
  { id: "tos-1", label: "1. Account Responsibilities" },
  { id: "tos-2", label: "2. Acceptable and Prohibited Use" },
  { id: "tos-3", label: "3. Uploaded Content & Ownership" },
  { id: "tos-4", label: "4. Copyright & Infringement Reporting" },
  { id: "tos-5", label: "5. Group & File-Sharing Responsibilities" },
  { id: "tos-6", label: "6. Service Availability & Limitations" },
  { id: "tos-7", label: "7. AI-Generated Study Content Limitations" },
  { id: "tos-8", label: "8. Account Suspension & Termination" },
  { id: "tos-9", label: "9. Disclaimers & Limitation of Liability" },
  { id: "tos-10", label: "10. Contact Information" },
];

function PublicHeader({
  currentRoute,
  isAuthenticated,
  onNavigate,
}: {
  currentRoute: string;
  isAuthenticated: boolean;
  onNavigate: (path: string) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: Array<{ label: string; path: string }> = [
    { label: "Home", path: "/" },
    { label: "Learn", path: "/learn" },
    { label: "Documentation", path: "/docs" },
    { label: "About", path: "/about" },
    { label: "FAQ", path: "/faq" },
    { label: "Contact", path: "/contact" },
  ];

  const isNavActive = (path: string) =>
    path === "/learn"
      ? currentRoute === "/learn" || currentRoute.startsWith("/learn/")
      : currentRoute === path;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fs-public-header">
      <div className="fs-public-header-inner">
        <PublicLink
          href="/"
          className="fs-public-brand"
          onNavigate={onNavigate}
          onAfterClick={() => setMobileMenuOpen(false)}
          aria-label="Fiilez Home"
        >
          <BrandLogo size={26} />
          <span className="fs-public-brand-name">Fiilez</span>
        </PublicLink>

        <nav className="fs-public-nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <PublicLink
              key={item.path}
              href={item.path}
              className={`fs-public-nav-link ${isNavActive(item.path) ? "active" : ""}`}
              aria-current={isNavActive(item.path) ? "page" : undefined}
              onNavigate={onNavigate}
              onAfterClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </PublicLink>
          ))}
        </nav>

        <div className="fs-public-header-cta">
          {isAuthenticated ? (
            <PublicLink
              href="/app"
              className="fs-fb-btn-primary"
              onNavigate={onNavigate}
              onAfterClick={() => setMobileMenuOpen(false)}
            >
              <span>Open Workspace</span>
              <ArrowRight size={14} />
            </PublicLink>
          ) : (
            <>
              <PublicLink
                href="/login"
                className="fs-fb-btn-secondary fs-desktop-only-cta"
                onNavigate={onNavigate}
                onAfterClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </PublicLink>
              <PublicLink
                href="/register"
                className="fs-fb-btn-primary"
                onNavigate={onNavigate}
                onAfterClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </PublicLink>
            </>
          )}

          <button
            type="button"
            className="fs-public-mobile-toggle"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="fs-public-mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="fs-public-mobile-menu"
          className="fs-public-mobile-drawer"
          aria-label="Mobile navigation"
        >
          <div className="fs-public-mobile-links">
            {navLinks.map((item) => (
              <PublicLink
                key={item.path}
                href={item.path}
                className={`fs-public-mobile-link ${isNavActive(item.path) ? "active" : ""}`}
                aria-current={isNavActive(item.path) ? "page" : undefined}
                onNavigate={onNavigate}
                onAfterClick={() => setMobileMenuOpen(false)}
              >
                <span>{item.label}</span>
                <ChevronRight size={15} />
              </PublicLink>
            ))}
          </div>
          {!isAuthenticated && (
            <div className="fs-public-mobile-auth">
              <PublicLink
                href="/login"
                className="fs-fb-btn-secondary"
                onNavigate={onNavigate}
                onAfterClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </PublicLink>
              <PublicLink
                href="/register"
                className="fs-fb-btn-primary"
                onNavigate={onNavigate}
                onAfterClick={() => setMobileMenuOpen(false)}
              >
                Create Free Account
              </PublicLink>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}

function PublicFooter({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <footer className="fs-public-footer">
      <div className="fs-public-footer-inner">
        <div className="fs-public-footer-brand">
          <strong>Fiilez</strong>
          <p>
            Private academic group file sharing, fast document previews, and organized study
            workspaces built for students and cohorts.
          </p>
        </div>

        <div className="fs-public-footer-links">
          <div className="fs-public-footer-col">
            <span>Product</span>
            <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
            <PublicLink href="/docs" onNavigate={onNavigate}>Documentation</PublicLink>
            <PublicLink href="/about" onNavigate={onNavigate}>About Fiilez</PublicLink>
          </div>
          <div className="fs-public-footer-col">
            <span>Learning Centre</span>
            <PublicLink href="/learn" onNavigate={onNavigate}>All 35 Study Guides</PublicLink>
            <PublicLink href="/learn/organizing-college-study-materials" onNavigate={onNavigate}>
              Organizing Study Materials
            </PublicLink>
            <PublicLink href="/learn/create-and-manage-online-study-groups" onNavigate={onNavigate}>
              Managing Study Groups
            </PublicLink>
          </div>
          <div className="fs-public-footer-col">
            <span>Support</span>
            <PublicLink href="/faq" onNavigate={onNavigate}>FAQ</PublicLink>
            <PublicLink href="/feedback" onNavigate={onNavigate}>Feedback &amp; Support</PublicLink>
            <PublicLink href="/contact" onNavigate={onNavigate}>Contact</PublicLink>
          </div>
          <div className="fs-public-footer-col">
            <span>Legal</span>
            <PublicLink href="/privacy-policy" onNavigate={onNavigate}>Privacy Policy</PublicLink>
            <PublicLink href="/terms" onNavigate={onNavigate}>Terms of Service</PublicLink>
          </div>
        </div>
      </div>

      <div className="fs-public-footer-bottom">
        <span>© {new Date().getFullYear()} Fiilez</span>
        <span>Private &amp; Collaborative Academic File Sharing</span>
      </div>
    </footer>
  );
}

export function PublicPageView({
  route,
  articleSlug,
  user,
  isAuthenticated,
  onNavigate,
}: PublicPageProps) {
  const [feedbackCategory, setFeedbackCategory] = useState<FeedbackCategory>("bug");

  const selectFeedbackSection = (cat: FeedbackCategory) => {
    setFeedbackCategory(cat);
    const el = document.getElementById("feedback-form-section");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fs-public-page-root">
      <WaveBackground />
      <PublicHeader
        currentRoute={route}
        isAuthenticated={isAuthenticated}
        onNavigate={onNavigate}
      />

      <main className="fs-public-main">
        {route === "/feedback" && (
          <div className="fs-public-container">
            <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
              <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="fs-breadcrumb-current">Feedback &amp; Support</span>
            </nav>

            <section className="fs-public-hero">
              <span className="fs-public-eyebrow">FEEDBACK &amp; SUPPORT</span>
              <h1>Help us make Fiilez better</h1>
              <p>
                Found a bug, have an idea for a new workflow, or want to share general feedback?
                Submit a report below—no account required. Every report is saved securely with a
                unique reference ID and forwarded for review.
              </p>
            </section>

            {/* Three Quick Category Sections */}
            <section className="fs-public-cards-3" aria-label="Feedback options">
              <article className="fs-public-card">
                <div className="fs-public-card-icon"><Bug size={20} /></div>
                <h2>Report a Bug</h2>
                <p>
                  Tell us what you were doing, reproduction steps, and expected vs. actual
                  behaviour. Safe browser and screen context is captured automatically.
                </p>
                <button
                  type="button"
                  className="fs-public-card-action"
                  onClick={() => selectFeedbackSection("bug")}
                >
                  <span>Report a Bug</span>
                  <ArrowRight size={14} />
                </button>
              </article>

              <article className="fs-public-card">
                <div className="fs-public-card-icon"><Lightbulb size={20} /></div>
                <h2>Suggestions</h2>
                <p>
                  Share an idea that would improve study group collaboration, file organization,
                  or document preview workflows.
                </p>
                <button
                  type="button"
                  className="fs-public-card-action"
                  onClick={() => selectFeedbackSection("feature")}
                >
                  <span>Share a Suggestion</span>
                  <ArrowRight size={14} />
                </button>
              </article>

              <article className="fs-public-card">
                <div className="fs-public-card-icon"><MessageSquare size={20} /></div>
                <h2>General Feedback</h2>
                <p>
                  Share usability notes, performance observations, or general support questions
                  with the Fiilez team.
                </p>
                <button
                  type="button"
                  className="fs-public-card-action"
                  onClick={() => selectFeedbackSection("general")}
                >
                  <span>Send General Feedback</span>
                  <ArrowRight size={14} />
                </button>
              </article>
            </section>

            {/* Main Submission Form */}
            <section id="feedback-form-section" className="fs-public-panel">
              <div className="fs-public-panel-head">
                <h2>Submit Feedback</h2>
                <p>Attach an optional screenshot (PNG, JPG, or WebP up to 5 MB) if helpful.</p>
              </div>
              <FeedbackForm
                user={user}
                currentRoute="/feedback"
                initialCategory={feedbackCategory}
                onCategoryChange={setFeedbackCategory}
              />
            </section>

            {/* FAQ & Contact Support */}
            <section className="fs-public-grid-2">
              <div className="fs-public-panel">
                <div className="fs-public-panel-head">
                  <h2><HelpCircle size={18} /> Frequently Asked Questions</h2>
                </div>
                <div className="fs-public-faq-list">
                  {FAQ_ITEMS.slice(0, 4).map((item) => (
                    <div key={item.q} className="fs-public-faq-item">
                      <h3>{item.q}</h3>
                      <p>{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="fs-public-panel">
                <div className="fs-public-panel-head">
                  <h2><Mail size={18} /> Contact Support</h2>
                </div>
                <p className="fs-public-body-text">
                  All support inquiries and bug reports submitted through this form are logged in
                  our database with a tracking reference ID and delivered directly to the Fiilez
                  support inbox at{" "}
                  <a className="fs-public-inline-link" href={`mailto:${SUPPORT_EMAIL}`}>
                    {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
                <p className="fs-public-body-text">
                  If you include your email address, we can follow up using the Reply-To header
                  without exposing your address publicly.
                </p>
                <div className="fs-public-inline-links">
                  <PublicLink href="/docs" className="fs-fb-btn-secondary" onNavigate={onNavigate}>
                    Read Documentation
                  </PublicLink>
                  <PublicLink href="/faq" className="fs-fb-btn-secondary" onNavigate={onNavigate}>
                    View Full FAQ
                  </PublicLink>
                </div>
              </div>
            </section>
          </div>
        )}

        {route === "/about" && (
          <div className="fs-public-container">
            <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
              <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="fs-breadcrumb-current">About Fiilez</span>
            </nav>

            <section className="fs-public-hero">
              <span className="fs-public-eyebrow">ABOUT FIILEZ</span>
              <h1>Private, structured file sharing built for academic groups</h1>
              <p>
                Fiilez is a web-based academic collaboration workspace designed to replace scattered
                chat attachments and broken cloud links with dedicated, invite-only subject groups.
              </p>
            </section>

            <section className="fs-public-cards-3">
              <article className="fs-public-card">
                <div className="fs-public-card-icon"><Folder size={20} /></div>
                <h2>Group-Scoped Workspaces</h2>
                <p>
                  Create dedicated groups for courses, labs, or project teams. Only authenticated
                  members can view, search, preview, or upload materials inside a group.
                </p>
              </article>
              <article className="fs-public-card">
                <div className="fs-public-card-icon"><Shield size={20} /></div>
                <h2>Private Cloud Storage</h2>
                <p>
                  Every file, thumbnail, and avatar is stored in private Cloudflare R2 storage and
                  delivered only after server-side membership checks via short-lived presigned URLs.
                </p>
              </article>
              <article className="fs-public-card">
                <div className="fs-public-card-icon"><FileText size={20} /></div>
                <h2>Fast Previews &amp; Direct Uploads</h2>
                <p>
                  Upload files up to 50 MB directly from your browser to object storage, monitor
                  non-blocking background transfers, and preview PDFs, slides, and docs in-app.
                </p>
              </article>
            </section>

            <section className="fs-public-panel fs-public-prose">
              <h2>The Problem Fiilez Solves</h2>
              <p>
                College students routinely share lecture slides, lab manuals, handwritten PDFs, and
                exam prep notes across general messaging apps. Within days, key documents are buried
                under conversation, filenames become unrecognizable, and newcomers to a class cannot
                find earlier materials.
              </p>
              <p>
                Fiilez separates file storage from chat noise. Each subject or cohort gets a
                structured workspace with instant filename search, type filtering (PDFs,
                presentations, documents, images, and archives), visual thumbnails, and role-managed
                member access.
              </p>

              <h2>Who Fiilez Is For</h2>
              <ul className="fs-public-list">
                <li>
                  <strong>University &amp; College Students:</strong> Organizing semester notes,
                  lab sheets, and peer study guides in one shared space.
                </li>
                <li>
                  <strong>Project &amp; Capstone Teams:</strong> Keeping drafts, research PDFs, and
                  presentations accessible only to active team members.
                </li>
                <li>
                  <strong>Study Circles &amp; Peer Mentors:</strong> Sharing curated reference packs
                  via clean, revocable group invitation links.
                </li>
              </ul>

              <div className="fs-public-inline-links">
                <PublicLink href="/docs" className="fs-fb-btn-primary" onNavigate={onNavigate}>
                  <span>Read User Guide</span>
                  <ArrowRight size={14} />
                </PublicLink>
                <PublicLink href="/learn" className="fs-fb-btn-secondary" onNavigate={onNavigate}>
                  <span>Browse Learning Centre</span>
                </PublicLink>
              </div>
            </section>
          </div>
        )}

        {route === "/contact" && (
          <div className="fs-public-container">
            <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
              <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="fs-breadcrumb-current">Contact</span>
            </nav>

            <section className="fs-public-hero">
              <span className="fs-public-eyebrow">CONTACT &amp; SUPPORT</span>
              <h1>Get in touch with Fiilez</h1>
              <p>
                Reach the Fiilez team directly by email or use our public Feedback &amp; Support
                form to report bugs, request help, or suggest improvements.
              </p>
            </section>

            <section className="fs-public-grid-2">
              <article className="fs-public-panel">
                <div className="fs-public-panel-head">
                  <h2><Mail size={18} /> Direct Email Support</h2>
                </div>
                <p className="fs-public-body-text">
                  For account questions, privacy requests, copyright inquiries, or general support,
                  you can email the Fiilez maintainer directly:
                </p>
                <p className="fs-public-body-text">
                  <strong>Support Email:</strong>{" "}
                  <a className="fs-public-inline-link" href={`mailto:${SUPPORT_EMAIL}`}>
                    {SUPPORT_EMAIL}
                  </a>
                </p>
                <p className="fs-public-body-text">
                  When emailing about an account or group issue, please write from or mention your
                  registered account email (never share your password or OTP codes).
                </p>
              </article>

              <article className="fs-public-panel">
                <div className="fs-public-panel-head">
                  <h2><Bug size={18} /> Public Bug &amp; Feedback Form</h2>
                </div>
                <p className="fs-public-body-text">
                  For technical bugs or feature suggestions, the Feedback &amp; Support form logs your
                  submission in our database with a unique tracking ID, delivers it to{" "}
                  <a className="fs-public-inline-link" href={`mailto:${SUPPORT_EMAIL}`}>
                    {SUPPORT_EMAIL}
                  </a>
                  , and supports optional PNG, JPG, or WebP screenshots up to 5 MB.
                </p>
                <div className="fs-public-inline-links">
                  <PublicLink
                    href="/feedback"
                    className="fs-fb-btn-primary"
                    onNavigate={onNavigate}
                  >
                    <span>Open Feedback &amp; Support Form</span>
                    <ArrowRight size={14} />
                  </PublicLink>
                  <PublicLink
                    href="/faq"
                    className="fs-fb-btn-secondary"
                    onNavigate={onNavigate}
                  >
                    <span>Check FAQ</span>
                  </PublicLink>
                </div>
              </article>
            </section>
          </div>
        )}

        {route === "/faq" && (
          <div className="fs-public-container">
            <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
              <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="fs-breadcrumb-current">FAQ</span>
            </nav>

            <section className="fs-public-hero">
              <span className="fs-public-eyebrow">FAQ</span>
              <h1>Frequently Asked Questions</h1>
              <p>
                Clear answers about Fiilez study groups, file limits, private cloud storage,
                account verification, and support.
              </p>
            </section>

            <section className="fs-public-panel">
              <div className="fs-public-faq-list">
                {FAQ_ITEMS.map((item) => (
                  <div key={item.q} className="fs-public-faq-item">
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
              <div className="fs-public-inline-links" style={{ marginTop: 24 }}>
                <PublicLink href="/docs" className="fs-fb-btn-primary" onNavigate={onNavigate}>
                  <span>Open Full Documentation</span>
                  <ArrowRight size={14} />
                </PublicLink>
                <PublicLink href="/learn" className="fs-fb-btn-secondary" onNavigate={onNavigate}>
                  <span>Explore Study Guides</span>
                </PublicLink>
              </div>
            </section>
          </div>
        )}

        {route === "/docs" && <DocsView onNavigate={onNavigate} />}

        {(route === "/learn" || route.startsWith("/learn/")) && (
          <LearningCenterView articleSlug={articleSlug} onNavigate={onNavigate} />
        )}

        {route === "/privacy-policy" && (
          <div className="fs-public-container">
            <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
              <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="fs-breadcrumb-current">Privacy Policy</span>
            </nav>

            <section className="fs-public-hero">
              <span className="fs-public-eyebrow">PRIVACY POLICY</span>
              <h1>How Fiilez Collects, Uses, and Protects Your Data</h1>
              <p>
                Last Updated: December 25, 2026. This policy explains clearly what information Fiilez
                stores, how authentication and cloud storage operate, and how Google AdSense
                advertising cookies work on public pages.
              </p>
            </section>

            <section className="fs-public-panel fs-public-prose">
              <nav className="fs-inline-toc" aria-label="Privacy Policy table of contents">
                <div className="fs-inline-toc-title">Table of Contents</div>
                <ul className="fs-policy-toc-grid">
                  {PRIVACY_TOC.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <h2 id="pp-1">1. Account &amp; Profile Information</h2>
              <p>
                When you register for Fiilez, we collect your name, email address, and any optional
                academic profile details you choose to provide (such as department, semester,
                division, batch, or roll number). We also store account verification status,
                timestamps, and your role (<code>user</code> or <code>admin</code>).
              </p>

              <h2 id="pp-2">2. Password Hashing &amp; Authentication</h2>
              <p>
                Passwords are never stored in plaintext. Account passwords are hashed using{" "}
                <code>bcrypt</code> before storage. Authenticated sessions use signed JSON Web
                Tokens (JWT) with server-side <code>tokenVersion</code> checks so logging out or
                changing a password invalidates prior tokens. Administrator sessions additionally
                require a 15-minute password re-authentication token.
              </p>

              <h2 id="pp-3">3. MongoDB Atlas Data Storage</h2>
              <p>
                User profiles, group metadata, group memberships, invitation records, file metadata
                (original filename, MIME type, size, upload status), activity entries, and feedback
                submissions are stored in MongoDB Atlas.
              </p>

              <h2 id="pp-4">4. Cloudflare R2 File Storage &amp; Access</h2>
              <p>
                Uploaded files, generated WebP thumbnails, user profile avatars, and optional
                feedback screenshots are stored in private Cloudflare R2 object storage. Files are
                not publicly listed; access requires server-side authentication and group
                membership verification, after which short-lived presigned URLs are issued.
              </p>

              <h2 id="pp-5">5. Google OAuth &amp; Email OTP</h2>
              <p>
                If you choose <strong>Continue with Google</strong>, Fiilez uses Google Identity
                Services (<code>accounts.google.com/gsi/client</code>) to verify your Google ID token
                and retrieve your verified email address, name, and profile picture URL. Fiilez does
                not receive or store your Google account password. New accounts also verify their
                email address via a 6-digit one-time verification code (OTP) stored as an HMAC hash.
              </p>

              <h2 id="pp-6">6. AI Document Processing (When Enabled)</h2>
              <p>
                When the optional AI Study Assistant feature is enabled and you explicitly request
                document analysis or document Q&amp;A, extracted text from that document is sent to
                the Google Gemini API solely to generate your requested study notes or answers. No
                documents are sent to Gemini automatically without user action. Currently, AI Study
                Notes is paused in the live production workspace.
              </p>

              <h2 id="pp-7">7. Browser Storage (Local, Session, IndexedDB)</h2>
              <p>
                To keep the interface fast and responsive, Fiilez stores limited data in your
                browser:
              </p>
              <ul className="fs-public-list">
                <li>
                  <strong>Local Storage:</strong> Stores your authentication token, basic user
                  profile snapshot, and user-scoped workspace metadata caches.
                </li>
                <li>
                  <strong>Session Storage:</strong> Stores temporary post-login redirect paths,
                  pending email-verification state, and short-lived admin re-authentication tokens.
                </li>
                <li>
                  <strong>IndexedDB:</strong> Caches WebP file thumbnails (24-hour TTL in{" "}
                  <code>fs_thumbnail_cache_db</code>) and profile avatars locally so repeated
                  visits do not re-download identical images.
                </li>
              </ul>

              <h2 id="pp-8">8. Analytics, Cookies &amp; Google AdSense</h2>
              <p>
                Fiilez does <strong>not</strong> run third-party behavioral analytics trackers such
                as Google Analytics or Mixpanel. However, Fiilez integrates Google AdSense (
                <code>pagead2.googlesyndication.com</code>) on public pages. Third-party vendors,
                including Google, use cookies to serve ads based on a user&rsquo;s prior visits to
                this website or other websites. Google&rsquo;s use of advertising cookies enables it
                and its partners to serve ads to users based on their visit to Fiilez and/or other
                sites on the Internet.
              </p>
              <p>
                <strong>Opt-Out Controls:</strong> Users may opt out of personalized advertising by
                visiting{" "}
                <a
                  className="fs-public-inline-link"
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Ads Settings
                </a>
                . You can also opt out of some third-party vendors&rsquo; uses of cookies for
                personalized advertising by visiting{" "}
                <a
                  className="fs-public-inline-link"
                  href="https://optout.aboutads.info"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.aboutads.info
                </a>
                , or by adjusting cookie controls in your browser settings.
              </p>

              <h2 id="pp-9">9. Feedback &amp; Support Submissions</h2>
              <p>
                Submissions sent through the public Feedback &amp; Support form are stored in
                MongoDB with a reference ID and emailed to the Fiilez support inbox. If you
                provide an email address or screenshot, they are used strictly to investigate and
                respond to your report.
              </p>

              <h2 id="pp-10">10. Data Retention &amp; Deletion</h2>
              <p>
                Files remain in your group workspace until deleted by the uploader, a group
                administrator, or when the group itself is deleted. You can permanently delete your
                Fiilez account from <strong>Account Settings</strong>, or request assistance by
                contacting us. Specific fixed log retention windows are not automated across all
                server logs and should be confirmed directly with the maintainer if required.
              </p>

              <h2 id="pp-11">11. Security Practices</h2>
              <p>
                Fiilez protects traffic over HTTPS, validates group membership server-side on every
                file request, issues time-limited presigned storage URLs, and enforces password
                re-authentication for administrator routes. No internet service can guarantee
                absolute security, so avoid uploading highly sensitive personal identity documents.
              </p>

              <h2 id="pp-12">12. Your Rights &amp; Contact Information</h2>
              <p>
                You may review or update your profile details, change your password, leave groups,
                delete uploaded files, or delete your account directly inside Fiilez. For privacy
                questions or deletion requests, email{" "}
                <a className="fs-public-inline-link" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>{" "}
                or submit a request via{" "}
                <PublicLink
                  href="/feedback"
                  className="fs-public-inline-link-btn"
                  onNavigate={onNavigate}
                >
                  Feedback &amp; Support
                </PublicLink>
                . Review our{" "}
                <PublicLink
                  href="/terms"
                  className="fs-public-inline-link-btn"
                  onNavigate={onNavigate}
                >
                  Terms of Service
                </PublicLink>{" "}
                for usage rules.
              </p>
            </section>
          </div>
        )}

        {route === "/terms" && (
          <div className="fs-public-container">
            <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
              <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="fs-breadcrumb-current">Terms of Service</span>
            </nav>

            <section className="fs-public-hero">
              <span className="fs-public-eyebrow">TERMS OF SERVICE</span>
              <h1>Terms of Service</h1>
              <p>
                Last Updated: December 25, 2026. These terms explain your responsibilities,
                permitted use, content ownership, and service limitations when using Fiilez.
              </p>
            </section>

            <section className="fs-public-panel fs-public-prose">
              <nav className="fs-inline-toc" aria-label="Terms of Service table of contents">
                <div className="fs-inline-toc-title">Table of Contents</div>
                <ul className="fs-policy-toc-grid">
                  {TERMS_TOC.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <h2 id="tos-1">1. Account Responsibilities</h2>
              <p>
                You are responsible for maintaining the confidentiality of your login credentials,
                OTP verification codes, and account activity. Provide accurate registration
                information and notify us promptly if you suspect unauthorized access to your
                account.
              </p>

              <h2 id="tos-2">2. Acceptable and Prohibited Use</h2>
              <p>
                You agree to use Fiilez lawfully and respectfully. You must not attempt to bypass
                authentication, probe or exploit platform APIs, distribute malware or malicious
                executables, scrape private user data, upload unlawful material, or disrupt service
                availability for others.
              </p>

              <h2 id="tos-3">3. Uploaded Content &amp; Ownership</h2>
              <p>
                You retain ownership of original notes, documents, and materials you upload to
                Fiilez. By uploading a file into a group workspace, you grant authenticated members
                of that group permission to view, preview, and download the file within that group.
                You remain solely responsible for the content you upload.
              </p>

              <h2 id="tos-4">4. Copyright &amp; Infringement Reporting</h2>
              <p>
                You must only upload content that you created or have legal permission or academic
                authorization to share. Do not upload pirated textbooks, copyrighted commercial
                materials without permission, or confidential examination content you are prohibited
                from distributing. Copyright holders may report suspected infringement to{" "}
                <a className="fs-public-inline-link" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>

              <h2 id="tos-5">5. Group &amp; File-Sharing Responsibilities</h2>
              <p>
                Group creators and administrators are responsible for managing invitations and
                membership within their groups. Group admins may remove members or delete files at
                their discretion, and any member may leave a group at any time.
              </p>

              <h2 id="tos-6">6. Service Availability &amp; Limitations</h2>
              <p>
                Fiilez is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis.
                While we work to keep storage, previews, and authentication reliable, we do not
                guarantee uninterrupted availability and may adjust file size limits (currently 50 MB
                per file), storage quotas, or features to maintain platform stability. Always keep
                personal backups of critical academic work.
              </p>

              <h2 id="tos-7">7. AI-Generated Study Content Limitations</h2>
              <p>
                When AI Study Notes or document Q&amp;A features are enabled, outputs are generated
                automatically by third-party AI models and may contain inaccuracies or omissions. AI
                outputs are provided strictly as study aids—always verify formulas, citations, and
                facts against your primary course materials.
              </p>

              <h2 id="tos-8">8. Account Suspension &amp; Termination</h2>
              <p>
                Platform administrators may deactivate or remove accounts, groups, or files that
                violate these terms, abuse platform resources, or pose security risks. You may also
                delete your own account at any time from Account Settings.
              </p>

              <h2 id="tos-9">9. Disclaimers &amp; Limitation of Liability</h2>
              <p>
                To the extent permitted by applicable law, Fiilez disclaims implied warranties of
                merchantability, fitness for a particular purpose, and non-infringement, and is not
                liable for indirect, incidental, or consequential losses resulting from service
                interruptions or user-uploaded content.
              </p>

              <h2 id="tos-10">10. Contact Information</h2>
              <p>
                Questions about these Terms of Service or our{" "}
                <PublicLink
                  href="/privacy-policy"
                  className="fs-public-inline-link-btn"
                  onNavigate={onNavigate}
                >
                  Privacy Policy
                </PublicLink>{" "}
                can be sent to{" "}
                <a className="fs-public-inline-link" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>{" "}
                or submitted through our{" "}
                <PublicLink
                  href="/contact"
                  className="fs-public-inline-link-btn"
                  onNavigate={onNavigate}
                >
                  Contact page
                </PublicLink>
                .
              </p>
            </section>
          </div>
        )}
      </main>

      <div className="fs-bottom-banner-wrap is-public-pages">
        <AdsterraDisplayBanner routeKey="public-bottom-banner" className="fs-bottom-banner" />
      </div>

      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
}
