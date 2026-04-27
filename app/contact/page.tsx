export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Contact
      </h1>
      <p className="mt-2 text-zinc-500 dark:text-zinc-400">
        Get in touch — I'd love to chat.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-xl">
        {[
          {
            label: 'Email',
            value: 'jjhyoo3@gmail.com',
            href: 'mailto:jjhyoo3@gmail.com',
          },
          {
            label: 'LinkedIn',
            value: 'linkedin.com/in/joseph-yoo-7ab154198',
            href: 'https://www.linkedin.com/in/joseph-yoo-7ab154198/',
          },
          {
            label: 'GitHub',
            value: 'github.com/Joe-Yoo',
            href: 'https://github.com/Joe-Yoo',
          },
          {
            label: 'Phone',
            value: '646-361-4675',
            href: 'tel:6463614675',
          },
        ].map(({ label, value, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto') || href.startsWith('tel') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="flex flex-col gap-1 rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {label}
            </span>
            <span className="font-medium text-zinc-900 dark:text-zinc-50">{value}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
