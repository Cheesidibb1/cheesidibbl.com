import Link from "next/link";

export default function StoreCancelPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/15 text-3xl text-amber-300">
        !
      </div>
      <p className="mb-3 text-sm uppercase tracking-[0.24em] text-amber-300">Checkout cancelled</p>
      <h1 className="text-4xl font-semibold text-white">Payment was not completed.</h1>
      <p className="mt-4 max-w-xl text-lg text-zinc-300">
        No charges were made. You can try again anytime and pick the plan that fits your next build.
      </p>
      <div className="mt-8">
        <Link
          href="/store"
          className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          Return to store
        </Link>
      </div>
    </div>
  );
}
