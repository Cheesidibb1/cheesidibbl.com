#!/usr/bin/env node

import * as fs from "fs";
import * as path from "path";
import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function main() {
  console.log("\n✍️ Creating a new blog post\n");

  const title = await question("Post title: ");
  const slug = await question("Slug (url-friendly, e.g., shipping-a-tool): ");
  const excerpt = await question("Excerpt (one sentence): ");
  const category = await question("Category (default: Notes): ");
  const publishedAt = await question("Published date (YYYY-MM-DD, default: today): ");
  const author = await question("Author (default: Cheesidibbl): ");
  const tagsInput = await question("Tags (comma-separated, e.g., ai, ux, process): ");
  const content = await question("Content (plain text, press Enter to add a default starter text): ");

  const finalSlug = slug.trim();
  const postDir = path.join(process.cwd(), "src", "content", "blog", finalSlug);

  if (fs.existsSync(postDir)) {
    console.error(`\n❌ Error: Blog post directory "${finalSlug}" already exists.`);
    rl.close();
    process.exit(1);
  }

  const safeDate = publishedAt.trim() || new Date().toISOString().slice(0, 10);
  const safeCategory = category.trim() || "Notes";
  const safeAuthor = author.trim() || "Cheesidibbl";
  const safeTags = tagsInput
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const blogContent = content.trim() || `A short note on the idea behind this post.

I wanted to capture the thinking here before it disappeared into the next sprint.

This work took a few iterations, and each one clarified what mattered most.

The final takeaway is simple: keep the experiments small, keep the signal honest, and let the work teach you what it actually needs to become.`;

  fs.mkdirSync(postDir, { recursive: true });

  const fileContent = `import { BlogPost } from "@/types/content";

const post: BlogPost = {
  id: "${finalSlug}",
  slug: "${finalSlug}",
  title: "${title}",
  excerpt: "${excerpt}",
  content: \`${blogContent}\`,
  publishedAt: "${safeDate}",
  category: "${safeCategory}",
  tags: [${safeTags.map((tag) => `"${tag}"`).join(", ") || '"notes"'}],
  author: "${safeAuthor}",
};

export default post;
`;

  fs.writeFileSync(path.join(postDir, "post.ts"), fileContent);

  const registryPath = path.join(process.cwd(), "src", "lib", "content", "registry.ts");
  const registryText = fs.readFileSync(registryPath, "utf8");
  const importName = finalSlug.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  const importLine = `import ${importName}Post from "../../content/blog/${finalSlug}/post";`;

  const updatedText = registryText.includes(importLine)
    ? registryText
    : registryText.replace(
        'import helloWorldPost from "../../content/blog/hello-world/post";\n',
        `${importLine}\nimport helloWorldPost from "../../content/blog/hello-world/post";\n`
      );

  const arrayBlock = 'const blogPostImports: BlogPostImport[] = [\n  helloWorldPost,\n];';
  const newArrayBlock = `const blogPostImports: BlogPostImport[] = [\n  helloWorldPost,\n  ${importName}Post,\n];`;
  const finalRegistryText = updatedText.includes(arrayBlock)
    ? updatedText.replace(arrayBlock, newArrayBlock)
    : updatedText;

  fs.writeFileSync(registryPath, finalRegistryText);

  console.log(`\n✅ Blog post "${title}" created successfully!`);
  console.log(`📁 Location: src/content/blog/${finalSlug}/post.ts`);
  console.log(`🔁 It has been added to the content registry automatically.`);
  console.log(`\nRun \`npm run dev\` to preview it at /blog/${finalSlug}`);

  rl.close();
}

main().catch((error) => {
  console.error("Error:", error);
  rl.close();
  process.exit(1);
});
