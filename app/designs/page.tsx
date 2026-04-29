"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import Image from "next/image"
import w3schools from "../images/w3schools/w3schools.png"
import ds1332 from "../images/1332/1332.png"
import affinityDiagram from "../images/w3schools/affinity_diagram.png"
import lowFi from "../images/w3schools/low-fi.jpg"
import midFi from "../images/w3schools/mid-fi.png"
import highFi from "../images/w3schools/high-fi.png"

type SectionImage = { src: typeof w3schools; label: string }
type Section = { title: string; content: string; images?: SectionImage[] }

type Design = {
  id: string
  title: string
  description: string
  sections: Section[]
  videoUrl?: string
  overlayTitle?: string
  figmaUrl: string
  image: typeof w3schools
}

const designs: Design[] = [
  {
    id: "w3schools",
    title: "W3 Schools Redesign",
    description: "A UX redesign addressing W3Schools' core gaps in prior knowledge activation and self-directed learning.",
    figmaUrl: "https://www.figma.com/design/sTikvaT4CEJlj1YvxSeiBG/Group-4--W3Schools-Assignment-8?node-id=4004-4637&t=lMaZT0VugsWxfxyy-1",
    image: w3schools,
    videoUrl: "https://drive.google.com/file/d/1tDGHM5GzJSTcB8jl-xg7fBH-MQc5u7gF/view?resourcekey",
    sections: [
      {
        title: "a. Background & Pain Points",
        content: "W3Schools has several notable shortcomings in supporting prior knowledge and effective learning. The platform offers little to no features that activate or assess what users already know, and while it does a reasonable job teaching syntax, it fails to connect new concepts to users' existing mental models or schemas. The site also feels outdated and bloated compared to modern web applications, with sharp visual dividers, a cluttered layout, bugs, and dead links undermining the experience. Additionally, the expected knowledge level is unclear, as beginner tutorials sit alongside complex topics without clear guidance, leaving users disoriented. Overall, learning concepts feel disconnected from one another, making it difficult for users to build coherent, integrated understanding.",
      },
      {
        title: "b. UX Research",
        content: "To better understand how users interact with W3Schools and where the platform falls short, our team conducted contextual inquiries and compiled findings into an affinity diagram. From our research, two overarching pain point categories emerged: ASSESS, focused on meta-cognitive learning, and APPLY, focused on applied proficiency. Under ASSESS, users expressed a need for diagnostic quizzes to identify knowledge gaps, more visual learning tools, personal annotation features, and stronger testing mechanisms like output prediction and labs. Under APPLY, users wanted refresher courses, a clearer topic selection structure illustrating skill levels, prerequisite checklists before starting new topics, and an updated mastery tracking system. These findings shaped the five features our group designed to address W3Schools' core gaps in prior knowledge activation and self-directed learning.",
        images: [
          { src: affinityDiagram, label: "Affinity Diagram" },
        ],
      },
      {
        title: "c. Design Inspirations",
        content: "The five features designed for W3Schools are grounded in established learning science principles, primarily centered on Piaget's theory of Constructivism, which frames learning as the continuous creation, updating, and refinement of mental models. A recurring theme across the features is the activation and assessment of prior knowledge, drawing on Ambrose et al.'s finding that prior knowledge, whether accurate or not, directly shapes a learner's ability to acquire new material. The features address both declarative knowledge (knowing facts) and procedural knowledge (knowing how and when to apply concepts), recognizing that the two are deeply interdependent, as Hailikari et al. note that strong declarative knowledge is often a prerequisite for procedural success. Several features focus on correcting inaccurate or insufficient knowledge early, before flawed mental models become entrenched, while others aim to activate existing schemas so users can assimilate new content more effectively by connecting it to what they already know. Together, the features shift W3Schools from passive content consumption toward active, metacognitive engagement with material.",
      },
      {
        title: "d. Low & Mid-Fidelity Prototyping",
        content: "The \"Before You Read\" feature went through several iterations before reaching its final form. Initially conceived as a Real World Analogies page that drew relatable comparisons to concepts and highlighted similarities across programming languages, early feedback raised concerns about relatability and whether the approach effectively activated prior knowledge. Moving into the mid-fidelity prototype, the feature was built out in Figma with a clearer outline of what information to present, but relatability remained a persistent concern. UI feedback also emerged at this stage, calling for an overlay-style interaction and clearer navigation back to the home page.",
        images: [
          { src: lowFi, label: "Low-Fidelity Prototype" },
          { src: midFi, label: "Mid-Fidelity Prototype" },
        ],
      },
      {
        title: "e. User Testing & Final Prototype",
        content: "By the high-fidelity stage, the feature shifted focus toward a small code self-assessment and dropped the real world applications section entirely, as it proved unrealistic to find analogies relevant to all users. Final feedback pushed for the inclusion of code comparisons across languages and further UI polish, ultimately shaping a more targeted and technically grounded feature.",
        images: [
          { src: highFi, label: "High-Fidelity Prototype" },
        ],
      },
    ],
  },
  {
    id: "1332-mobile",
    title: "1332 Mobile App",
    description: "A mobile app prototype introducing linear data structures following the prerequisite learning flow of Georgia Tech's CS 1332.",
    figmaUrl: "https://www.figma.com/design/uZy29sUn0lp6aqNwEbCGl9/1332-Data-Structures?node-id=2-3&t=I04Svg1KtW7hVdIA-1",
    image: ds1332,
    overlayTitle: "Design Rationale",
    videoUrl: "https://drive.google.com/file/d/1xtNmhE3vEzQVaS-P1qOqmKOggz1E0Nkf/view?usp=sharing",
    sections: [
      {
        title: "",
        content: "I was the Head TA for the Data Structures and Algorithms class at Georgia Tech (CS 1332), and so this is a topic that I was really familiar with. This app is designed to introduce the ideas of linear data structures to the users with a logic flow that follows some prerequisite knowledge order that was also designed by the class. So in theory, my app would make the user start with the \"Lists\" lesson first, and lock all the other lessons until the List lesson is complete. After completing that, the user would then be able to start the concrete data structures before moving on to Stacks and Queues which require prerequisite knowledge from ArrayLists and LinkedLists. Thus, this app follows that learning flow that the class goes through to help familiarize the student with the class content. While building this prototype, I was able to learn better practices when designing things in Figma. It's cool to apply what we learned in the Figma demos in class into designing something about a class that I used to teach.",
      },
    ],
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
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
        Designs
      </h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        UI/UX work and visual explorations.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {designs.map(({ id, title, description, image }) => (
          <button
            key={id}
            onClick={() => setSelectedId(id)}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-900 text-left transition-colors hover:border-teal-400 dark:border-slate-700 dark:hover:border-teal-500"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-teal-50 dark:bg-teal-950/40">
              <Image src={image} alt={title} fill className="object-cover" />
            </div>
            <div className="px-4 py-4">
              <h2 className="font-semibold text-slate-900 group-hover:text-teal-700 dark:text-slate-50 dark:group-hover:text-teal-300 transition-colors">{title}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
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
            className="relative flex w-full max-w-7xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-900/20 px-5 py-3 dark:border-white/10">
              <span className="font-semibold text-slate-900 dark:text-slate-50">{active.title}</span>
              <button
                onClick={() => setSelectedId(null)}
                className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-teal-50 hover:text-teal-700 dark:hover:bg-teal-900/40 dark:hover:text-teal-300"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="flex flex-col md:flex-row h-[78vh]">
              <iframe
                src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(active.figmaUrl)}`}
                className="w-full md:w-[60%] h-64 md:h-full border-b md:border-b-0 md:border-r border-slate-900/20 dark:border-white/10"
                allowFullScreen
              />
              <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">
                <h3 className="font-semibold text-slate-900 dark:text-slate-50">{active.overlayTitle ?? "Design Process"}</h3>
                {active.sections.map(({ title, content, images }) => (
                  <div key={title} className="flex flex-col gap-2">
                    {title && (
                      <h3 className="text-sm font-semibold text-teal-700 dark:text-teal-400">{title}</h3>
                    )}
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{content}</p>
                    {images && (
                      <div className="flex flex-col gap-3 mt-1">
                        {images.map(({ src, label }) => (
                          <div key={label} className="flex flex-col gap-1">
                            <div className="relative w-full overflow-hidden rounded-lg border border-slate-900/20 dark:border-white/10">
                              <Image src={src} alt={label} className="w-full h-auto object-contain" />
                            </div>
                            <p className="text-xs text-slate-400 dark:text-slate-500 text-center">{label}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {active.videoUrl && (
                  <a
                    href={active.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 px-3 py-1.5 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-50 hover:border-teal-500 dark:border-slate-700 dark:text-teal-400 dark:hover:border-teal-500 dark:hover:bg-teal-950/40 w-fit"
                  >
                    ▶ Watch Video
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
