import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 md:px-8">
      <Link
        href="/blog"
        className="text-xs uppercase tracking-[0.25em] text-muted hover:text-foreground"
      >
        ← Journal
      </Link>
      <p className="mt-8 text-xs uppercase tracking-[0.25em] text-gold">
        {post.date} · {post.readTime}
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-5xl">
        {post.title}
      </h1>
      <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl">
        <Image
          src={post.image}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>
      <div className="mt-12 max-w-none space-y-6 text-muted">
        <p>{post.excerpt}</p>
        <p>
          This editorial continues our exploration of proportion, fabric hand-feel,
          and how modern African fashion intersects with global streetwear codes. In
          production, CMS-driven long-form content would render here with galleries,
          pull quotes, and product embeds.
        </p>
        <p>
          JBB Empire treats each story as a lookbook chapter — styling notes you can
          shop immediately via linked SKUs and complete-the-look modules.
        </p>
      </div>
    </article>
  );
}
