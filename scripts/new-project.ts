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

function getUptimeMonitorId(url: string): number | undefined {
  const match = url.match(/\/dashboard\/(\d+)(?:[/?#]|$)/);
  return match ? Number(match[1]) : undefined;
}

async function main() {
  console.log("\n🚀 Creating a new project\n");

  const title = await question("Project title: ");
  const slug = await question("Slug (url-friendly, e.g., my-project): ");
  const shortDescription = await question("Short description (one line): ");
  const description = await question("Full description: ");
  
  const category = await question(
    "Category (ai, weather, software, hardware, minecraft, homelab, media, other): "
  );
  
  const status = await question(
    "Status (active, completed, paused, experimental, abandoned): "
  );
  
  const year = await question("Year (e.g., 2024): ");
  const technologies = await question(
    "Technologies (comma-separated, e.g., React, TypeScript, Node.js): "
  );
  
  const github = await question("GitHub URL (optional, press Enter to skip): ");
  const demo = await question("Demo URL (optional, press Enter to skip): ");
  const website = await question("Website URL (optional, press Enter to skip): ");
  const documentation = await question(
    "Documentation URL (optional, press Enter to skip): "
  );
  const uptimeUrl = await question(
    "Uptime Kuma dashboard URL (optional, e.g., http://192.168.0.25:3001/dashboard/2): "
  );
  const uptimeMonitorId = getUptimeMonitorId(uptimeUrl);
  
  const featuredInput = await question("Featured? (y/n, default n): ");
  const featured = featuredInput.toLowerCase() === "y";

  const projectDir = path.join(process.cwd(), "src", "content", "projects", slug);

  if (fs.existsSync(projectDir)) {
    console.error(`\n❌ Error: Project directory "${slug}" already exists.`);
    rl.close();
    process.exit(1);
  }

  fs.mkdirSync(projectDir, { recursive: true });
  fs.mkdirSync(path.join(projectDir, "images"), { recursive: true });

  const projectContent = `import { Project } from "@/types/content";

const project: Project = {
  id: "${slug}",
  slug: "${slug}",
  title: "${title}",
  shortDescription: "${shortDescription}",
  description: \`${description}\`,
  status: "${status}" as const,
  category: "${category}" as const,
  year: ${parseInt(year) || new Date().getFullYear()},
  featured: ${featured},
  technologies: [${technologies.split(",").map((t) => `"${t.trim()}"`).join(", ")}],
  tags: [],${uptimeMonitorId ? `\n  uptimeMonitorId: ${uptimeMonitorId},` : ""}${github ? `\n  links: {\n    github: "${github}",${demo ? `\n    demo: "${demo}",` : ""}${website ? `\n    website: "${website}",` : ""}${documentation ? `\n    documentation: "${documentation}",` : ""}\n  },` : ""}
  images: {
    thumbnail: "/images/projects/${slug}/thumbnail.png",
  },
  world: {
    enabled: true,
    position: [0, 0, 0] as number[],
    scale: 1,
    visualType: "cube",
  },
};

export default project;
`;

  fs.writeFileSync(path.join(projectDir, "project.ts"), projectContent);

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
${website ? `- Website: ${website}` : ""}
${documentation ? `- Documentation: ${documentation}` : ""}
${uptimeMonitorId ? `- Uptime Kuma: ${uptimeUrl}` : ""}

## Images

Add your project images to the \`images/\` directory:
- \`thumbnail.png\` - Main thumbnail for the project card
- Additional screenshots for the gallery

## World Configuration

The project is configured to appear in the 3D world. Adjust the \`world\` configuration in \`project.ts\`:
- \`position\`: [x, y, z] coordinates in the world
- \`scale\`: Size of the project node
- \`visualType\`: Visual style (cube, orb, planet, machine, terminal)

## Demo Component

To add an interactive demo:
1. Create a React component in \`src/components/demos/${slug}-demo.tsx\`
2. Update the \`demo.component\` field in \`project.ts\` to point to your component
`;

  fs.writeFileSync(path.join(projectDir, "README.md"), readmeContent);

  console.log(`\n✅ Project "${title}" created successfully!`);
  console.log(`📁 Location: src/content/projects/${slug}/`);
  console.log(`\n⚠️  IMPORTANT: To complete the setup, you must manually add the project to the registry:`);
  console.log(`\n1. Open src/lib/content/registry.ts`);
  console.log(`2. Add this import after the other project imports:`);
  console.log(`   import ${slug.replace(/-/g, "")}Project from "../../content/projects/${slug}/project";`);
  console.log(`3. Add ${slug.replace(/-/g, "")}Project to the projectImports array`);
  console.log(`\nThen run \`npm run dev\` to see your project in the world\n`);

  rl.close();
}

main().catch((error) => {
  console.error("Error:", error);
  rl.close();
  process.exit(1);
});
