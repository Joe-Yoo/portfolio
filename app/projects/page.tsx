"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"

const projects = [
  {
    id: "hurricane",
    title: "Hurricane Path Uncertainty Visualization",
    description: "Interactive D3.js hurricane path visualizer with user-controlled storm trajectories within NHC forecast cones. Renders dynamic wind, precipitation, and impact overlays that update in real time based on user input.",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    tags: ["HTML", "CSS", "JavaScript", "D3.js"],
    period: "Jan. 2026 – May 2026",
  },
  {
    id: "eid",
    title: "EID Image Classification Dashboard",
    description: "Full-stack web application enabling users to annotate and classify earthquake damage images. Designed the interactive image gallery dashboard and integrated frontend components with the backend API.",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    tags: ["Python", "JavaScript", "React"],
    period: "Aug. 2025 – Dec. 2025",
  },
  {
    id: "rising-numbers",
    title: "Georgia Tech — Rising Numbers Rising Standards",
    description: "Web application showcasing interactive visualizations about Georgia Tech's demographics using datasets provided by Georgia Tech.",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    tags: ["TypeScript", "React", "Tableau"],
    period: "Aug. 2025 – Dec. 2025",
  },
  {
    id: "pugportal",
    title: "PUGPortal",
    description: "Cross-platform mobile app for organizing local pick-up sports games. Implemented the user account system for authentication, activity tracking, and game-stat logging.",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    tags: ["TypeScript", "React Native", "Firebase"],
    period: "Jan. 2025 – May 2025",
  },
  {
    id: "cinematch",
    title: "CineMatch",
    description: "Full-stack web application for tracking watched movies, managing wishlists, and generating recommendations. Implemented backend endpoints that streamlined TMDB API integration and frontend data retrieval.",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    tags: ["JavaScript", "Java", "React", "GCP", "Firebase"],
    period: "Oct. 2023 – Nov. 2023",
  },
]

export default function ProjectsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const active = projects.find((p) => p.id === selectedId) ?? null

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
        Projects
      </h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        Things I&apos;ve built.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map(({ id, title, description, tags, period }) => (
          <button
            key={id}
            onClick={() => setSelectedId(id)}
            className="group flex flex-col gap-3 rounded-xl border border-slate-900 p-6 text-left transition-colors hover:border-teal-400 dark:border-slate-700 dark:hover:border-teal-500"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-semibold text-slate-900 group-hover:text-teal-700 dark:text-slate-50 dark:group-hover:text-teal-300 transition-colors">
                {title}
              </h2>
              <span className="shrink-0 text-xs text-slate-400">{period}</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed dark:text-slate-400">
              {description}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto pt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-950/60 dark:text-teal-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-900/20 px-6 py-4 dark:border-white/10">
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-slate-900 dark:text-slate-50">{active.title}</span>
                <span className="text-xs text-slate-400">{active.period}</span>
              </div>
              <button
                onClick={() => setSelectedId(null)}
                className="mt-0.5 shrink-0 rounded-md p-1.5 text-slate-400 transition-colors hover:bg-teal-50 hover:text-teal-700 dark:hover:bg-teal-900/40 dark:hover:text-teal-300"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 py-5 max-h-[70vh] flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-950/60 dark:text-teal-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{active.detail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
