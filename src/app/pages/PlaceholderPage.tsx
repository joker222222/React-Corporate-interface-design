export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden transition-colors duration-300">
      <div className="px-8 py-6 border-b border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h1>
      </div>
      <div className="flex-1 flex items-center justify-center p-8 bg-zinc-50/50 dark:bg-zinc-900/50">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 mb-6">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-zinc-900 dark:text-zinc-50 mb-2">Раздел в разработке</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
            Мы работаем над тем, чтобы сделать этот раздел удобным и полезным. Скоро здесь появится информация.
          </p>
        </div>
      </div>
    </div>
  );
}
