export type ArticleCategory =
  | "File Sharing Fundamentals"
  | "Student Productivity & Study Resources"
  | "Collaboration & Group Work"
  | "Digital Organization & File Management"
  | "Security, Privacy & Best Practices"
  | "AI, Documents & Modern Workflows";

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  "File Sharing Fundamentals",
  "Student Productivity & Study Resources",
  "Collaboration & Group Work",
  "Digital Organization & File Management",
  "Security, Privacy & Best Practices",
  "AI, Documents & Modern Workflows",
];

export interface ArticleSubsection {
  title: string;
  body: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subsections?: ArticleSubsection[];
  bullets?: string[];
  tip?: string;
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface LearningArticle {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  summary: string;
  sections: ArticleSection[];
  faqs?: ArticleFaq[];
  relatedSlugs: string[];
  docAnchor?: string;
}
