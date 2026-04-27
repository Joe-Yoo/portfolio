export default function DesignsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Designs
      </h1>
      <p className="mt-2 text-zinc-500 dark:text-zinc-400">
        UI/UX work and visual explorations.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Design One', description: 'A brief description of the design and its context.' },
          { title: 'Design Two', description: 'A brief description of the design and its context.' },
          { title: 'Design Three', description: 'A brief description of the design and its context.' },
          { title: 'Design Four', description: 'A brief description of the design and its context.' },
          { title: 'Design Five', description: 'A brief description of the design and its context.' },
          { title: 'Design Six', description: 'A brief description of the design and its context.' },
        ].map(({ title, description }) => (
          <div
            key={title}
            className="group flex flex-col gap-3 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800"
          >
            <div className="aspect-video bg-zinc-100 dark:bg-zinc-800" />
            <div className="px-4 pb-4">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
