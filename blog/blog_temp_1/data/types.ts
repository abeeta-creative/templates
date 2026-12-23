export interface Category {
  slug: string;
  name: string;
  description: string;
  shortLabel: string;
  coverImage: string;
  coverAlt: string;
}

export interface Author {
  slug: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  longBio: string;
  avatar: string;
  email: string;
  social: {
    instagram?: string;
    twitter?: string;
    website?: string;
  };
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; style: "unordered" | "ordered"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "callout"; title: string; text: string };

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  categorySlug: string;
  authorSlug: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  featuredImage: string;
  featuredImageAlt: string;
  featuredImageCaption?: string;
  tags: string[];
  featured?: boolean;
  popular?: boolean;
  content: ArticleBlock[];
}
