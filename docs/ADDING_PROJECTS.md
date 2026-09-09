# Adding Projects

This guide explains how to add a new project to CHEESIDIBBL.COM.

## Quick Start

The easiest way to add a project is using the project generator:

```bash
npm run new:project
```

Follow the prompts to enter project information. The generator will create:

```
src/content/projects/<slug>/
├── project.ts
├── README.md
└── images/
```

## Manual Project Creation

If you prefer to create projects manually:

### 1. Create Project Directory

```bash
mkdir -p src/content/projects/my-project/images
```

### 2. Create Project Configuration

Create `src/content/projects/my-project/project.ts`:

```typescript
import { Project } from "@/types/content";

const project: Project = {
  id: "my-project",
  slug: "my-project",
  title: "My Project",
  shortDescription: "A brief one-line description",
  description: "Full project description with details about what it does, the problem it solves, and key features.",
  status: "completed", // active, completed, paused, experimental, abandoned
  category: "software", // ai, weather, software, hardware, minecraft, homelab, media, other
  year: 2024,
  featured: false,
  technologies: ["React", "TypeScript", "Node.js"],
  tags: ["web", "frontend"],
  uptimeMonitorId: 2,
  links: {
    github: "https://github.com/username/repo",
    demo: "https://demo-url.com",
    website: "https://project-website.com",
    documentation: "https://docs-url.com",
  },
  images: {
    thumbnail: "/images/projects/my-project/thumbnail.png",
    gallery: [
      "/images/projects/my-project/screenshot1.png",
      "/images/projects/my-project/screenshot2.png",
    ],
  },
  milestones: [
    {
      date: "2024-01",
      title: "Project inception",
      description: "Initial development started",
    },
    {
      date: "2024-06",
      title: "Launch",
      description: "Public release",
    },
  ],
  statistics: {
    users: "1000+",
    commits: "500",
  },
  world: {
    enabled: true,
    position: [0, 0, 0] as number[],
    scale: 1,
    visualType: "cube", // cube, orb, planet, machine, terminal
  },
  demo: {
    component: "MyProjectDemo",
  },
};

export default project;
```

### 3. Add Images

Place images in `src/content/projects/my-project/images/`:
- `thumbnail.png` - Main thumbnail (required for project cards)
- Additional screenshots for the gallery (optional)

### 4. Register the Project

**IMPORTANT**: You must manually add the project to the registry for it to appear.

Edit `src/lib/content/registry.ts` and add the import after the other project imports:

```typescript
import myProject from "../../content/projects/my-project/project";
```

Add it to the `projectImports` array:

```typescript
const projectImports: ProjectImport[] = [
  precisiweatherProject,
  studentsplitterProject,
  marketaiProject,
  steamskiesProject,
  challengeSystemProject,
  homelabProject,
  localaiProject,
  myProject,  // Add your project here
];
```

Note: This manual step is a temporary limitation. Future versions will use dynamic imports to eliminate this requirement.

## Project Fields

### Required Fields

- `id` - Unique identifier
- `slug` - URL-friendly identifier
- `title` - Project name
- `shortDescription` - One-line description
- `description` - Full description
- `status` - Project status
- `category` - Project category
- `year` - Year created/completed
- `technologies` - Array of technology names

### Optional Fields

- `featured` - Whether to feature on homepage
- `tags` - Additional tags for filtering
- `uptimeMonitorId` - Uptime Kuma monitor ID, taken from a dashboard URL such as `/dashboard/2`
- `links` - External links (github, demo, website, documentation)
- `images` - Image paths
- `milestones` - Project timeline
- `statistics` - Key metrics
- `world` - 3D world configuration
- `demo` - Interactive demo component

## World Configuration

Projects appear in the 3D world based on their `world` configuration:

```typescript
world: {
  enabled: true,        // Whether to show in world
  position: [x, y, z], // 3D coordinates
  scale: 1,             // Size multiplier
  visualType: "cube",   // Visual style
}
```

### Visual Types

- `cube` - Standard cube
- `orb` - Spherical orb
- `planet` - Planet-like sphere
- `machine` - Mechanical/geometric
- `terminal` - Terminal/tech aesthetic

## Adding Interactive Demos

To add an interactive demo to a project:

### 1. Create Demo Component

Create `src/components/demos/<project-slug>-demo.tsx`:

```typescript
"use client";

export default function MyProjectDemo() {
  return (
    <div className="w-full h-96 bg-zinc-900 rounded-lg">
      {/* Your interactive demo here */}
    </div>
  );
}
```

### 2. Configure Demo

Add the demo to your project configuration:

```typescript
demo: {
  component: "MyProjectDemo",
}
```

The demo will automatically render on the project page.

## Verification

After adding a project:

1. Restart the dev server: `npm run dev`
2. Visit `/projects` - Your project should appear
3. Visit `/projects/<slug>` - Project page should work
4. Visit `/` - Project should appear in world
5. Search for the project - Should appear in results
6. Check `/timeline` - Should appear in timeline

## Troubleshooting

### Project Not Appearing

- Check that the project is imported in `src/lib/content/registry.ts`
- Verify the project file exports a default export
- Check for TypeScript errors in the project file
- Ensure the slug is unique

### Validation Errors

- Run `npm run build` to see validation errors
- Check that all required fields are present
- Verify field types match the Project type
- Check that arrays are properly formatted

### Images Not Loading

- Ensure image paths start with `/images/`
- Check that images exist in the public directory
- Verify file extensions are correct
- Check image file permissions

## Best Practices

1. **Use Placeholders**: Mark unknown information with `[PLACEHOLDER: description]`
2. **Be Specific**: Use clear, descriptive titles and descriptions
3. **Consistent Naming**: Use kebab-case for slugs
4. **Quality Images**: Use high-quality thumbnails (at least 800x600)
5. **Accurate Categorization**: Choose the most appropriate category
6. **Relevant Technologies**: List only technologies actually used
7. **Meaningful Milestones**: Include only significant project events
8. **Useful Statistics**: Include metrics that provide insight

## Content-Driven Architecture

**Important**: Adding a project should NEVER require modifying core application code. If you find yourself needing to edit components in `src/components/` (other than creating a new demo component), stop and reconsider the architecture.

The system is designed so that:
- Project discovery is automatic
- Routing is automatic
- Search is automatic
- Timeline is automatic
- World placement is automatic
- SEO metadata is automatic

If any of these don't work automatically, it's a bug in the system, not a reason to hard-code project names.
