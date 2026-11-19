"use client";

import Link from "next/link";
import { useState } from "react";

const products = [
  {
    id: "starter-kit",
    name: "Starter Kit",
    price: 29,
    description: "A practical bundle of design prompts, project checklists, and starter assets.",
    features: ["4 design prompts", "Project planning template", "Downloadable assets"],
    featured: false,
  },
  {
    id: "studio-bundle",
    name: "Studio Bundle",
    price: 79,
    description: "Everything needed to launch a polished portfolio project or digital product sprint.",
    features: ["All starter kit materials", "Launch checklist", "UI motion tips"],
    featured: true,
  },
  {
    id: "custom-build",
    name: "Custom Build",
    price: 149,
    description: "A one-off consulting package for product strategy, UI polish, and launch planning.",
    features: ["1-hour strategy call", "Implementation roadmap", "Priority follow-up"],
    featured: false,
  },
] as const;

export default function StorePage() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout(productId: string) {
    setError(null);
    setIsLoading(productId);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Unable to start checkout.");
      }

      window.location.assign(data.url);
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Something went wrong while starting checkout."
      );
    } finally {
      setIsLoading((current) => (current === productId ? null : current));
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-24">
      <header className="mb-12 max-w-3xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-zinc-400">
          Store
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Build smarter ideas into something real.
        </h1>
        <p className="mt-4 text-lg text-zinc-300">
          Pick a digital product, complete checkout, and get instant access to the assets and patterns
          needed to move fast.
        </p>
      </header>

      {error ? (
        <div className="mb-8 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className={`relative rounded-3xl border p-6 shadow-2xl shadow-black/20 ${
              product.featured
                ? "border-sky-500/60 bg-sky-500/10"
                : "border-zinc-800 bg-zinc-950/60"
            }`}
          >
            {product.featured ? (
              <span className="absolute right-6 top-6 rounded-full border border-sky-400/40 bg-sky-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-200">
                Most popular
              </span>
            ) : null}

            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Digital pack</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">{product.name}</h2>
              <div className="mt-4 flex items-end gap-2">
                <span className="text-4xl font-bold text-white">${product.price}</span>
                <span className="pb-1 text-sm text-zinc-400">USD</span>
              </div>
            </div>

            <p className="mb-6 text-sm leading-6 text-zinc-300">{product.description}</p>

            <ul className="mb-8 space-y-3 text-sm text-zinc-200">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="inline-block h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleCheckout(product.id)}
              disabled={isLoading === product.id}
              className="w-full rounded-full bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
            >
              {isLoading === product.id ? "Preparing checkout..." : `Buy ${product.name}`}
            </button>
          </article>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-zinc-800 bg-zinc-950/60 p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Need something custom?</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Commission a build or design sprint.</h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-full border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-900"
          >
            Explore project work
          </Link>
        </div>
      </div>
    </div>
  );
}
