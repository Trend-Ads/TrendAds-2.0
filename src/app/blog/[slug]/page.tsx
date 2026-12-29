import { notFound } from "next/navigation";
import { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import FloatingContactButtons from "@/components/floating/FloatingContactButtons";
import BlogArticleView from "@/components/blog/BlogArticleView";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Trend Ads Blog",
    };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.tags,
    alternates: {
      canonical: `https://www.trend-ads.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `https://www.trend-ads.com/blog/${post.slug}`,
      siteName: "Trend Ads",
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: `https://www.trend-ads.com${post.coverImage}`,
          width: 1200,
          height: 675,
          alt: post.coverImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [`https://www.trend-ads.com${post.coverImage}`],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `https://www.trend-ads.com${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.trend-ads.com/blog/${post.slug}`,
    },
    author: {
      "@type": "Organization",
      name: post.author.name,
      url: "https://www.trend-ads.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Trend Ads",
      logo: {
        "@type": "ImageObject",
        url: "https://www.trend-ads.com/logos/logo.png",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.trend-ads.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.trend-ads.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.trend-ads.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />
      <BlogArticleView post={post} relatedPosts={relatedPosts} />
      <Footer />
      <FloatingContactButtons />
    </main>
  );
}
