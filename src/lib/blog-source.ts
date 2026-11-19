import type { BlogPost } from "@/types/content";

const blogSourceUrl =
  process.env.BLOG_SOURCE_URL ??
  process.env.NEXT_PUBLIC_BLOG_SOURCE_URL ??
  "http://localhost:3001/api/posts";

export async function getRemoteMarkdownPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(blogSourceUrl, {
      cache: "no-store",
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as Array<{
      slug: string;
      title: string;
      excerpt?: string;
      content?: string;
      publishedAt?: string;
      updatedAt?: string;
      tags?: string[];
      category?: string;
      author?: string;
      image?: string;
    }>;

    return payload.map((post) => ({
      id: post.slug,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt ?? "",
      content: post.content ?? "",
      category: post.category,
      publishedAt: post.publishedAt ?? new Date().toISOString(),
      updatedAt: post.updatedAt,
      tags: post.tags ?? [],
      author: post.author,
      image: post.image,
    }));
  } catch {
    return [];
  }
}
