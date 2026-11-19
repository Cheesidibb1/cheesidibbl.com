import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.BLOG_SOURCE_PORT ?? 3001);
const BLOG_DIR = path.resolve(process.cwd(), "content", "external-blog");
const UPLOAD_DIR = path.join(BLOG_DIR, "images");

function ensureDirectory() {
  if (!fs.existsSync(BLOG_DIR)) {
    fs.mkdirSync(BLOG_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

function parseMarkdownFrontmatter(raw) {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);

  if (!match) {
    return {
      frontmatter: {},
      body: raw,
    };
  }

  const [, frontmatterText, body] = match;
  const frontmatter = {};
  const lines = frontmatterText.split(/\r?\n/);
  let currentKey = null;

  for (const line of lines) {
    if (!line.trim()) {
      continue;
    }

    const keyMatch = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (keyMatch) {
      const [, key, value] = keyMatch;
      currentKey = key;
      const trimmed = value.trim();
      if (trimmed === "") {
        frontmatter[key] = [];
      } else if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        frontmatter[key] = trimmed
          .slice(1, -1)
          .split(",")
          .map((item) => item.trim().replace(/^['\"]|['\"]$/g, ""))
          .filter(Boolean);
      } else {
        frontmatter[key] = trimmed.replace(/^['\"]|['\"]$/g, "");
      }
      continue;
    }

    if (currentKey && line.trim().startsWith("- ")) {
      const entry = line.trim().replace(/^-\s*/, "").replace(/^['\"]|['\"]$/g, "");
      if (!Array.isArray(frontmatter[currentKey])) {
        frontmatter[currentKey] = [];
      }
      frontmatter[currentKey].push(entry);
    }
  }

  return { frontmatter, body };
}

function getPostFiles() {
  ensureDirectory();
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort((a, b) => b.localeCompare(a));
}

function readPost(fileName) {
  const filePath = path.join(BLOG_DIR, fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  const { frontmatter, body } = parseMarkdownFrontmatter(raw);

  const slug = frontmatter.slug ?? fileName.replace(/\.md$/, "");
  const title = frontmatter.title ?? slug;
  const excerpt = frontmatter.excerpt ?? "";
  const publishedAt = frontmatter.publishedAt ?? new Date().toISOString().slice(0, 10);
  const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];

  return {
    slug,
    title,
    excerpt,
    content: body.trim(),
    publishedAt,
    updatedAt: frontmatter.updatedAt ?? publishedAt,
    category: frontmatter.category ?? "Notes",
    author: frontmatter.author ?? "Cheesidibbl",
    tags,
    image: frontmatter.image,
  };
}

function sanitizeFileName(fileName) {
  return fileName
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9._-]/g, "")
    .replace(/-+/g, "-")
    .toLowerCase();
}

function parseMultipartForm(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let contentLength = 0;

    req.on("data", (chunk) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      contentLength += chunk.length;
    });

    req.on("end", () => {
      try {
        const buffer = Buffer.concat(chunks, contentLength);
        const contentType = String(req.headers["content-type"] || "");
        const boundaryMatch = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);

        if (!boundaryMatch) {
          throw new Error("Missing multipart boundary");
        }

        const boundary = (boundaryMatch[1] || boundaryMatch[2] || "").trim();
        const boundaryMarker = `--${boundary}`;
        const data = buffer;
        const result = { fields: {}, files: {} };
        let offset = 0;

        while (offset < data.length) {
          const start = data.indexOf(Buffer.from(boundaryMarker), offset);
          if (start === -1) break;

          const afterBoundary = start + boundaryMarker.length;
          const nextBoundary = data.indexOf(Buffer.from(boundaryMarker), afterBoundary);
          const part = data.subarray(afterBoundary, nextBoundary === -1 ? data.length : nextBoundary);
          const trimmed = part.subarray(0, 2).equals(Buffer.from("--")) ? part.subarray(2) : part;
          const normalized = trimmed.subarray(0, 2).equals(Buffer.from("\r\n")) ? trimmed.subarray(2) : trimmed;
          const headerEnd = normalized.indexOf(Buffer.from("\r\n\r\n"));
          if (headerEnd === -1) {
            break;
          }

          const headers = normalized.subarray(0, headerEnd).toString("utf8");
          let body = normalized.subarray(headerEnd + 4);

          if (body.length >= 2 && body.subarray(body.length - 2).equals(Buffer.from("\r\n"))) {
            body = body.subarray(0, body.length - 2);
          }

          const nameMatch = /name="([^"]+)"/.exec(headers);
          const filenameMatch = /filename="([^"]*)"/.exec(headers);

          if (nameMatch) {
            const fieldName = nameMatch[1];
            if (filenameMatch && filenameMatch[1]) {
              result.files[fieldName] = {
                name: filenameMatch[1],
                buffer: Buffer.from(body),
              };
            } else {
              result.fields[fieldName] = body.toString("utf8");
            }
          }

          offset = nextBoundary === -1 ? data.length : nextBoundary + boundaryMarker.length;
        }

        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

    req.on("error", reject);
  });
}

function renderIndexHtml() {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Markdown Blog Source</title>
    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
    <style>
      :root { color-scheme: dark; }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: system-ui, sans-serif;
        background: #09090b;
        color: #f4f4f5;
        padding: 32px 20px 80px;
      }
      main {
        max-width: 1280px;
        margin: 0 auto;
      }
      h1 { margin-bottom: 12px; }
      .grid {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: 24px;
      }
      .panel {
        background: #111827;
        border: 1px solid #27272a;
        border-radius: 18px;
        padding: 20px;
      }
      .preview-panel {
        margin-top: 20px;
      }
      .preview {
        min-height: 200px;
        border: 1px solid #3f3f46;
        border-radius: 12px;
        background: #09090b;
        padding: 18px 16px;
        overflow: auto;
      }
      label { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #a1a1aa; margin-bottom: 8px; }
      input, textarea {
        width: 100%;
        border: 1px solid #3f3f46;
        border-radius: 10px;
        background: #09090b;
        color: white;
        padding: 12px 14px;
        font: inherit;
      }
      textarea { min-height: 260px; resize: vertical; }
      .button-row {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 12px;
      }
      button {
        border: 0;
        border-radius: 999px;
        background: white;
        color: black;
        font-weight: 700;
        padding: 12px 18px;
        cursor: pointer;
      }
      button.secondary {
        background: #18181b;
        color: #f4f4f5;
        border: 1px solid #3f3f46;
      }
      .meta {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        margin-top: 8px;
      }
      .meta span {
        background: #18181b;
        border: 1px solid #3f3f46;
        border-radius: 999px;
        padding: 6px 10px;
        font-size: 12px;
        color: #d4d4d8;
      }
      .list { list-style: none; padding: 0; margin: 0; }
      .list li {
        margin-bottom: 12px;
        padding: 12px 14px;
        border: 1px solid #27272a;
        border-radius: 12px;
        background: rgba(17, 24, 39, 0.7);
      }
      .list-title {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
      }
      .list a {
        color: #7dd3fc;
        text-decoration: none;
      }
      .edit-button {
        background: #18181b;
        color: #f4f4f5;
        border: 1px solid #3f3f46;
        padding: 8px 14px;
        font-size: 12px;
      }
      .markdown-preview h1,
      .markdown-preview h2,
      .markdown-preview h3,
      .markdown-preview h4,
      .markdown-preview h5,
      .markdown-preview h6 {
        color: #f4f4f5;
        margin: 1.2rem 0 0.6rem;
      }
      .markdown-preview p,
      .markdown-preview ul,
      .markdown-preview ol,
      .markdown-preview blockquote,
      .markdown-preview pre {
        margin: 0 0 1rem;
      }
      .markdown-preview img {
        display: block;
        width: 100%;
        max-height: 360px;
        object-fit: cover;
        border-radius: 12px;
        margin: 1rem 0;
      }
      .markdown-preview a { color: #7dd3fc; }
      .markdown-preview code { background: #18181b; padding: 0.1rem 0.3rem; border-radius: 6px; }
      .markdown-preview pre {
        background: #18181b;
        border: 1px solid #3f3f46;
        border-radius: 10px;
        padding: 12px;
        overflow-x: auto;
      }
      @media (max-width: 800px) {
        .grid { grid-template-columns: 1fr; }
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Markdown blog source</h1>
      <div class="meta">
        <span>API: /api/posts</span>
        <span>Source dir: content/external-blog</span>
      </div>

      <div class="grid" style="margin-top: 24px;">
        <section class="panel">
          <h2>Create or edit post</h2>
          <form id="post-form">
            <input type="hidden" id="originalSlug" name="originalSlug" />
            <div style="margin-bottom: 14px;">
              <label for="title">Title</label>
              <input id="title" name="title" required />
            </div>
            <div style="margin-bottom: 14px;">
              <label for="slug">Slug</label>
              <input id="slug" name="slug" placeholder="my-new-post" required />
            </div>
            <div style="margin-bottom: 14px;">
              <label for="excerpt">Excerpt</label>
              <input id="excerpt" name="excerpt" />
            </div>
            <div style="margin-bottom: 14px;">
              <label for="image">Cover image URL</label>
              <input id="image" name="image" placeholder="https://images.example.com/cover.jpg" />
            </div>
            <div style="margin-bottom: 14px;">
              <label for="category">Category</label>
              <input id="category" name="category" value="Notes" />
            </div>
            <div style="margin-bottom: 14px;">
              <label for="publishedAt">Published date</label>
              <input id="publishedAt" name="publishedAt" type="date" />
            </div>
            <div style="margin-bottom: 14px;">
              <label for="author">Author</label>
              <input id="author" name="author" value="Cheesidibbl" />
            </div>
            <div style="margin-bottom: 18px;">
              <label for="tags">Tags (comma separated)</label>
              <input id="tags" name="tags" placeholder="writing, notes, process" />
            </div>
            <div style="margin-bottom: 18px;">
              <label for="content">Markdown (use ![Alt text](https://example.com/image.jpg) for images)</label>
              <textarea id="content" name="content" required></textarea>
            </div>
            <div style="margin-bottom: 18px;">
              <label for="upload-image">Upload image from this computer</label>
              <input id="upload-image" name="upload-image" type="file" accept="image/*" />
            </div>
            <div class="button-row">
              <button type="submit">Save post</button>
              <button type="button" class="secondary" id="clear-form">New post</button>
            </div>
            <div class="panel preview-panel">
              <h3>Live preview</h3>
              <div id="preview" class="markdown-preview preview"></div>
            </div>
          </form>
        </section>

        <section class="panel">
          <h2>Existing posts</h2>
          <ul id="post-list" class="list"></ul>
        </section>
      </div>
    </main>

    <script>
      function renderMarkdownPreview(markdown) {
        if (!window.marked || !markdown || !markdown.trim()) {
          return '<p>Preview will appear here.</p>';
        }

        return window.marked.parse(markdown, { breaks: true, gfm: true });
      }

      function updatePreview() {
        const markdown = document.getElementById('content').value || '';
        const preview = document.getElementById('preview');
        preview.innerHTML = renderMarkdownPreview(markdown);
      }

      async function uploadImageFile(file) {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.error || 'Image upload failed.');
        }

        const payload = await response.json();
        return payload.url;
      }

      function clearForm() {
        document.getElementById('post-form').reset();
        document.getElementById('originalSlug').value = '';
        document.getElementById('category').value = 'Notes';
        document.getElementById('author').value = 'Cheesidibbl';
        updatePreview();
      }

      function populateForm(post) {
        document.getElementById('title').value = post.title || '';
        document.getElementById('slug').value = post.slug || '';
        document.getElementById('excerpt').value = post.excerpt || '';
        document.getElementById('image').value = post.image || '';
        document.getElementById('category').value = post.category || 'Notes';
        document.getElementById('publishedAt').value = post.publishedAt ? post.publishedAt.slice(0, 10) : '';
        document.getElementById('author').value = post.author || 'Cheesidibbl';
        document.getElementById('tags').value = (post.tags || []).join(', ');
        document.getElementById('content').value = post.content || '';
        document.getElementById('originalSlug').value = post.slug || '';
        updatePreview();
      }

      async function loadPosts() {
        const list = document.getElementById('post-list');
        const response = await fetch('/api/posts');
        const posts = await response.json();

        const rows = posts.map((post) => {
          const safeTitle = post.title || 'Untitled';
          const safeDate = post.publishedAt || '—';
          const slug = post.slug || '';
          return [
            '<li>',
            '  <div class="list-title">',
            '    <a href="/api/posts?slug=' + encodeURIComponent(slug) + '">' + safeTitle + '</a>',
            '    <button class="edit-button" type="button" data-slug="' + slug + '">Edit</button>',
            '  </div>',
            '  <div style="font-size: 12px; color: #a1a1aa; margin-top: 8px;">' + safeDate + '</div>',
            '</li>',
          ].join('');
        });

        list.innerHTML = rows.join('') || '<li>No posts yet.</li>';

        document.querySelectorAll('.edit-button').forEach((button) => {
          button.addEventListener('click', async () => {
            const slug = button.dataset.slug;
            const response = await fetch('/api/posts?slug=' + encodeURIComponent(slug));
            const post = await response.json();
            if (post && post.slug) {
              populateForm(post);
            }
          });
        });
      }

      document.getElementById('content').addEventListener('input', updatePreview);
      document.getElementById('upload-image').addEventListener('change', async (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        try {
          const imageUrl = await uploadImageFile(file);
          const markdown = document.getElementById('content').value || '';
          const altText = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ') || 'Uploaded image';
          const snippet = '\n\n![' + altText + '](' + imageUrl + ')\n\n';
          document.getElementById('content').value = markdown.trim() + snippet;
          updatePreview();
          event.target.value = '';
        } catch (error) {
          alert(error.message || 'Could not upload image.');
          event.target.value = '';
        }
      });
      document.getElementById('clear-form').addEventListener('click', clearForm);

      document.getElementById('post-form').addEventListener('submit', async (event) => {
        event.preventDefault();
        const form = new FormData(event.target);
        const data = Object.fromEntries(form.entries());

        const markdown = data.content || '';
        const tags = (data.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean);
        const slug = (data.slug || '').trim();
        const originalSlug = (data.originalSlug || '').trim();
        const title = (data.title || '').trim();
        const excerpt = (data.excerpt || '').trim();
        const publishedAt = (data.publishedAt || '').trim() || new Date().toISOString().slice(0, 10);
        const category = (data.category || 'Notes').trim();
        const author = (data.author || 'Cheesidibbl').trim();
        const image = (data.image || '').trim();

        const payload = {
          title,
          slug,
          excerpt,
          category,
          publishedAt,
          author,
          tags,
          image,
          content: markdown,
          originalSlug,
        };

        const response = await fetch('/api/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const error = await response.text();
          alert('Failed to save post: ' + error);
          return;
        }

        clearForm();
        loadPosts();
        alert('Post saved successfully.');
      });

      clearForm();
      loadPosts();
    </script>
  </body>
</html>`;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderIndexHtml());
    return;
  }

  if (url.pathname === "/api/upload") {
    if (req.method !== "POST") {
      res.writeHead(405, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Method not allowed" }));
      return;
    }

    ensureDirectory();

    parseMultipartForm(req)
      .then(({ files }) => {
        const uploadedFile = files.file;

        if (!uploadedFile || !uploadedFile.buffer || uploadedFile.buffer.length === 0) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify({ error: "No file uploaded." }));
          return;
        }

        const originalName = String(uploadedFile.name || "upload");
        const extension = path.extname(originalName).toLowerCase();
        const allowedExtensions = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".avif"];

        if (!allowedExtensions.includes(extension)) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify({ error: "Unsupported file type. Please upload an image." }));
          return;
        }

        const safeName = `${Date.now()}-${sanitizeFileName(path.basename(originalName, extension))}${extension}`;
        const filePath = path.join(UPLOAD_DIR, safeName);
        fs.writeFileSync(filePath, uploadedFile.buffer);

        const url = `http://localhost:${PORT}/uploads/${safeName}`;
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ ok: true, url }));
      })
      .catch((error) => {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: error instanceof Error ? error.message : "Upload failed" }));
      });
    return;
  }

  if (url.pathname.startsWith("/uploads/")) {
    const fileName = decodeURIComponent(url.pathname.replace("/uploads/", ""));
    const filePath = path.join(UPLOAD_DIR, fileName);

    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Image not found" }));
      return;
    }

    const extension = path.extname(fileName).toLowerCase();
    const contentType = {
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".gif": "image/gif",
      ".webp": "image/webp",
      ".svg": "image/svg+xml",
      ".avif": "image/avif",
    }[extension] || "application/octet-stream";

    const fileBuffer = fs.readFileSync(filePath);
    res.writeHead(200, { "Content-Type": contentType, "Cache-Control": "public, max-age=31536000, immutable" });
    res.end(fileBuffer);
    return;
  }

  if (url.pathname === "/api/posts") {
    if (req.method === "POST") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString();
      });
      req.on("end", () => {
        try {
          const payload = JSON.parse(body || "{}");
          const originalSlug = String(payload.originalSlug || "").trim();
          const slug = String(payload.slug || "").trim();
          const title = String(payload.title || slug || "Untitled").trim();
          const excerpt = String(payload.excerpt || "").trim();
          const category = String(payload.category || "Notes").trim();
          const publishedAt = String(payload.publishedAt || new Date().toISOString().slice(0, 10)).trim();
          const author = String(payload.author || "Cheesidibbl").trim();
          const image = String(payload.image || "").trim();
          const tags = Array.isArray(payload.tags) ? payload.tags.map((tag) => String(tag).trim()).filter(Boolean) : [];
          const content = String(payload.content || "").trim();

          if (!slug || !content) {
            res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
            res.end(JSON.stringify({ error: "Slug and content are required." }));
            return;
          }

          if (originalSlug && originalSlug !== slug) {
            const originalFilePath = path.join(BLOG_DIR, `${originalSlug}.md`);
            if (fs.existsSync(originalFilePath)) {
              fs.unlinkSync(originalFilePath);
            }
          }

          const fileName = `${slug}.md`;
          const filePath = path.join(BLOG_DIR, fileName);
          const frontmatter = [
            "---",
            `title: "${title.replace(/"/g, '\\"')}"`,
            `slug: "${slug}"`,
            `excerpt: "${excerpt.replace(/"/g, '\\"')}"`,
            `category: "${category.replace(/"/g, '\\"')}"`,
            `publishedAt: "${publishedAt}"`,
            `updatedAt: "${new Date().toISOString()}"`,
            `author: "${author.replace(/"/g, '\\"')}"`,
            ...(image ? [`image: "${image.replace(/"/g, '\\"')}"`] : []),
            ...(tags.length ? ["tags:", ...tags.map((tag) => `  - ${tag}`)] : []),
            "---",
            "",
            content,
            "",
          ].join("\n");

          fs.writeFileSync(filePath, frontmatter, "utf8");
          res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify({ ok: true, slug, file: fileName }));
        } catch (error) {
          res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify({ error: error instanceof Error ? error.message : "Invalid JSON" }));
        }
      });
      return;
    }

    if (url.searchParams.get("slug")) {
      const slug = url.searchParams.get("slug");
      const filePath = path.join(BLOG_DIR, `${slug}.md`);
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf8");
        const { frontmatter, body } = parseMarkdownFrontmatter(raw);
        const post = {
          slug: frontmatter.slug ?? slug,
          title: frontmatter.title ?? slug,
          excerpt: frontmatter.excerpt ?? "",
          content: body.trim(),
          category: frontmatter.category ?? "Notes",
          publishedAt: frontmatter.publishedAt ?? new Date().toISOString().slice(0, 10),
          updatedAt: frontmatter.updatedAt ?? new Date().toISOString(),
          author: frontmatter.author ?? "Cheesidibbl",
          tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
          image: frontmatter.image ?? "",
        };
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(post, null, 2));
        return;
      }
    }

    const posts = getPostFiles().map(readPost);
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(posts, null, 2));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.on("error", async (error) => {
  if (error && typeof error === "object" && "code" in error && error.code === "EADDRINUSE") {
    try {
      const response = await fetch(`http://localhost:${PORT}/api/posts`);
      if (response.ok) {
        console.log(`Markdown blog source is already running at http://localhost:${PORT}`);
        console.log("Use that existing server or start another instance on a different port with BLOG_SOURCE_PORT=3002.");
        return;
      }
    } catch {
      // no-op, continue with the port conflict guidance below
    }

    console.error(`Port ${PORT} is already in use. To start another instance, set BLOG_SOURCE_PORT to a free port.`);
    console.error("Example: BLOG_SOURCE_PORT=3002 npm run blog:source");
    process.exit(1);
  }

  console.error(error);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`Markdown blog source running at http://localhost:${PORT}`);
  console.log(`Reading posts from ${BLOG_DIR}`);
});
