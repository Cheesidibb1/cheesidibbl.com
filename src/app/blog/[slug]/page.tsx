import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/content/registry";
import { renderMarkdown } from "@/lib/markdown";
import siteConfig from "@/content/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const html = renderMarkdown(post.content);

  return (
    <article className="mx-auto max-w-3xl px-6 pb-20 pt-28 md:px-8">
      <Link href="/blog" className="mb-6 inline-flex text-sm text-zinc-400 transition hover:text-white">
        ← Back to blog
      </Link>

      <header className="mb-10 border-b border-zinc-800 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
          {post.category ?? "Notes"}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {post.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
          <time dateTime={post.publishedAt}>
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          {post.author ? <span>•</span> : null}
          {post.author ? <span>{post.author}</span> : null}
        </div>
      </header>

      {post.image ? (
        <img
          src={post.image}
          alt={post.title}
          className="mb-8 h-72 w-full rounded-3xl border border-zinc-800 object-cover"
        />
      ) : null}

      <div className="markdown-content max-w-none text-lg leading-8 text-zinc-200">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
}
