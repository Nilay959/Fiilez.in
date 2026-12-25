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

export const LEARNING_ARTICLES: LearningArticle[] = [
  ...FUNDAMENTALS_ARTICLES,
  ...PRODUCTIVITY_ARTICLES,
  ...COLLABORATION_ARTICLES,
  ...ORGANIZATION_ARTICLES,
  ...SECURITY_ARTICLES,
  ...WORKFLOW_ARTICLES,
];

export function getArticleBySlug(slug: string): LearningArticle | undefined {
  return LEARNING_ARTICLES.find((article) => article.slug === slug);
}
