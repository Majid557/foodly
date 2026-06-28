import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="font-display text-8xl text-chili">404</p>
      <h1 className="font-display mt-6 text-4xl">This table isn't set.</h1>
      <p className="mt-3 text-paper/50">
        We couldn't find what you were looking for. It may have moved or
        doesn't exist.
      </p>
      <Link
        href="/"
        className="font-mono mt-8 inline-block border-2 border-chili bg-chili px-7 py-3.5 text-sm font-bold uppercase text-bg"
      >
        Back to Foodly
      </Link>
    </div>
  );
}
