import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Lightbulb,
  Search,
  X,
} from "lucide-react";
import {
  ARTICLE_CATEGORIES,
  LEARNING_ARTICLES,
  LearningArticle,
  getArticleBySlug,
} from "../../data/learningArticles";
import { PublicLink } from "./PublicLink";
import {
  AdsterraDisplayBanner,
  AdsterraNativeBanner,
  AdsterraRoutePlacement,
} from "./AdsterraAds";

interface LearningCenterViewProps {
  articleSlug?: string;
  onNavigate: (path: string) => void;
}

export function LearningCenterView({
  articleSlug,
  onNavigate,
}: LearningCenterViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const activeArticle = useMemo(
    () => (articleSlug ? getArticleBySlug(articleSlug) : undefined),
    [articleSlug]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEARNING_ARTICLES.filter((article) => {
      const catMatch =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  if (articleSlug && !activeArticle) {
    return (
      <div className="fs-public-container">
        <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
          <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
          <ChevronRight size={14} aria-hidden="true" />
          <PublicLink href="/learn" onNavigate={onNavigate}>Learning Centre</PublicLink>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="fs-breadcrumb-current">Not Found</span>
        </nav>

        <section className="fs-public-panel">
          <div className="fs-public-panel-head">
            <h2><AlertCircle size={18} /> Guide Not Found</h2>
            <p>The study guide you requested could not be found.</p>
          </div>
          <PublicLink
            href="/learn"
            className="fs-fb-btn-primary"
            onNavigate={onNavigate}
          >
            <span>Browse All 35 Study Guides</span>
            <ArrowRight size={14} />
          </PublicLink>
        </section>
      </div>
    );
  }

  if (activeArticle) {
    const related = activeArticle.relatedSlugs
      .map((slug) => getArticleBySlug(slug))
      .filter((item): item is LearningArticle => Boolean(item));

    return (
      <div className="fs-public-container fs-article-container">
        <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
          <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
          <ChevronRight size={14} aria-hidden="true" />
          <PublicLink href="/learn" onNavigate={onNavigate}>Learning Centre</PublicLink>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="fs-breadcrumb-category">{activeArticle.category}</span>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="fs-breadcrumb-current">{activeArticle.title}</span>
        </nav>

        <div className="fs-article-breadcrumb">
          <PublicLink
            href="/learn"
            className="fs-public-card-action"
            onNavigate={onNavigate}
          >
            <ArrowLeft size={14} />
            <span>Back to Learning Centre</span>
          </PublicLink>
          <span className="fs-article-category-pill">{activeArticle.category}</span>
        </div>

        <article className="fs-public-panel fs-public-prose fs-article-body">
          <header className="fs-article-header">
            <h1>{activeArticle.title}</h1>
            <p className="fs-article-summary">{activeArticle.summary}</p>
            <div className="fs-article-meta">
              <span>
                <Clock size={14} /> {activeArticle.readTime}
              </span>
              <span>Updated {activeArticle.updatedAt}</span>
            </div>
          </header>

          {activeArticle.sections.length > 2 && (
            <nav className="fs-inline-toc" aria-label="Article table of contents">
              <div className="fs-inline-toc-title">In this guide</div>
              <ul>
                {activeArticle.sections.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`}>{sec.heading}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {activeArticle.sections.map((section, sectionIdx) => (
            <React.Fragment key={section.id}>
              <section id={section.id} className="fs-article-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                {section.subsections &&
                  section.subsections.map((sub) => (
                    <div key={sub.title} className="fs-article-subsection">
                      <h3>{sub.title}</h3>
                      <p>{sub.body}</p>
                    </div>
                  ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="fs-public-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.tip && (
                  <div className="fs-doc-callout is-info">
                    <div className="fs-doc-callout-icon">
                      <Lightbulb size={16} />
                    </div>
                    <div>
                      <strong>Practical Tip</strong>
                      <p>{section.tip}</p>
                    </div>
                  </div>
                )}
              </section>
              {sectionIdx === Math.min(1, activeArticle.sections.length - 1) && (
                <AdsterraNativeBanner
                  key={`native-${activeArticle.slug}`}
                  routeKey={activeArticle.slug}
                />
              )}
            </React.Fragment>
          ))}

          {activeArticle.faqs && activeArticle.faqs.length > 0 && (
            <section className="fs-article-faqs">
              <h2>Frequently Asked Questions</h2>
              <div className="fs-public-faq-list">
                {activeArticle.faqs.map((faq) => (
                  <div key={faq.q} className="fs-public-faq-item">
                    <h3>{faq.q}</h3>
                    <p>{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="fs-article-cta-box">
            <div>
              <h3>Put this guide into practice</h3>
              <p>
                Review the step-by-step product documentation or create a private group in Fiilez.
              </p>
            </div>
            <div className="fs-public-inline-links">
              <PublicLink
                href={
                  activeArticle.docAnchor
                    ? `/docs#${activeArticle.docAnchor}`
                    : "/docs"
                }
                className="fs-fb-btn-secondary"
                onNavigate={onNavigate}
              >
                <BookOpen size={14} />
                <span>Related Documentation</span>
              </PublicLink>
              <PublicLink
                href="/register"
                className="fs-fb-btn-primary"
                onNavigate={onNavigate}
              >
                <span>Get Started Free</span>
                <ArrowRight size={14} />
              </PublicLink>
            </div>
          </div>
        </article>

        <AdsterraDisplayBanner
          key={`display-${activeArticle.slug}`}
          routeKey={activeArticle.slug}
        />

        {related.length > 0 && (
          <section className="fs-related-articles" aria-label="Related guides">
            <h2>Related Study Guides</h2>
            <div className="fs-public-grid-2">
              {related.map((item) => (
                <article key={item.slug} className="fs-public-card">
                  <span className="fs-article-category-pill">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <PublicLink
                    href={`/learn/${item.slug}`}
                    className="fs-public-card-action"
                    onNavigate={onNavigate}
                  >
                    <span>Read guide ({item.readTime})</span>
                    <ArrowRight size={14} />
                  </PublicLink>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="fs-public-container">
      <nav className="fs-breadcrumbs" aria-label="Breadcrumb">
        <PublicLink href="/" onNavigate={onNavigate}>Home</PublicLink>
        <ChevronRight size={14} aria-hidden="true" />
        <span className="fs-breadcrumb-current">Learning Centre</span>
      </nav>

      <section className="fs-public-hero">
        <span className="fs-public-eyebrow">LEARNING CENTRE</span>
        <h1>Study, Organization &amp; File-Sharing Guides</h1>
        <p>
          Practical, original guides for students and study groups covering file organization,
          PDF formatting, group collaboration, cloud security, and modern study workflows.
        </p>
      </section>

      <div className="fs-learn-controls">
        <div className="fs-learn-search-wrap">
          <Search size={16} className="fs-learn-search-icon" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 35 guides (e.g., PDF, OTP, 50 MB, study group)..."
            aria-label="Search Learning Centre guides"
          />
          {searchQuery && (
            <button
              type="button"
              className="fs-learn-search-clear"
              aria-label="Clear search"
              onClick={() => setSearchQuery("")}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="fs-learn-filter-bar" role="tablist" aria-label="Article categories">
          {["All", ...ARTICLE_CATEGORIES].map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`fs-learn-filter-pill ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="fs-learn-count-row">
        <span>
          Showing <strong>{filteredArticles.length}</strong> of{" "}
          <strong>{LEARNING_ARTICLES.length}</strong> guides
        </span>
      </div>

      {filteredArticles.length === 0 ? (
        <section className="fs-public-panel">
          <div className="fs-public-panel-head">
            <h2>No matching guides</h2>
            <p>Try a different keyword or reset the category filter.</p>
          </div>
          <button
            type="button"
            className="fs-fb-btn-secondary"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
          >
            Reset Filters
          </button>
        </section>
      ) : (
        <section className="fs-public-grid-2" aria-label="Learning Centre articles">
          {filteredArticles.map((article) => (
            <article key={article.slug} className="fs-public-card fs-learn-card">
              <div className="fs-learn-card-top">
                <span className="fs-article-category-pill">{article.category}</span>
                <span className="fs-learn-read-time">{article.readTime}</span>
              </div>
              <h2>{article.title}</h2>
              <p>{article.description}</p>
              <PublicLink
                href={`/learn/${article.slug}`}
                className="fs-public-card-action"
                onNavigate={onNavigate}
              >
                <span>Read guide</span>
                <ArrowRight size={14} />
              </PublicLink>
            </article>
          ))}
        </section>
      )}

      <AdsterraRoutePlacement routePath="/learn" variant="public" />
    </div>
  );
}
