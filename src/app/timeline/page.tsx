import { Suspense } from "react";
import { getTimeline } from "@/lib/content/registry";
import Link from "next/link";

export default function TimelinePage() {
  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Timeline</h1>
        <p className="text-zinc-400 mb-8">A chronological view of all projects and experiments.</p>
        
        <Suspense fallback={<div>Loading timeline...</div>}>
          <TimelineContent />
        </Suspense>
      </div>
    </div>
  );
}

async function TimelineContent() {
  const timeline = await getTimeline();

  if (timeline.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-zinc-400">No timeline data available.</p>
      </div>
    );
  }

  // Group by year
  const groupedByYear = timeline.reduce((acc, item) => {
    const year = item.year;
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(item);
    return acc;
  }, {} as Record<number, typeof timeline>);

  const sortedYears = Object.keys(groupedByYear).sort((a, b) => parseInt(b) - parseInt(a));

  return (
    <div className="space-y-12">
      {sortedYears.map((year) => (
        <div key={year}>
          <h2 className="text-2xl font-bold mb-6 text-zinc-300">{year}</h2>
          <div className="space-y-4">
            {groupedByYear[parseInt(year)].map((item) => (
              <div
                key={`${item.type}-${item.item.id}`}
                className="relative pl-8 pb-4 border-l-2 border-zinc-800 last:border-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-zinc-700 rounded-full -translate-x-1/2"></div>
                
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 mb-1 block">
                      {item.type}
                    </span>
                    <Link
                      href={`/${item.type}s/${item.item.slug}`}
                      className="text-lg font-semibold hover:text-zinc-300 transition-colors"
                    >
                      {item.item.title}
                    </Link>
                    <p className="text-zinc-400 text-sm mt-1 line-clamp-2">
                      {item.item.shortDescription}
                    </p>
                  </div>
                  <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded ml-4">
                    {item.item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
