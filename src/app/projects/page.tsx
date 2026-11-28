import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import FloatingContactButtons from "@/components/floating/FloatingContactButtons";
import ProjectsDirectory from "@/components/projects/ProjectsDirectory";
import HorizontalReviewsMarquee from "@/components/projects/HorizontalReviewsMarquee";
import { PROJECTS_DATA } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects & Portfolio | Trend Ads",
  description:
    "Explore our projects, web applications, mobile platforms, and performance marketing case studies by Trend Ads.",
  alternates: {
    canonical: "https://www.trend-ads.com/projects",
  },
  openGraph: {
    title: "Projects & Portfolio | Trend Ads",
    description:
      "Explore our projects, web applications, mobile platforms, and performance marketing case studies by Trend Ads.",
    url: "https://www.trend-ads.com/projects",
    siteName: "Trend Ads",
    images: [
      {
        url: "https://www.trend-ads.com/logos/logo.png",
        width: 1200,
        height: 630,
        alt: "Trend Ads Projects & Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col justify-between">
      {/* Global Navigation */}
      <Navbar />

      {/* ── Simple Clean Header Area ── */}
      <section className="pt-32 pb-12 sm:pt-36 sm:pb-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-medium">
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Projects</span>
          </div>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 mb-4">
              Our Work
            </span>

            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Selected Projects & Case Studies
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              A curated look at the websites, mobile applications, and growth campaigns we have designed, built, and scaled for our clients.
            </p>
          </div>

          {/* ── Key Metrics Strip (Clean White) ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 pt-8 border-t border-slate-100">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-bold text-slate-900">4.8x</div>
              <div className="text-xs font-semibold text-slate-700 mt-1">Average Client ROAS</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Meta & Google Ads</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-bold text-slate-900">99+</div>
              <div className="text-xs font-semibold text-slate-700 mt-1">Lighthouse Score</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Speed & SEO Performance</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-bold text-slate-900">$15M+</div>
              <div className="text-xs font-semibold text-slate-700 mt-1">Client Revenue Generated</div>
              <p className="text-[11px] text-slate-500 mt-0.5">E-Commerce & B2B</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-bold text-slate-900">100+</div>
              <div className="text-xs font-semibold text-slate-700 mt-1">Projects Delivered</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Global Client Base</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Projects Directory ── */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-5 sm:px-8 w-full bg-white">
        <ProjectsDirectory projects={PROJECTS_DATA} />
      </section>

      {/* ── Flowing Reviews Marquee (White & Simple) ── */}
      <HorizontalReviewsMarquee />

      {/* ── Simple Bottom Call to Action ── */}
      <section className="py-16 sm:py-20 max-w-5xl mx-auto px-5 sm:px-8 w-full bg-white">
        <div className="p-8 sm:p-12 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Have a project in mind?
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Let&apos;s talk about your requirements, timeline, and how we can help you build your digital product or scale your business.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="https://wa.me/918139860663?text=Hello%20Trend%20Ads!%20I%20would%20like%20to%20discuss%20a%20new%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-slate-900 hover:bg-black text-white font-semibold text-xs transition-colors"
            >
              Chat on WhatsApp →
            </a>

            <Link
              href="/#contact"
              className="px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs border border-slate-200 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Global Footer & Floating Buttons */}
      <Footer />
      <FloatingContactButtons />
    </main>
  );
}
