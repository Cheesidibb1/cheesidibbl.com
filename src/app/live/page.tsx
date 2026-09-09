import { Suspense } from "react";
import { getLiveServices } from "@/lib/content/registry";

export const revalidate = 60;

export default function LivePage() {
  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Live Status</h1>
        <p className="text-zinc-400 mb-8">Real-time status of projects and services.</p>
        
        <Suspense fallback={<div>Loading status...</div>}>
          <LiveContent />
        </Suspense>
      </div>
    </div>
  );
}

async function LiveContent() {
  const services = await getLiveServices();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <div
          key={service.id}
          className="p-6 border border-zinc-800 rounded-lg bg-zinc-900/50"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold">{service.name}</h3>
              {service.description && (
                <p className="text-sm text-zinc-500 mt-1">{service.description}</p>
              )}
            </div>
            <StatusBadge status={service.status} />
          </div>

          {service.projectSlug && (
            <a
              href={`/projects/${service.projectSlug}`}
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
            >
              View Project →
            </a>
          )}

          {service.url && (
            <a
              href={service.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Visit Service →
            </a>
          )}

          {typeof service.uptime === "number" && (
            <div className="mt-4 border-t border-zinc-800 pt-4">
              <div className="text-xs uppercase tracking-wider text-zinc-500">Uptime</div>
              <div className="text-3xl font-bold text-white">{service.uptime.toFixed(2)}%</div>
            </div>
          )}

          {service.lastChecked && (
            <div className="mt-2 text-xs text-zinc-500">
              Last checked: {new Date(service.lastChecked).toLocaleString()}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    online: {
      label: "ONLINE",
      className: "bg-green-900 text-green-300 border-green-700",
      dot: "bg-green-500",
    },
    offline: {
      label: "OFFLINE",
      className: "bg-red-900 text-red-300 border-red-700",
      dot: "bg-red-500",
    },
    degraded: {
      label: "DEGRADED",
      className: "bg-yellow-900 text-yellow-300 border-yellow-700",
      dot: "bg-yellow-500",
    },
    unknown: {
      label: "UNKNOWN",
      className: "bg-zinc-800 text-zinc-300 border-zinc-700",
      dot: "bg-zinc-500",
    },
  };

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.unknown;

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded border ${config.className}`}>
      <div className={`w-2 h-2 rounded-full ${config.dot}`}></div>
      <span className="text-xs font-medium">{config.label}</span>
    </div>
  );
}
