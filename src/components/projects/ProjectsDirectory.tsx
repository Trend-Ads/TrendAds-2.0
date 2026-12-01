"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectItem, ProjectCategorySlug } from "@/types/project";

interface ProjectsDirectoryProps {
  projects: ProjectItem[];
}

const CATEGORIES: { slug: ProjectCategorySlug; label: string }[] = [
  { slug: "all", label: "All Projects" },
  { slug: "ecommerce", label: "E-Commerce & Retail" },
  { slug: "business", label: "Business & Services" },
  { slug: "webapp", label: "Web Apps & Platforms" },
];

export default function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategorySlug>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeProjectModal) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setActiveProjectModal(null);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = original;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [activeProjectModal]);

  // Compute counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    CATEGORIES.forEach((cat) => {
      if (cat.slug !== "all") {
        counts[cat.slug] = projects.filter((p) => p.categorySlug === cat.slug).length;
      }
    });
    return counts;
  }, [projects]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.categorySlug === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch =
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.overview.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.deliverables.some((d) => d.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  const createWhatsAppInquiry = (project: ProjectItem) => {
    const msg = `Hello Trend Ads! 👋\n\nI was looking at your project "${project.client} (${project.domain})" and I would like to build something similar.\n\nCan we discuss timeline and requirements?`;
    return `https://wa.me/918139860663?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="w-full text-slate-900">
      {/* ── Filter Tabs & Search Bar ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white font-semibold shadow-xs"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? "bg-white text-slate-900"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {categoryCounts[cat.slug] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px] sm:min-w-[280px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or domains..."
            className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* ── Active Search Notification ── */}
      {searchQuery && (
        <div className="flex items-center justify-between text-xs text-slate-600 mb-6 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
          <span>
            Found <strong>{filteredProjects.length}</strong> project
            {filteredProjects.length === 1 ? "" : "s"} for &ldquo;{searchQuery}&rdquo;
          </span>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="text-slate-900 font-bold hover:underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      {/* ── Projects Grid: Clean White Cards ── */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Minimal Browser Bar Header */}
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 mx-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-mono text-slate-600 hover:text-slate-900 hover:border-slate-300 truncate text-center transition-colors"
                    title={`Visit ${project.liveUrl}`}
                  >
                    {project.domain}
                  </a>

                  <span className="text-[10px] font-semibold text-slate-400 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-slate-100 text-slate-700 border border-slate-200/80">
                      {project.category}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium truncate">
                      {project.industry}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {project.client}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mt-0.5 line-clamp-1">
                      {project.title}
                    </p>
                  </div>

                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal line-clamp-3">
                    {project.overview}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10.5px] font-medium bg-slate-100 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-5 sm:px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors"
                >
                  <span>Visit Live Site</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>

                <button
                  type="button"
                  onClick={() => setActiveProjectModal(project)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Details →
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center bg-slate-50 rounded-2xl border border-slate-200 p-8">
          <p className="text-sm font-bold text-slate-800">
            No projects found matching your search
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="mt-4 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* ── Detail Modal (Clean White Modal) ── */}
      <AnimatePresence>
        {activeProjectModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs overflow-y-auto"
            onClick={() => setActiveProjectModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
            >
              {/* Modal Top Bar */}
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
                <a
                  href={activeProjectModal.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700 hover:text-slate-900"
                >
                  <span>{activeProjectModal.domain}</span>
                  <span>↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProjectModal(null)}
                  className="w-8 h-8 rounded-full bg-white text-slate-700 hover:text-black flex items-center justify-center text-sm font-bold border border-slate-200 transition-all cursor-pointer shadow-xs"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable details */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    {activeProjectModal.category} · {activeProjectModal.industry}
                  </span>
                  <h2
                    id="project-modal-title"
                    className="text-xl sm:text-2xl font-bold text-slate-900 mt-1"
                  >
                    {activeProjectModal.client}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                    {activeProjectModal.title}
                  </p>
                </div>

                {/* Overview */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-900">Project Overview</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {activeProjectModal.overview}
                  </p>
                </div>

                {/* Deliverables */}
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-2">Key Deliverables</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    {activeProjectModal.deliverables.map((del) => (
                      <div key={del} className="flex items-start gap-2">
                        <span className="text-slate-900 font-bold">•</span>
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-bold text-slate-900 mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProjectModal.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer action */}
                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <a
                    href={activeProjectModal.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 text-center transition-colors"
                  >
                    Visit {activeProjectModal.domain} ↗
                  </a>

                  <a
                    href={createWhatsAppInquiry(activeProjectModal)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-black text-white text-xs font-bold text-center transition-colors"
                  >
                    Build A Similar Project →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
