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
  console.log("\n🧪 Creating a new experiment\n");

  const title = await question("Experiment title: ");
  const slug = await question("Slug (url-friendly, e.g., my-experiment): ");
  const shortDescription = await question("Short description (one line): ");
  const description = await question("Full description: ");
  
  const category = await question(
    "Category (ai, weather, software, hardware, minecraft, homelab, media, other): "
  );
  
  const status = await question(
    "Status (active, experimental, paused, abandoned, completed): "
  );
  
  const year = await question("Year (e.g., 2024): ");
  const technologies = await question(
    "Technologies (comma-separated, e.g., React, TypeScript, Node.js): "
  );
  
  const github = await question("GitHub URL (optional, press Enter to skip): ");
  const demo = await question("Demo URL (optional, press Enter to skip): ");

  const experimentDir = path.join(process.cwd(), "src", "content", "experiments", slug);

  if (fs.existsSync(experimentDir)) {
    console.error(`\n❌ Error: Experiment directory "${slug}" already exists.`);
    rl.close();
    process.exit(1);
  }

  fs.mkdirSync(experimentDir, { recursive: true });
  fs.mkdirSync(path.join(experimentDir, "images"), { recursive: true });

  const experimentContent = `import { Experiment } from "@/types/content";

const experiment: Experiment = {
  id: "${slug}",
  slug: "${slug}",
  title: "${title}",
  shortDescription: "${shortDescription}",
  description: \`${description}\`,
  status: "${status}" as const,
  category: "${category}" as const,
  year: ${parseInt(year) || new Date().getFullYear()},
  technologies: [${technologies.split(",").map((t) => `"${t.trim()}"`).join(", ")}],
  tags: [],${github ? `\n  links: {\n    github: "${github}",${demo ? `\n    demo: "${demo}",` : ""}\n  },` : ""}
  images: {
    thumbnail: "/images/experiments/${slug}/thumbnail.png",
  },
};

export default experiment;
`;

  fs.writeFileSync(path.join(experimentDir, "experiment.ts"), experimentContent);

  const readmeContent = `# ${title}

${shortDescription}

## Description

${description}

## Technologies

${technologies.split(",").map((t) => `- ${t.trim()}`).join("\n")}

## Status

${status}

## Year

${year}

## Links

${github ? `- GitHub: ${github}` : ""}
${demo ? `- Demo: ${demo}` : ""}

## Images

Add your experiment images to the \`images/\` directory:
- \`thumbnail.png\` - Main thumbnail for the experiment card
- Additional screenshots for the gallery

## Notes

This is an experiment - it may be incomplete, experimental, or a work in progress.
`;

  fs.writeFileSync(path.join(experimentDir, "README.md"), readmeContent);

  console.log(`\n✅ Experiment "${title}" created successfully!`);
  console.log(`📁 Location: src/content/experiments/${slug}/`);
  console.log(`\nNext steps:`);
  console.log(`1. Add images to src/content/experiments/${slug}/images/`);
  console.log(`2. Update the experiment configuration in src/content/experiments/${slug}/experiment.ts`);
  console.log(`3. Run \`npm run dev\` to see your experiment\n`);

  rl.close();
}

main().catch((error) => {
  console.error("Error:", error);
  rl.close();
  process.exit(1);
});
