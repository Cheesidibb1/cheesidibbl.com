# CHEESIDIBBL.COM - Development Rules

## Core Principle

**CHEESIDIBBL IS A CONTENT-DRIVEN APPLICATION.**

New projects, experiments, achievements, technologies, and demos should be added through content/configuration/registries rather than modifications to core application logic.

## Rules for AI Agents

### 1. Never Hard-Code Project Names

❌ **BAD:**
```ts
if (project.slug === "precisiweather") {
  // project-specific logic
}
```

✅ **GOOD:**
```ts
if (project.demo?.component) {
  // handle any project with a demo
}
```

### 2. Never Create One-Off Implementations

When adding functionality, create reusable extension points instead of project-specific code.

❌ **BAD:**
```ts
// Project-specific renderer in world component
if (project.slug === "steam-skies") {
  return <SteamSkiesRenderer />;
}
```

✅ **GOOD:**
```ts
// Generic renderer system
const renderer = worldRenderers[project.world?.visualType || "default"];
return <renderer project={project} />;
```

### 3. Use the Content Registry

All content access should go through the content registry in `src/lib/content/registry.ts`.

```ts
// ✅ Use registry functions
const projects = await getProjects();
const project = await getProject(slug);
const experiments = await getExperiments();
```

### 4. Architecture Before Implementation

Before making changes:
1. Inspect the existing architecture
2. Understand the content system
3. Check if a reusable solution exists
4. If not, design one before implementing

### 5. Preserve Existing Functionality

- Never break existing features
- Test changes before committing
- Run build, typecheck, and lint after changes
- Fix all errors before moving forward

### 6. Explain Architectural Changes

When making architectural decisions:
- Document the reason for the change
- Explain how it affects the system
- Update relevant documentation
- Consider future maintainability

### 7. Avoid Unnecessary Dependencies

Only add dependencies when:
- The project already uses similar libraries
- The dependency is well-established (>7 days old)
- No existing solution meets the need
- The benefit justifies the maintenance cost

### 8. Test the "Add Project" Workflow

The critical test for any change:
```bash
npm run new:project
# Fill in project info
npm run dev
# Project should appear automatically without editing core code
```

If adding a project requires modifying core application files, the architecture is incomplete.

## Content-Driven Development

### Adding Projects

Use the generator:
```bash
npm run new:project
```

This creates:
- `src/content/projects/<slug>/project.ts` - Project configuration
- `src/content/projects/<slug>/README.md` - Documentation
- `src/content/projects/<slug>/images/` - Image directory

The project automatically appears in:
- Project listing
- Project detail page
- Search
- Timeline
- World
- Sitemap

### Adding Experiments

Use the generator:
```bash
npm run new:experiment
```

### Adding Demos

1. Create demo component: `src/components/demos/<project-slug>-demo.tsx`
2. Add to project config: `demo: { component: "YourDemoComponent" }`

### Adding Achievements

Create achievement file: `src/content/achievements/<id>/achievement.ts`

## File Structure

```
src/
├── app/              # Next.js app directory
├── components/       # Reusable React components
│   ├── ui/          # Base UI components
│   ├── projects/    # Project-specific components
│   ├── world/       # 3D world components
│   ├── terminal/    # Terminal components
│   └── demos/       # Interactive demo components
├── content/         # Content files (version controlled)
│   ├── projects/    # Project configurations
│   ├── experiments/ # Experiment configurations
│   ├── achievements/# Achievement configurations
│   └── site.ts      # Site-wide configuration
├── lib/             # Utility libraries
│   ├── content/     # Content registry and validation
│   ├── animations/  # Animation utilities
│   ├── world/       # 3D world utilities
│   ├── terminal/    # Terminal utilities
│   └── utils/       # General utilities
├── types/           # TypeScript type definitions
└── styles/          # Global styles
```

## Priority Order

1. **Maintainability** - Code should be understandable and modifiable
2. **Easy Content Addition** - Adding content should never require core code changes
3. **User Experience** - Fast, accessible, and polished
4. **Performance** - Optimized for both desktop and mobile
5. **Accessibility** - WCAG compliant, keyboard navigable
6. **Visual Polish** - Distinctive and professional
7. **Advanced Features** - Only after fundamentals are solid

## Quality Checks

Before completing any phase:
1. ✅ TypeScript passes
2. ✅ Lint passes
3. ✅ Build succeeds
4. ✅ No console errors
5. ✅ Desktop works
6. ✅ Mobile works
7. ✅ No WebGL fallback works
8. ✅ Reduced motion works
9. ✅ Project generator works
10. ✅ New project appears automatically

## Communication

- Be concise and direct
- Focus on technical accuracy
- Avoid being preachy
- Make reasonable engineering decisions
- Only ask for approval on major architectural changes
- Document decisions and trade-offs

## System Guidance

This system is designed to grow for years, not as a one-time portfolio website. Every change should consider long-term maintainability and extensibility.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
