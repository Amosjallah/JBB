import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/content";

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 md:px-8">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Journal</p>
        <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-5xl md:text-6xl">
          Fashion notes & culture
        </h1>
        <p className="mt-4 text-muted">
          Style inspiration feed — drops, tailoring tricks, and Accra nights energy.
        </p>
      </header>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative aspect-[16/10]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.25em] text-muted">
                  {post.date} · {post.readTime}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl group-hover:text-gold">
                  {post.title}
                </h2>
                <p className="mt-3 text-muted">{post.excerpt}</p>
                <span className="mt-6 inline-block text-sm uppercase tracking-[0.2em]">
                  Read story →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
