export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface SiteConfig {
  /** Primary publication name displayed in header, footer, and metadata */
  name: string;
  /** Short wordmark text shown in the header logo */
  logoText: string;
  /** Accent punctuation or suffix appended to the wordmark */
  logoAccent: string;
  /** Concise editorial tagline */
  tagline: string;
  /** Default meta description and footer introduction */
  description: string;
  /** Canonical base URL used for SEO, Open Graph, sitemap, and JSON-LD */
  url: string;
  /** Default Open Graph image path (relative to `public/` or absolute URL) */
  ogImage: string;
  /** Publication edition / issue label shown in subtle editorial chrome */
  issueLabel: string;
  /** Founding year displayed in copyright and about section */
  foundedYear: string;
  /** Primary header navigation links */
  nav: NavLink[];
  /** Footer link columns */
  footerNav: {
    heading: string;
    links: NavLink[];
  }[];
  /** Social media profiles */
  social: SocialLink[];
  /** Editorial desk and studio contact information */
  contact: {
    email: string;
    pressEmail: string;
    phone: string;
    address: string;
    hours: string;
  };
  /** Newsletter copy and demo configuration */
  newsletter: {
    eyebrow: string;
    heading: string;
    description: string;
    placeholder: string;
    buttonLabel: string;
    frequencyNote: string;
    successMessage: string;
  };
  /** Replaceable theme tokens mirrored in `app/globals.css` */
  theme: {
    background: string;
    surface: string;
    card: string;
    border: string;
    foreground: string;
    muted: string;
    subtle: string;
    accent: string;
    accentHover: string;
    accentSoft: string;
  };
  /** About preview copy shown on the homepage */
  aboutPreview: {
    eyebrow: string;
    heading: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    stats: {
      value: string;
      label: string;
    }[];
  };
  /** SEO author/creator metadata */
  metadata: {
    locale: string;
    twitterHandle: string;
    keywords: string[];
  };
}

/**
 * Centralized publication configuration.
 *
 * Customers can rebrand the entire template—name, logo, navigation,
 * contact details, social links, newsletter copy, and SEO defaults—
 * from this single file without editing layout components.
 */
export const siteConfig: SiteConfig = {
  name: "Morrow",
  logoText: "Morrow",
  logoAccent: ".",
  tagline: "Independent essays on architecture, craft, slow living, and modern culture.",
  description:
    "Morrow is an independent digital journal devoted to thoughtful architecture, enduring objects, quiet travel, and the rituals of deliberate living.",
  url: "https://morrowjournal.com",
  ogImage: "/images/article-adaptive-reuse.jpg",
  issueLabel: "Issue 14 · Autumn / Winter",
  foundedYear: "2021",
  nav: [
    { label: "Journal", href: "/blog" },
    { label: "Architecture", href: "/category/architecture" },
    { label: "Design & Craft", href: "/category/design-craft" },
    { label: "Slow Living", href: "/category/slow-living" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: [
    {
      heading: "Sections",
      links: [
        { label: "All Essays", href: "/blog" },
        { label: "Architecture", href: "/category/architecture" },
        { label: "Design & Craft", href: "/category/design-craft" },
        { label: "Slow Living", href: "/category/slow-living" },
        { label: "Culture", href: "/category/culture" },
        { label: "Table & Ritual", href: "/category/food-table" },
      ],
    },
    {
      heading: "Publication",
      links: [
        { label: "About Morrow", href: "/about" },
        { label: "Editorial Team", href: "/about#team" },
        { label: "Contact", href: "/contact" },
        { label: "Sitemap", href: "/sitemap.xml" },
      ],
    },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com", handle: "@morrowjournal" },
    { label: "X / Twitter", href: "https://x.com", handle: "@morrowjournal" },
    { label: "Pinterest", href: "https://pinterest.com", handle: "morrowjournal" },
    { label: "Are.na", href: "https://are.na", handle: "morrow-archive" },
  ],
  contact: {
    email: "hello@morrowjournal.com",
    pressEmail: "editors@morrowjournal.com",
    phone: "+45 33 14 28 90",
    address: "Bredgade 42, 2. sal, 1260 Copenhagen K, Denmark",
    hours: "Mon – Fri, 09:00 – 17:00 CET",
  },
  newsletter: {
    eyebrow: "The Sunday Dispatch",
    heading: "One quiet letter, every Sunday morning.",
    description:
      "Receive our latest essays, studio visits, and curated reading notes directly in your inbox—free from algorithmic noise.",
    placeholder: "Your email address",
    buttonLabel: "Subscribe",
    frequencyNote: "Demo template form — connect Mailchimp, Resend, or ConvertKit before launch.",
    successMessage:
      "Thank you for subscribing to the Sunday Dispatch. (Demo mode: no email was sent.)",
  },
  theme: {
    background: "#F7F4EE",
    surface: "#EFEAE0",
    card: "#FBF9F5",
    border: "#DED7C9",
    foreground: "#1E1C1A",
    muted: "#5C574F",
    subtle: "#857E73",
    accent: "#A65239",
    accentHover: "#8C412B",
    accentSoft: "#F1E3DC",
  },
  aboutPreview: {
    eyebrow: "About the Journal",
    heading: "Published slowly for readers who prefer depth over urgency.",
    body: "Founded in Copenhagen, Morrow brings together architects, craftspeople, writers, and photographers who document the spaces and habits worth keeping. Every story is researched carefully, edited by hand, and designed to read like print.",
    ctaLabel: "Read our philosophy",
    ctaHref: "/about",
    stats: [
      { value: "12", label: "Long-form essays in this edition" },
      { value: "4", label: "Independent contributors" },
      { value: "5", label: "Curated editorial desks" },
    ],
  },
  metadata: {
    locale: "en_US",
    twitterHandle: "@morrowjournal",
    keywords: [
      "editorial blog template",
      "architecture journal",
      "design and craft",
      "slow living magazine",
      "minimalist culture blog",
      "Next.js blog template",
    ],
  },
};
