import { BlogPost } from "@/types/content";

const post: BlogPost = {
  id: "hello-world",
  slug: "hello-world",
  title: "Hello, world",
  excerpt: "A quick note on building with curiosity, shipping small experiments, and learning in public.",
  content: `I’ve been building a lot of small digital systems lately — interfaces, experiments, side projects, and little tools that help turn a rough idea into something real.

The key is to keep momentum high without losing the thread of the idea. Shipping early, learning fast, and understanding the trade-offs is usually a better path than waiting for the perfect version.

This blog is here as a place to capture those process notes, ideas, and experiments as they happen. The goal is not perfection; it’s clarity.

If something feels useful, build it. If it teaches you something, write it down. If it changes direction, follow the signal and keep moving.`,
  publishedAt: "2026-09-19",
  updatedAt: "2026-09-19",
  category: "Notes",
  tags: ["building", "process", "experiments"],
  author: "Cheesidibbl",
};

export default post;
