"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"

const designs = [
  {
    id: "w3schools",
    title: "W3 Schools Redesign",
    description: "Description coming soon.",
    overlayDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    figmaUrl: "PASTE_W3SCHOOLS_FIGMA_URL_HERE",
  },
  {
    id: "1332-mobile",
    title: "1332 Mobile App",
    description: "Description coming soon.",
    overlayDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    figmaUrl: "PASTE_1332_FIGMA_URL_HERE",
  },
]

export default function DesignsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const active = designs.find((d) => d.id === selectedId) ?? null

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Designs
      </h1>
      <p className="mt-2 text-zinc-500 dark:text-zinc-400">
        UI/UX work and visual explorations.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {designs.map(({ id, title, description }) => (
          <button
            key={id}
            onClick={() => setSelectedId(id)}
            className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 text-left transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <div className="aspect-video w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <span className="text-sm text-zinc-400 dark:text-zinc-500">Click to view</span>
            </div>
            <div className="px-4 py-4">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative flex w-full max-w-7xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3 dark:border-zinc-800">
              <span className="font-semibold text-zinc-900 dark:text-zinc-50">{active.title}</span>
              <button
                onClick={() => setSelectedId(null)}
                className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="flex flex-col md:flex-row h-[78vh]">
              <iframe
                src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(active.figmaUrl)}`}
                className="w-full md:w-[60%] h-64 md:h-full border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800"
                allowFullScreen
              />
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-3">Design Process</h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{active.overlayDescription}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
