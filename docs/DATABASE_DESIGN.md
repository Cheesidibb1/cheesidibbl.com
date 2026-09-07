# Database Design for CHEESIDIBBL.COM

## Overview

The current CHEESIDIBBL.COM implementation uses a filesystem-based content system for simplicity and ease of development. However, the architecture is designed to support a future migration to PostgreSQL + Drizzle ORM without requiring a rewrite of the UI.

## Architecture Principles

### Clean Abstractions

The application is designed with clean abstractions between layers:

1. **Content Layer**: Version-controlled content files (current implementation)
2. **Business Logic Layer**: Content registry, validation, and processing
3. **UI Layer**: React components that consume content
4. **API Layer**: Future API endpoints for dynamic content
5. **Data Layer**: Filesystem (current) → PostgreSQL (future)

### Data Independence

The UI components are designed to be data-source independent:

```typescript
// ✅ Good - UI uses content registry
const projects = await getProjects();

// ❌ Bad - UI directly reads filesystem
const projects = import.meta.glob("./content/projects/*/project.ts");
```

## Planned Database Schema

### Projects Table

```sql
CREATE TABLE projects (
  id VARCHAR(255) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(50) NOT NULL,
  category VARCHAR(50) NOT NULL,
  year INTEGER NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_year ON projects(year);
CREATE INDEX idx_projects_featured ON projects(featured);
```

### Technologies Table

```sql
CREATE TABLE technologies (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_technologies_name ON technologies(name);
```

### Project Technologies Junction Table

```sql
CREATE TABLE project_technologies (
  project_id VARCHAR(255) REFERENCES projects(id) ON DELETE CASCADE,
  technology_id INTEGER REFERENCES technologies(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, technology_id)
);

CREATE INDEX idx_project_technologies_project ON project_technologies(project_id);
CREATE INDEX idx_project_technologies_technology ON project_technologies(technology_id);
```

### Experiments Table

```sql
CREATE TABLE experiments (
  id VARCHAR(255) PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(50) NOT NULL,
  category VARCHAR(50) NOT NULL,
  year INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_experiments_slug ON experiments(slug);
CREATE INDEX idx_experiments_status ON experiments(status);
```

### Milestones Table

```sql
CREATE TABLE milestones (
  id SERIAL PRIMARY KEY,
  project_id VARCHAR(255) REFERENCES projects(id) ON DELETE CASCADE,
  experiment_id VARCHAR(255) REFERENCES experiments(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_milestones_project ON milestones(project_id);
CREATE INDEX idx_milestones_experiment ON milestones(experiment_id);
CREATE INDEX idx_milestones_date ON milestones(date);
```

### Live Services Table

```sql
CREATE TABLE live_services (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL,
  url TEXT,
  description TEXT,
  last_checked TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_live_services_status ON live_services(status);
```

### Achievements Table

```sql
CREATE TABLE achievements (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(255),
  requirement TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_achievements_id ON achievements(id);
```

### User Achievements Junction Table

```sql
CREATE TABLE user_achievements (
  user_id VARCHAR(255) NOT NULL,
  achievement_id VARCHAR(255) REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, achievement_id)
);

CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);
CREATE INDEX idx_user_achievements_achievement ON user_achievements(achievement_id);
```

### Easter Eggs Table

```sql
CREATE TABLE easter_eggs (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  trigger_type VARCHAR(50) NOT NULL,
  trigger_data JSONB,
  response TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_easter_eggs_trigger ON easter_eggs(trigger_type);
```

### Analytics Events Table

```sql
CREATE TABLE analytics_events (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255),
  event_type VARCHAR(50) NOT NULL,
  event_data JSONB,
  url TEXT,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_analytics_events_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_user ON analytics_events(user_id);
CREATE INDEX idx_analytics_events_created ON analytics_events(created_at);
```

## Drizzle ORM Schema

