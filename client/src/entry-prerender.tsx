import React from "react";
import { renderToString } from "react-dom/server";
import { LandingPage } from "./pages/LandingPage";
import { PublicPageView, PublicPageRoute } from "./pages/PublicPages";
import { LEARNING_ARTICLES, getArticleBySlug } from "./data/learningArticles";
import { ToastProvider } from "./components/Toast/ToastContext";

export interface PrerenderedRoute {
  path: string;
  html: string;
  title: string;
  description: string;
  canonical: string;
  ogType: "website" | "article";
  jsonLd: Record<string, unknown> | null;
  includeAdSenseInStaticHtml: boolean;
}

const PUBLIC_META: Record<PublicPageRoute, { title: string; description: string }> = {
  "/feedback": {
    title: "Feedback & Support | Fiilez",
    description:
      "Report a bug, share suggestions, or contact Fiilez support without needing an account.",
  },
  "/about": {
    title: "About Fiilez | Private Academic File Sharing",
    description:
      "Learn how Fiilez helps academic study groups organize course files, preview documents, and collaborate privately.",
  },
  "/contact": {
    title: "Contact & Support | Fiilez",
    description: "Get in touch with Fiilez support or submit a technical bug report.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Fiilez",
    description:
      "How Fiilez stores and processes account, group, file, AI study, and feedback data.",
  },
  "/terms": {
    title: "Terms of Service | Fiilez",
    description: "Terms of use for Fiilez academic workspaces and public support services.",
  },
  "/faq": {
    title: "Frequently Asked Questions | Fiilez",
    description:
      "Answers to common questions about Fiilez groups, 50 MB direct R2 uploads, authentication, and support.",
  },
  "/docs": {
    title: "Documentation & Guide | Fiilez",
    description:
      "Complete getting-started guide for Fiilez accounts, study groups, 50 MB direct uploads, previews, and troubleshooting.",
  },
  "/learn": {
    title: "Learning Center & Study Guides | Fiilez",
    description:
      "Practical guides on organizing college notes, managing study groups, formatting PDFs, and preparing for exams.",
  },
};

export function getPrerenderRoutes(): string[] {
  return [
    "/",
    "/docs",
    "/learn",
    "/about",
    "/faq",
    "/feedback",
    "/contact",
    "/privacy-policy",
    "/terms",
    ...LEARNING_ARTICLES.map((a) => `/learn/${a.slug}`),
  ];
}

export function renderPublicRoute(routePath: string): PrerenderedRoute {
  const normalized = routePath.toLowerCase().replace(/\/+$/, "") || "/";
  const canonical = `https://fiilez.in${normalized === "/" ? "/" : normalized}`;
  const noop = () => {};

  if (normalized === "/") {
    const html = renderToString(
      <ToastProvider>
        <LandingPage isAuthenticated={false} onNavigate={noop} />
      </ToastProvider>
    );
    return {
      path: "/",
      html,
      title: "Fiilez — Private Academic File Sharing",
      description:
        "Private collaborative file sharing, fast document previews, and organized study workspaces for college classes and study groups.",
      canonical,
      ogType: "website",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Fiilez",
        url: "https://fiilez.in",
        description:
          "Private collaborative file sharing and organized study workspaces for academic groups.",
      },
      // Keep base dist/index.html free of AdSense script so SPA auth/private fallbacks never receive it in raw HTML;
      // App.tsx injects AdSense dynamically on '/' after route verification.
      includeAdSenseInStaticHtml: false,
    };
  }

  const learnMatch = normalized.match(/^\/learn\/([a-z0-9-]+)$/);
  if (learnMatch) {
    const slug = learnMatch[1];
    const article = getArticleBySlug(slug);
    if (!article) {
      throw new Error(`Unknown article slug during prerender: ${slug}`);
    }
    const html = renderToString(
      <ToastProvider>
        <PublicPageView
          route={normalized}
          articleSlug={slug}
          user={null}
          isAuthenticated={false}
          onNavigate={noop}
        />
      </ToastProvider>
    );
    return {
      path: normalized,
      html,
      title: `${article.title} | Fiilez Learning Centre`,
      description: article.description,
      canonical,
      ogType: "article",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            headline: article.title,
            description: article.description,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            articleSection: article.category,
            author: { "@type": "Organization", name: "Fiilez" },
            publisher: { "@type": "Organization", name: "Fiilez", url: "https://fiilez.in" },
            mainEntityOfPage: canonical,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://fiilez.in/" },
              {
                "@type": "ListItem",
                position: 2,
                name: "Learning Centre",
                item: "https://fiilez.in/learn",
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonical },
            ],
          },
        ],
      },
      includeAdSenseInStaticHtml: true,
    };
  }

  const meta = PUBLIC_META[normalized as PublicPageRoute];
  if (!meta) {
    throw new Error(`Unsupported prerender route: ${normalized}`);
  }

  const html = renderToString(
    <ToastProvider>
      <PublicPageView
        route={normalized as PublicPageRoute}
        user={null}
        isAuthenticated={false}
        onNavigate={noop}
      />
    </ToastProvider>
  );

  const jsonLd =
    normalized === "/docs" || normalized === "/learn"
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://fiilez.in/" },
            {
              "@type": "ListItem",
              position: 2,
              name: normalized === "/docs" ? "Documentation" : "Learning Centre",
              item: canonical,
            },
          ],
        }
      : null;

  return {
    path: normalized,
    html,
    title: meta.title,
    description: meta.description,
    canonical,
    ogType: "website",
    jsonLd,
    includeAdSenseInStaticHtml: true,
  };
}
