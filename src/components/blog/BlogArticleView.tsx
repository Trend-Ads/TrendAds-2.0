import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BlogPost, InlineTextSegment } from "@/types/blog";

interface BlogArticleViewProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

function renderInlineSegments(segments: InlineTextSegment[]) {
  return segments.map((seg, idx) => {
    const content = seg.bold ? (
      <strong className="font-semibold text-slate-900">{seg.text}</strong>
    ) : (
      seg.text
    );

    if (seg.href) {
      const isInternal = seg.href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={idx}
            href={seg.href}
            className="text-[#1B2CC1] font-medium underline underline-offset-4 decoration-[#1B2CC1]/40 hover:decoration-[#1B2CC1] transition-colors"
          >
            {content}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={seg.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1B2CC1] font-medium underline underline-offset-4 decoration-[#1B2CC1]/40 hover:decoration-[#1B2CC1] transition-colors"
        >
          {content}
        </a>
      );
    }

    return <React.Fragment key={idx}>{content}</React.Fragment>;
  });
}

export default function BlogArticleView({
  post,
  relatedPosts,
}: BlogArticleViewProps) {
  const tocHeadings = post.blocks.filter(
    (b): b is Extract<typeof b, { type: "heading" }> =>
      b.type === "heading" && b.level === 2
  );

  return (
    <article className="w-full bg-white text-slate-900 pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* ── Breadcrumb Navigation ── */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6 font-medium"
        >
          <Link href="/" className="hover:text-slate-900 transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-slate-900 transition-colors">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-semibold truncate max-w-[240px] sm:max-w-md">
            {post.title}
          </span>
        </nav>

        {/* ── Article Header ── */}
        <header className="space-y-5 pb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="px-3 py-1 rounded-full font-semibold bg-slate-100 text-slate-800 border border-slate-200">
              {post.category}
            </span>
            <time
              dateTime={post.publishedAt}
              className="text-slate-500 font-medium"
            >
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden="true" className="text-slate-300">
              •
            </span>
            <span className="text-slate-500 font-medium">{post.readTime}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.18]">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3 pt-1">
            <div className="w-9 h-9 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
              TA
            </div>
            <div className="text-xs">
              <p className="font-bold text-slate-900">{post.author.name}</p>
              <p className="text-slate-500">{post.author.role}</p>
            </div>
          </div>
        </header>

        {/* ── Cover Figure ── */}
        <figure className="my-8 sm:my-10">
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-xs">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
          <figcaption className="mt-2.5 text-center text-xs text-slate-500">
            {post.coverImageAlt}
          </figcaption>
        </figure>

        {/* ── Table of Contents ── */}
        {tocHeadings.length > 0 && (
          <nav
            aria-label="Table of contents"
            className="mb-10 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200"
          >
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              In This Article
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-[13px] text-slate-600 list-decimal list-inside">
              {tocHeadings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="hover:text-[#1B2CC1] hover:underline underline-offset-2 transition-colors"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* ── Semantic Article Body ── */}
        <section className="space-y-5 text-slate-700 leading-[1.78]">
          {post.blocks.map((block, index) => {
            if (block.type === "heading") {
              if (block.level === 2) {
                return (
                  <h2
                    key={`${block.id}-${index}`}
                    id={block.id}
                    className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight pt-6 pb-1 scroll-mt-24"
                  >
                    {block.text}
                  </h2>
                );
              }
              return (
                <h3
                  key={`${block.id}-${index}`}
                  id={block.id}
                  className="text-base sm:text-lg font-bold text-slate-900 tracking-tight pt-4 scroll-mt-24"
                >
                  {block.text}
                </h3>
              );
            }

            if (block.type === "list") {
              return (
                <ul
                  key={`list-${index}`}
                  className="list-disc pl-6 space-y-2 text-sm sm:text-[15.5px] text-slate-700"
                >
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="leading-relaxed">
                      {item.label && (
                        <strong className="font-semibold text-slate-900">
                          {item.label}{" "}
                        </strong>
                      )}
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="text-[#1B2CC1] underline underline-offset-4"
                        >
                          {item.text}
                        </Link>
                      ) : (
                        item.text
                      )}
                    </li>
                  ))}
                </ul>
              );
            }

            return (
              <p
                key={`p-${index}`}
                className="text-sm sm:text-[15.5px] text-slate-700 leading-[1.78]"
              >
                {renderInlineSegments(block.segments)}
              </p>
            );
          })}
        </section>

        {/* ── Tags Footer ── */}
        <footer className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Topics:</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href="/blog"
            className="text-xs font-bold text-slate-900 hover:text-[#1B2CC1] transition-colors"
          >
            ← Back to All Articles
          </Link>
        </footer>

        {/* ── Consultation CTA ── */}
        <aside className="mt-12 p-7 sm:p-9 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Need help improving your website & AI search visibility?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Speak with our Kochi and Kerala-based digital engineering and marketing team at Trend Ads.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/#contact"
              className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-semibold transition-colors"
            >
              Contact Trend Ads →
            </Link>
          </div>
        </aside>

        {/* ── Related Articles ── */}
        {relatedPosts.length > 0 && (
          <section
            aria-label="More articles"
            className="mt-14 pt-10 border-t border-slate-200"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              More From Our Blog
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <article
                  key={rel.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="block relative w-full aspect-[16/9] bg-slate-100 border-b border-slate-100"
                    >
                      <Image
                        src={rel.coverImage}
                        alt={rel.coverImageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 420px"
                      />
                    </Link>
                    <div className="p-5 space-y-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-slate-100 text-slate-700">
                        {rel.category}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        <Link
                          href={`/blog/${rel.slug}`}
                          className="hover:text-[#1B2CC1] transition-colors"
                        >
                          {rel.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-4">
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="text-xs font-bold text-slate-900 hover:text-[#1B2CC1]"
                    >
                      Read Article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
