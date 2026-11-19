import { Marked, Renderer } from "marked";

const renderer = new Renderer();

renderer.image = ({ href, title, text }) => {
  const src = href ?? "";
  const alt = text ?? "";
  const titleAttr = title ? ` title="${title.replace(/"/g, "&quot;")}"` : "";
  const srcAttr = src.replace(/"/g, "&quot;");
  const altAttr = alt.replace(/"/g, "&quot;");

  return `<img src="${srcAttr}" alt="${altAttr}"${titleAttr} loading="lazy" />`;
};

const parser = new Marked({
  renderer,
  gfm: true,
  breaks: true,
});

export function renderMarkdown(markdown: string): string {
  if (!markdown || !markdown.trim()) {
    return "";
  }

  return parser.parse(markdown) as string;
}
