import { BLOG_URL } from "@/lib/site";

export type BlogCard = {
  id: number;
  title: string;
  excerpt: string;
  link: string;
  date: string;
  dateLabel: string;
  category: string;
  image: string | null;
  minutes: number;
};

type WpRendered = { rendered: string };
type WpPost = {
  id: number;
  date: string;
  link: string;
  title: WpRendered;
  excerpt: WpRendered;
  content?: WpRendered;
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url?: string; media_details?: { sizes?: Record<string, { source_url?: string }> } }>;
    "wp:term"?: Array<Array<{ taxonomy?: string; name?: string }>>;
  };
};

function stripHtml(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&#8217;/g, "\u2019")
    .replace(/&#8381;/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeEntities(text: string) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&rsquo;|&rsquor;/g, "\u2019")
    .replace(/&lsquo;/g, "\u2018")
    .replace(/&rdquo;/g, "\u201D")
    .replace(/&ldquo;/g, "\u201C")
    .replace(/&mdash;/g, "\u2014")
    .replace(/&ndash;/g, "\u2013")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function readMinutes(post: WpPost) {
  const body = stripHtml(post.content?.rendered || post.excerpt?.rendered || "");
  const words = body ? body.split(/\s+/).filter(Boolean).length : 0;
  return Math.max(1, Math.round(words / 200) || 1);
}

function pickImage(post: WpPost) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  if (!media) return null;
  const sizes = media.media_details?.sizes;
  return (
    sizes?.medium_large?.source_url ||
    sizes?.large?.source_url ||
    sizes?.medium?.source_url ||
    media.source_url ||
    null
  );
}

function pickCategory(post: WpPost) {
  const groups = post._embedded?.["wp:term"] || [];
  for (const group of groups) {
    const cat = group.find((term) => term.taxonomy === "category" && term.name);
    if (cat?.name) return decodeEntities(cat.name);
  }
  return "";
}

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function toCard(post: WpPost): BlogCard {
  const excerpt = decodeEntities(stripHtml(post.excerpt?.rendered || "")).slice(0, 160);
  return {
    id: post.id,
    title: decodeEntities(stripHtml(post.title?.rendered || "")),
    excerpt,
    link: post.link,
    date: post.date,
    dateLabel: formatDate(post.date),
    category: pickCategory(post),
    image: pickImage(post),
    minutes: readMinutes(post),
  };
}

export async function fetchBlogCards(limit = 6): Promise<BlogCard[]> {
  const base = BLOG_URL.replace(/\/$/, "");
  const url = `${base}/wp-json/wp/v2/posts?per_page=${Math.min(Math.max(limit, 1), 12)}&_embed=1&status=publish`;
  const res = await fetch(url, {
    next: { revalidate: 600 },
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Blog API ${res.status}`);
  }
  const posts = (await res.json()) as WpPost[];
  return posts.map(toCard);
}
