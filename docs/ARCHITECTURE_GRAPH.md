# Architecture Graph

Hand-derived from the import graph (`@/` imports across `src/app`, `src/components`, `src/lib`).
Graphify could not index this repo yet (no repository enabled at app.graphify.com); once enabled,
regenerate with the Graphify MCP tools (`graphify_rank_files`, `graphify_file_neighbors`) and compare.

```mermaid
flowchart TD
  subgraph Content["Content layer (data, no logic)"]
    site["content/site.ts"]
    projects["content/projects/*/project.ts"]
    blogts["content/blog/*/post.ts"]
    md["content/external-blog/*.md"]
  end

  subgraph Lib["Business logic (src/lib)"]
    registry["content/registry.ts"]
    validation["content/validation.ts"]
    types["types/content.ts"]
    blogsrc["blog-source.ts"]
    markdown["markdown.ts"]
    terminalcmds["terminal/commands.ts"]
    visual["world/visual-types.ts"]
    utils["utils.ts"]
  end

  subgraph App["Routes (src/app)"]
    layout["layout.tsx"]
    home["/ page"]
    projectsR["/projects, /projects/[slug]"]
    blogR["/blog, /blog/[slug]"]
    exp["/experiments"]
    timeline["/timeline"]
    live["/live"]
    term["/terminal"]
    store["/store/*"]
    api["/api/checkout"]
  end

  subgraph UI["Components"]
    nav["navigation (taskbar)"]
    footer["footer"]
    y2k["win95/* (desktop-window, window-frame, clock, rotating-text)"]
    pcard["projects/*"]
    world["world/*"]
    terminal["terminal/terminal"]
  end

  projects --> registry
  blogts --> registry
  md --> blogsrc --> markdown
  registry --> validation --> types
  site --> nav
  site --> footer
  site --> layout
  layout --> nav & footer & y2k
  home --> y2k
  projectsR --> registry
  projectsR --> pcard --> y2k
  blogR --> registry
  blogR --> blogsrc
  exp --> registry
  timeline --> registry
  live --> registry
  term --> terminal --> terminalcmds --> registry
  world --> visual
  world --> registry
  store --> api
```

## Deploy path

```mermaid
flowchart LR
  dev["Your PC: edit content"] -->|git commit| git["GitHub"]
  dev -->|npm run deploy| ssh["ssh server"]
  git -->|git fetch + reset| srv["scripts/server-update.sh"]
  ssh --> srv --> build["npm ci + next build"] --> pm2["pm2 reload"] --> proxy["Caddy / nginx :443"]
```