```typescript
import { pgTable, serial, varchar, text, boolean, integer, timestamp, date, jsonb, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const projects = pgTable('projects', {
  id: varchar('id', { length: 255 }).primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  title: varchar('title', { length: 255 }).notNull(),
  shortDescription: text('short_description').notNull(),
  description: text('description').notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(),
  year: integer('year').notNull(),
  featured: boolean('featured').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  slugIdx: index('slug'),
  statusIdx: index('status'),
  categoryIdx: index('category'),
  yearIdx: index('year'),
  featuredIdx: index('featured'),
}));

export const technologies = pgTable('technologies', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
  category: varchar('category', { length: 50 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  nameIdx: index('name'),
}));

export const projectTechnologies = pgTable('project_technologies', {
  projectId: varchar('project_id', { length: 255 }).notNull().references(() => projects.id, { onDelete: 'cascade' }),
  technologyId: integer('technology_id').notNull().references(() => technologies.id, { onDelete: 'cascade' }),
}, (table) => ({
  projectIdx: index('project_id'),
  technologyIdx: index('technology_id'),
}));

export const experiments = pgTable('experiments', {
  id: varchar('id', { length: 255 }).primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  title: varchar('title', { length: 255 }).notNull(),
  shortDescription: text('short_description').notNull(),
  description: text('description').notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(),
  year: integer('year').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  slugIdx: index('slug'),
  statusIdx: index('status'),
}));

// ... additional tables following the same pattern
```

## Migration Strategy

### Phase 1: Database Setup

1. Install Drizzle ORM and PostgreSQL client:
   ```bash
   npm install drizzle-orm postgres
   npm install -D drizzle-kit
   ```

2. Set up environment variables:
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/cheesidibbl
   ```

3. Create Drizzle configuration:
   ```typescript
   import { defineConfig } from 'drizzle-kit';
   
   export default defineConfig({
     schema: './src/lib/db/schema.ts',
     out: './drizzle',
     dialect: 'postgresql',
     dbCredentials: {
       url: process.env.DATABASE_URL,
     },
   });
   ```

### Phase 2: Data Migration

1. Create migration script to export filesystem content to database
2. Run migration script to populate database
3. Verify data integrity

### Phase 3: Gradual Rollout

1. Add feature flag for database vs filesystem
2. Update content registry to support both sources
3. Test with database source
4. Gradually switch to database source
5. Remove filesystem source after verification

### Phase 4: Cleanup

1. Remove filesystem content files
2. Remove filesystem-specific code
3. Update documentation
4. Clean up migration scripts

## Content Registry Adaptation

The content registry will be adapted to support both sources:

```typescript
// Future implementation
export async function getProjects(): Promise<Project[]> {
  if (USE_DATABASE) {
    // Database implementation
    return await db.select().from(projects);
  } else {
    // Filesystem implementation (current)
    return loadProjectsFromFilesystem();
  }
}
```

## Benefits of This Approach

1. **No UI Rewrites**: The UI components remain unchanged
2. **Gradual Migration**: Can migrate incrementally
3. **Rollback Safety**: Can easily switch back to filesystem
4. **Testing**: Can test database implementation alongside filesystem
5. **Performance**: Database provides better performance for large datasets
6. **Dynamic Features**: Enables features like user accounts, analytics, etc.

## When to Migrate

Consider migrating to PostgreSQL when:

- **Content Volume**: You have 50+ projects or experiments
- **Dynamic Features**: You need user accounts, analytics, or real-time updates
- **Team Collaboration**: Multiple people need to edit content simultaneously
- **Performance**: Filesystem-based loading becomes slow
- **Advanced Features**: You need complex queries, relationships, or transactions

## Current Status

- ✅ Schema designed
- ✅ Architecture prepared
- ✅ Clean abstractions in place
- ⏳ Drizzle ORM implementation (future)
- ⏳ Migration scripts (future)
- ⏳ Database setup (future)

## Notes

- The filesystem-based system will remain fully functional
- Migration is optional and can be deferred indefinitely
- Current implementation prioritizes simplicity and ease of use
- Database migration will only happen when benefits outweigh complexity
