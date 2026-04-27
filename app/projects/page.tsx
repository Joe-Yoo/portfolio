export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Projects
      </h1>
      <p className="mt-2 text-zinc-500 dark:text-zinc-400">
        Things I've built.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {[
          {
            title: 'Hurricane Path Uncertainty Visualization',
            description: 'Interactive D3.js hurricane path visualizer with user-controlled storm trajectories within NHC forecast cones. Renders dynamic wind, precipitation, and impact overlays that update in real time based on user input.',
            tags: ['HTML', 'CSS', 'JavaScript', 'D3.js'],
            period: 'Jan. 2026 – May 2026',
            href: '#',
          },
          {
            title: 'EID Image Classification Dashboard',
            description: 'Full-stack web application enabling users to annotate and classify earthquake damage images. Designed the interactive image gallery dashboard and integrated frontend components with the backend API.',
            tags: ['Python', 'JavaScript', 'React'],
            period: 'Aug. 2025 – Dec. 2025',
            href: '#',
          },
          {
            title: 'Georgia Tech — Rising Numbers Rising Standards',
            description: 'Web application showcasing interactive visualizations about Georgia Tech\'s demographics using datasets provided by Georgia Tech.',
            tags: ['TypeScript', 'React', 'Tableau'],
            period: 'Aug. 2025 – Dec. 2025',
            href: '#',
          },
          {
            title: 'PUGPortal',
            description: 'Cross-platform mobile app for organizing local pick-up sports games. Implemented the user account system for authentication, activity tracking, and game-stat logging.',
            tags: ['TypeScript', 'React Native', 'Firebase'],
            period: 'Jan. 2025 – May 2025',
            href: '#',
          },
          {
            title: 'CineMatch',
            description: 'Full-stack web application for tracking watched movies, managing wishlists, and generating recommendations. Implemented backend endpoints that streamlined TMDB API integration and frontend data retrieval.',
            tags: ['JavaScript', 'Java', 'React', 'GCP', 'Firebase'],
            period: 'Oct. 2023 – Nov. 2023',
            href: '#',
          },
        ].map(({ title, description, tags, period, href }) => (
          <a
            key={title}
            href={href}
            className="group flex flex-col gap-3 rounded-xl border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-semibold text-zinc-900 group-hover:text-black dark:text-zinc-50 dark:group-hover:text-white">
                {title}
              </h2>
              <span className="shrink-0 text-xs text-zinc-400">{period}</span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed dark:text-zinc-400">
              {description}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto pt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
