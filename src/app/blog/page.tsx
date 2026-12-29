import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import FloatingContactButtons from "@/components/floating/FloatingContactButtons";
import BlogDirectory from "@/components/blog/BlogDirectory";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog & Insights — SEO, AI Search & Web Engineering | Trend Ads",
  description:
    "Read guides and insights from Trend Ads on AI search visibility in ChatGPT & Google AI Overviews, AI in website development, and Hybrid Engine Optimisation (HEO).",
  alternates: {
    canonical: "https://www.trend-ads.com/blog",
  },
  openGraph: {
    title: "Blog & Insights | Trend Ads",
    description:
      "Guides on AI search visibility, Hybrid Engine Optimisation (HEO), SEO, and modern website development for businesses in Kochi, Thrissur, and Kerala.",
    url: "https://www.trend-ads.com/blog",
    siteName: "Trend Ads",
    images: [
      {
        url: "https://www.trend-ads.com/logos/logo.png",
        width: 1200,
        height: 630,
        alt: "Trend Ads Blog & Insights",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://www.trend-ads.com/blog#blog",
    name: "Trend Ads Blog & Insights",
    description:
      "Guides on AI search visibility, modern web development, and Hybrid Engine Optimisation (HEO).",
    url: "https://www.trend-ads.com/blog",
    publisher: {
      "@type": "Organization",
      name: "Trend Ads",
      url: "https://www.trend-ads.com",
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      url: `https://www.trend-ads.com/blog/${post.slug}`,
      datePublished: post.publishedAt,
      image: `https://www.trend-ads.com${post.coverImage}`,
      author: {
        "@type": "Organization",
        name: post.author.name,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <Navbar />

      {/* ── Clean White Blog Header ── */}
      <header className="pt-32 pb-12 sm:pt-36 sm:pb-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-medium"
          >
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-semibold">Blog</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 mb-4">
              Insights & Guides
            </span>

            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Trend Ads Blog
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Practical articles on AI search visibility, Hybrid Engine Optimisation (HEO), modern website development, and digital growth for businesses in Kochi, Thrissur, and beyond.
            </p>
          </div>
        </div>
      </header>

      {/* ── Blog Posts Listing ── */}
      <section
        aria-label="Blog articles"
        className="py-12 sm:py-16 max-w-7xl mx-auto px-5 sm:px-8 w-full bg-white flex-1"
      >
        <BlogDirectory posts={BLOG_POSTS} />
      </section>

      <Footer />
      <FloatingContactButtons />
    </main>
  );
}
