# CHEESIDIBBL.COM Architecture

## Overview

CHEESIDIBBL.COM is a content-driven portfolio website built with Next.js, React, TypeScript, and Tailwind CSS. The core principle is that all content (projects, experiments, achievements) should be added through configuration files rather than modifying core application code.

## Key Architectural Principles

### 1. Content-Driven Design

The entire application is driven by content files in `src/content/`. Adding a new project should never require modifying core React components.

### 2. Separation of Concerns

- **Content Layer**: Version-controlled content files
- **Business Logic Layer**: Content registry, validation, and processing
- **UI Layer**: React components that consume content
- **API Layer**: Future API endpoints for dynamic content
- **Data Layer**: Currently filesystem, future PostgreSQL support

### 3. Extensibility Over Hard-Coding

All systems are designed to be extended through configuration:
- World visual types are registered, not hard-coded
- Demo components are dynamically loaded
- Terminal commands are registered
- Achievements are data-driven

## Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage (boot sequence + world)
│   ├── projects/          # Project pages
│   │   ├── page.tsx       # Project listing
│   │   └── [slug]/        # Dynamic project pages
│   ├── experiments/       # Experiment pages
│   ├── timeline/          # Timeline view
│   ├── terminal/          # Terminal interface
│   ├── live/              # Live dashboard
│   └── api/               # API routes (future)
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── projects/         # Project-specific components
│   ├── world/            # 3D world components
│   ├── terminal/         # Terminal components
│   ├── timeline/         # Timeline components
│   ├── live/             # Live dashboard components
│   └── demos/            # Interactive demo components
├── content/              # Content files (version controlled)
│   ├── projects/         # Project configurations
│   ├── experiments/      # Experiment configurations
│   ├── achievements/     # Achievement configurations
│   └── site.ts           # Site-wide configuration
├── lib/                  # Utility libraries
│   ├── content/          # Content registry and validation
│   ├── animations/       # Animation utilities
│   ├── world/            # 3D world utilities
│   ├── terminal/         # Terminal utilities
│   └── utils/            # General utilities
├── types/                # TypeScript type definitions
│   └── content.ts        # Content types
└── styles/               # Global styles
```

## Content System

### Content Models

All content is strongly typed using TypeScript and validated with Zod:

- **Project**: Main portfolio projects
- **Experiment**: Work-in-progress experiments
- **Achievement**: User achievements
- **LiveService**: Live service status

### Content Registry

The content registry (`src/lib/content/registry.ts`) provides:

- Content discovery and loading
- Validation and type safety
- Caching for performance
- Search and filtering
- Timeline generation

### Content Validation

All content is validated using Zod schemas (`src/lib/content/validation.ts`):

- Ensures data integrity
- Provides clear error messages
- Enables early error detection
- Supports optional fields with defaults

## 3D World System

### Architecture

The 3D world is built with React Three Fiber and Drei:

- **World Component**: Main 3D scene container
- **Project Nodes**: 3D representations of projects
- **Camera System**: Smooth camera transitions
- **Visual Types**: Reusable visual styles

### Visual Types

Projects can specify different visual types:
- `cube` - Standard geometric cube
- `orb` - Spherical orb
- `planet` - Planet-like sphere
- `machine` - Mechanical/geometric
- `terminal` - Terminal/tech aesthetic

New visual types can be added without modifying project code.

### Camera States

The camera system supports multiple states:
- **EXPLORE**: Free navigation around the world
- **FOCUS**: Focused on a specific project
- **PREVIEW**: Preview with project details
- **ENTER**: Transition to project page

## Animation System

### Centralized Motion

All animations use a centralized system (`src/lib/animations/`):

- **Micro**: 100-200ms (hover states)
- **UI**: 250-500ms (transitions)
- **World**: 500-1500ms (camera movement)
- **Cinematic**: 1500-4000ms (major transitions)

### Reduced Motion Support

The system respects `prefers-reduced-motion`:
- Reduces movement when enabled
- Preserves usability
- Uses opacity/state changes where appropriate

## Terminal System

### Architecture

The terminal is a simulated interface (not a real shell):

- **Command Registry**: Commands are registered, not hard-coded
- **Command Parser**: Parses and validates input
- **Response System**: Generates responses
- **History**: Command history tracking

### Commands

Commands are registered in the terminal registry:
- Standard commands: help, about, projects, etc.
- Fun commands: matrix, 42, secret, etc.
- Extensible: New commands can be added easily

## Demo System

### Architecture

Projects can include interactive demos:

- **Demo Registry**: Maps project demos to components
- **Dynamic Loading**: Demos are loaded on-demand
- **Isolation**: Each demo is self-contained
- **Type Safety**: Demo components are typed

### Adding Demos

1. Create demo component in `src/components/demos/`
2. Configure in project: `demo: { component: "DemoName" }`
3. Demo automatically loads on project page

## Future Database Support

### Design for PostgreSQL

The current filesystem-based system is designed to be replaced by PostgreSQL + Drizzle:

- **Clean Abstractions**: Content registry abstracts storage
- **Same API**: UI components don't change
- **Migration Path**: Clear upgrade path
- **Feature Parity**: All features work with both systems

### Planned Tables

- `projects` - Project data
- `experiments` - Experiment data
- `technologies` - Technology library
- `project_technologies` - Many-to-many relationship
- `milestones` - Project milestones
- `live_services` - Service status
- `achievements` - User achievements
- `easter_eggs` - Easter egg configurations
- `analytics_events` - Analytics data

## Performance Considerations

### Code Splitting

- Dynamic imports for heavy components
- Route-based splitting
- Component-level splitting where appropriate

### Image Optimization

- Next.js Image component
- Responsive images
- Lazy loading
- WebP format

### 3D Performance

- Level of detail (LOD)
- Instancing for repeated objects
- Mobile quality reductions
- Limited particle counts

### Caching

- Content registry caching
- Static generation where possible
- ISR for dynamic content

## Accessibility

### Keyboard Navigation

- Full keyboard support
- Focus management
- Semantic HTML
- Screen reader labels

### Visual Accessibility

- High contrast ratios
- Reduced motion support
- Scalable text
- Color independence

### 3D Accessibility

- Fallback to 2D mode
- List/grid view alternatives
- Screen reader support
- Keyboard navigation in 3D

## SEO

### Automatic Metadata

Every project automatically generates:
- Page titles
- Descriptions
- OpenGraph metadata
- Canonical URLs
- Sitemap entries

### Static Generation

Project pages are statically generated for:
- Fast loading
- Better SEO
- Predictable URLs
- Easy crawling

## Development Workflow

### Adding Content

1. Use generator: `npm run new:project`
2. Fill in project information
3. Add images
4. Project appears automatically

### Testing

After any changes:
1. Run `npm run build` - Check for errors
2. Run `npm run lint` - Check code quality
3. Test on desktop
4. Test on mobile
5. Test without WebGL
6. Test with reduced motion

### Architecture Changes

Before making architectural changes:
1. Consider impact on content-driven design
2. Check if reusable solution exists
3. Document the change
4. Update AGENTS.md
5. Test thoroughly

## Security

### Content Validation

- All content is validated with Zod
- Type safety throughout
- No arbitrary code execution
- Input sanitization

### No Secret Exposure

- No credentials in content
- No private IPs in live dashboard
- No API keys in repository
- Environment-based configuration

## Monitoring and Analytics

### Minimal Analytics

If implemented, analytics should be minimal:
- Page views
- Project opens
- Demo launches
- Achievement unlocks
- Easter egg discoveries

### No Personal Data

- No user tracking
- No personal information
- No behavioral analysis
- Anonymous only

## Extension Points

The system provides multiple extension points:

1. **Visual Types**: Add new 3D visual styles
2. **Demo Components**: Add interactive demos
3. **Terminal Commands**: Add new commands
4. **Achievements**: Add new achievements
5. **Easter Eggs**: Add new hidden features
6. **Live Adapters**: Add new service monitors

All extensions are configuration-driven, not code-driven.

## Migration Path

### From Filesystem to Database

1. Create database schema
2. Implement Drizzle ORM
3. Create migration scripts
4. Update content registry
5. Test with both systems
6. Gradual migration
7. Remove filesystem system

The UI and content models remain unchanged throughout.

## Maintenance

### Updating Content

Content updates are simple:
1. Edit content files
2. Commit changes
3. Deploy
4. Changes reflect immediately

### Updating Dependencies

Regular dependency updates:
- Review changelogs
- Test compatibility
- Update in batches
- Monitor for breaking changes

### Code Quality

- TypeScript strict mode
- ESLint configuration
- Consistent code style
- Comprehensive comments where needed

## Summary

The architecture prioritizes:
1. **Maintainability** - Easy to understand and modify
2. **Extensibility** - Easy to add new features
3. **Content-Driven** - Content separate from code
4. **Performance** - Fast and responsive
5. **Accessibility** - Usable by everyone
6. **SEO** - Discoverable by search engines

The system is designed to grow and evolve over years without requiring major rewrites.
