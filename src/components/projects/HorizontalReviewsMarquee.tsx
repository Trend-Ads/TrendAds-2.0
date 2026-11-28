"use client";

import React from "react";
import Image from "next/image";
import { CLIENT_REVIEWS, ClientReview } from "@/data/reviews";

export default function HorizontalReviewsMarquee() {
  const rowOne = [...CLIENT_REVIEWS, ...CLIENT_REVIEWS];
  const rowTwo = [
    ...CLIENT_REVIEWS.slice(3),
    ...CLIENT_REVIEWS.slice(0, 3),
    ...CLIENT_REVIEWS.slice(3),
    ...CLIENT_REVIEWS.slice(0, 3),
  ];

  const renderReviewCard = (item: ClientReview, index: number, prefix: string) => (
    <div
      key={`${prefix}-${item.id}-${index}`}
      className="w-[320px] sm:w-[380px] shrink-0 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between select-none"
    >
      <div>
        {/* Top: Stars + Metric Badge */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-0.5 text-amber-400 text-sm">
            {[...Array(item.rating)].map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>

          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
            {item.metricBadge}
          </span>
        </div>

        {/* Review Quote */}
        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal mb-4">
          &ldquo;{item.review}&rdquo;
        </p>
      </div>

      {/* Reviewer Details */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
            <Image
              src={item.avatar}
              alt={item.name}
              fill
              className="object-cover"
              sizes="36px"
            />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 truncate flex items-center gap-1">
              <span>{item.name}</span>
              <span className="text-[10px] text-blue-600 font-bold" title="Verified Client">
                ✓
              </span>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              {item.role} · {item.company}
            </p>
          </div>
        </div>

        <span className="text-[10px] text-slate-400 font-medium shrink-0">
          {item.service}
        </span>
      </div>
    </div>
  );

  return (
    <section className="relative w-full py-16 sm:py-20 bg-white border-t border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 mb-10 text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 mb-3">
          Client Feedback
        </span>

        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          What Our Clients Say
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
          Honest reviews from founders and marketing teams we have worked with.
        </p>
      </div>

      {/* ── Marquee Flow Wrapper with White Edge Fades ── */}
      <div className="relative w-full overflow-hidden space-y-4">
        {/* Left & Right Edge Fades into White */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

        {/* Track 1: Moving Right-to-Left */}
        <div className="animate-marquee-flow flex items-center gap-4">
          {rowOne.map((rev, i) => renderReviewCard(rev, i, "row1"))}
        </div>

        {/* Track 2: Moving Left-to-Right */}
        <div className="animate-marquee-flow-reverse flex items-center gap-4">
          {rowTwo.map((rev, i) => renderReviewCard(rev, i, "row2"))}
        </div>
      </div>

      <p className="text-center text-[11px] text-slate-400 mt-5">
        Hover to pause the reviews
      </p>
    </section>
  );
}
