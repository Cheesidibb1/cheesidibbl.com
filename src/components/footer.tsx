import Link from "next/link";
import siteConfig from "@/content/site";

/** Status bar along the bottom of the desktop window. */
export default function Footer() {
  const cell = "px-2 py-0.5 shadow-[inset_1px_1px_#808080,inset_-1px_-1px_#fff]";
  return (
    <footer className="mt-6 flex flex-wrap gap-1 border-t border-[#808080] bg-[#c0c0c0] p-1 text-xs text-black">
      <span className={`${cell} flex-1`}>
        © {new Date().getFullYear()} {siteConfig.name} — self-hosted, best viewed in any browser
      </span>
      {siteConfig.author.github && (
        <Link href={siteConfig.author.github} target="_blank" rel="noopener noreferrer" className={`${cell} hover:underline`}>
          GitHub
        </Link>
      )}
      {siteConfig.author.email && (
        <Link href={`mailto:${siteConfig.author.email}`} className={`${cell} hover:underline`}>
          Contact
        </Link>
      )}
    </footer>
  );
}
