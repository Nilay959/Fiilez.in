import React, { useEffect, useState } from "react";
import { AlertTriangle, ArrowRight, ChevronRight, Info } from "lucide-react";
import { DOC_SECTIONS, DocSection } from "../../data/docsContent";
import { PublicLink } from "./PublicLink";

interface DocsViewProps {
  onNavigate: (path: string) => void;
}

const DOC_GROUPS: DocSection["group"][] = [
  "Basics",
  "Groups",
  "Files & Storage",
  "Safety & Help",
];

export function DocsView({ onNavigate }: DocsViewProps) {
  const [activeId, setActiveId] = useState<string>(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hashId = window.location.hash.replace(/^#/, "");
      if (DOC_SECTIONS.some((s) => s.id === hashId)) return hashId;
    }
    return DOC_SECTIONS[0].id;
  });

  useEffect(() => {
    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (DOC_SECTIONS.some((s) => s.id === hashId)) {
        setActiveId(hashId);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const selectSection = (id: string) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeSection = DOC_SECTIONS.find((s) => s.id === activeId) || DOC_SECTIONS[0];

  return (
    <div className="fs-public-container">
      <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
        <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
        <ChevronRight size={14} aria-hidden="true" />
        <span>Documentation</span>
        <ChevronRight size={14} aria-hidden="true" />
        <span className="fs-breadcrumb-current">{activeSection.title}</span>
      </nav>

      <section className="fs-public-hero">
        <span className="fs-public-eyebrow">DOCUMENTATION</span>
        <h1>Fiilez User Guide &amp; Reference</h1>
        <p>
          Step-by-step documentation for accounts, study groups, direct-to-cloud uploads,
          previews, security, and troubleshooting.
        </p>
      </section>

      {/* Mobile section selector */}
      <div className="fs-docs-mobile-jump">
        <label htmlFor="fs-docs-mobile-select">Jump to section</label>
        <select
          id="fs-docs-mobile-select"
          value={activeId}
          onChange={(e) => selectSection(e.target.value)}
        >
          {DOC_SECTIONS.map((sec) => (
            <option key={sec.id} value={sec.id}>
              {sec.group} — {sec.title}
            </option>
          ))}
        </select>
      </div>

      <div className="fs-docs-layout">
        <aside className="fs-docs-sidebar" aria-label="Documentation sections">
          {DOC_GROUPS.map((group) => (
            <div key={group} className="fs-docs-nav-group">
              <div className="fs-docs-nav-group-title">{group}</div>
              {DOC_SECTIONS.filter((s) => s.group === group).map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  className={`fs-docs-nav-link ${activeId === sec.id ? "active" : ""}`}
                  onClick={() => selectSection(sec.id)}
                >
                  {sec.title}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <div className="fs-docs-content">
          {DOC_SECTIONS.map((sec) => (
            <article
              key={sec.id}
              id={sec.id}
              className={`fs-public-panel fs-public-prose fs-doc-section-card ${
                activeId === sec.id ? "is-active" : ""
              }`}
              onFocus={() => setActiveId(sec.id)}
            >
              <span className="fs-doc-group-badge">{sec.group}</span>
              <h2>{sec.title}</h2>
              <p className="fs-doc-summary">{sec.summary}</p>

              {sec.steps && sec.steps.length > 0 && (
                <ol className="fs-doc-steps">
                  {sec.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}

              {sec.paragraphs?.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="fs-public-list">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.callout && (
                <div className={`fs-doc-callout is-${sec.callout.variant}`}>
                  <div className="fs-doc-callout-icon">
                    {sec.callout.variant === "warning" ? (
                      <AlertTriangle size={16} />
                    ) : (
                      <Info size={16} />
                    )}
                  </div>
                  <div>
                    <strong>{sec.callout.title}</strong>
                    <p>{sec.callout.text}</p>
                  </div>
                </div>
              )}

              {sec.relatedLinks && sec.relatedLinks.length > 0 && (
                <div className="fs-doc-related-links">
                  {sec.relatedLinks.map((link) =>
                    link.path.startsWith("#") ? (
                      <a
                        key={link.label}
                        href={link.path}
                        className="fs-public-card-action"
                        onClick={(e) => {
                          e.preventDefault();
                          selectSection(link.path.slice(1));
                        }}
                      >
                        <span>{link.label}</span>
                        <ArrowRight size={13} />
                      </a>
                    ) : (
                      <PublicLink
                        key={link.label}
                        href={link.path}
                        className="fs-public-card-action"
                        onNavigate={onNavigate}
                      >
                        <span>{link.label}</span>
                        <ArrowRight size={13} />
                      </PublicLink>
                    )
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
