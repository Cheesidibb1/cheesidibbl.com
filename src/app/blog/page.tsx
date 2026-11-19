import Link from "next/link";
import { getPosts } from "@/lib/content/registry";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-5xl px-6 pb-20 pt-28 md:px-8">
      <header className="mb-12">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-zinc-400">Blog</p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Build notes and experiments.</h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-300">
          Experiments, ideas, and whatever else is going on withing my mind. I write about the things I’m learning, the tools I’m using, and the ideas I’m exploring.
        </p>
      </header>

      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.slug} className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/60">
            {post.image ? (
              <div className="h-52 overflow-hidden border-b border-zinc-800">
                <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
              </div>
            ) : null}

            <div className="p-7">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-zinc-400">
                <span>{post.category ?? "Notes"}</span>
                <span>•</span>
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </div>

              <h2 className="text-2xl font-semibold text-white">
                <Link href={`/blog/${post.slug}`} className="hover:text-zinc-300">
                  {post.title}
                </Link>
              </h2>

              <p className="mt-4 text-base leading-7 text-zinc-300">{post.excerpt}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
                    #{tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-6 inline-flex items-center text-sm font-medium text-sky-300 transition hover:text-sky-200"
              >
                Read article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
