import Link from "next/link";

export default async function StoreSuccessPage({
  searchParams,
}: {
  searchParams?: Promise<{ session_id?: string }> | { session_id?: string };
}) {
  const params = searchParams ? await Promise.resolve(searchParams) : {};

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-3xl text-emerald-300">
        ✓
      </div>
      <p className="mb-3 text-sm uppercase tracking-[0.24em] text-emerald-300">Payment successful</p>
      <h1 className="text-4xl font-semibold text-white">Your order is confirmed.</h1>
      <p className="mt-4 max-w-xl text-lg text-zinc-300">
        Thanks for supporting the work. Your purchase has been processed successfully.
        {params.session_id ? ` Session ID: ${params.session_id}` : ""}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          Back to world
        </Link>
        <Link
          href="/store"
          className="rounded-full border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-900"
        >
          Browse more
        </Link>
      </div>
    </div>
  );
}
