import Link from "next/link";
import siteConfig from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-zinc-400">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6 text-sm text-zinc-400">
            {siteConfig.author.github && (
              <Link
                href={siteConfig.author.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </Link>
            )}
            {siteConfig.author.email && (
              <Link
                href={`mailto:${siteConfig.author.email}`}
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
