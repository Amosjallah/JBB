import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-gold">404</p>
      <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-5xl">
        This piece drifted off-runway
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you&apos;re looking for isn&apos;t in this collection.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-matte px-10 text-sm font-semibold uppercase tracking-[0.2em] text-background"
      >
        Return home
      </Link>
    </div>
  );
}
