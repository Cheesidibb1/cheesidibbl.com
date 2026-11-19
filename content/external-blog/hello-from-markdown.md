---
title: "Hello from Markdown"
slug: "hello-from-markdown"
excerpt: "A sample blog post pulled from a separate Markdown source running on localhost:3001."
category: "Notes"
publishedAt: "2026-09-19"
author: "Cheesidibbl"
tags:
  - markdown
  - local
  - publishing
---

# Hello from Markdown

This post comes from a separate source and is rendered with Markdown.

## Why this works

- It keeps the app content-driven
- It separates content editing from app logic
- It makes local drafting easy from a simple file or external service

> The important part is that the site reads the content and renders it, rather than needing a hard-coded page for every update.

You can now add another Markdown file into the `content/external-blog` directory and the app will surface it automatically when the source server is running.

![Sample desk setup](https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80)

This is an inline image embedded directly in the markdown body using standard Markdown syntax: `![Alt text](https://example.com/image.jpg)`
