export {
  ARTICLE_CATEGORIES,
  type ArticleCategory,
  type ArticleSection,
  type ArticleSubsection,
  type ArticleFaq,
  type LearningArticle,
} from "./articles/types";

import { LearningArticle } from "./articles/types";
import { FUNDAMENTALS_ARTICLES } from "./articles/fundamentals";
import { PRODUCTIVITY_ARTICLES } from "./articles/productivity";
import { COLLABORATION_ARTICLES } from "./articles/collaboration";
import { ORGANIZATION_ARTICLES } from "./articles/organization";
import { SECURITY_ARTICLES } from "./articles/security";
import { WORKFLOW_ARTICLES } from "./articles/workflows";

export function countArticleWords(article: LearningArticle): number {
  const parts: string[] = [
    article.title,
    article.summary,
    ...article.sections.flatMap((s) => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      ...(s.subsections || []).flatMap((sub) => [sub.title, sub.body]),
      s.tip || "",
    ]),
    ...(article.faqs || []).flatMap((f) => [f.q, f.a]),
  ];
  return parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

function withComputedReadTime(article: LearningArticle): LearningArticle {
  const words = countArticleWords(article);
  const mins = Math.max(1, Math.round(words / 200));
  return {
    ...article,
    readTime: `${mins} min read`,
  };
}

export const LEARNING_ARTICLES: LearningArticle[] = [
  ...FUNDAMENTALS_ARTICLES,
  ...PRODUCTIVITY_ARTICLES,
  ...COLLABORATION_ARTICLES,
  ...ORGANIZATION_ARTICLES,
  ...SECURITY_ARTICLES,
  ...WORKFLOW_ARTICLES,
].map(withComputedReadTime);

export function getArticleBySlug(slug: string): LearningArticle | undefined {
  return LEARNING_ARTICLES.find((article) => article.slug === slug);
}
