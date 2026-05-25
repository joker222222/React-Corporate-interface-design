import { useParams, Link } from "react-router";
import { ChevronLeft, CalendarDays } from "lucide-react";

export function Article() {
  const { id } = useParams(); // Получаем ID статьи из URL

  return (
    <div className="max-w-3xl mx-auto flex flex-col space-y-6 pb-10 w-full">
      <Link to="/news" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
        <ChevronLeft className="w-4 h-4" /> К списку новостей
      </Link>
      
      <div className="bg-white dark:bg-[#18181b] p-8 lg:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400 mb-6">
          <span className="px-3 py-1 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-full">
            Обновление
          </span>
          <div className="flex items-center gap-1">
            <CalendarDays className="w-4 h-4" />
            14 апреля 2026
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold text-zinc-900 dark:text-zinc-50 mb-6">
          Внедрение новой системы документооборота (Новость #{id})
        </h1>

        <div className="prose dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-400">
          <p>Здесь располагается полный текст статьи...</p>
          <p>С понедельника мы переходим на обновленную платформу Project Support. Это позволит ускорить обработку заявок на 30%.</p>
        </div>
      </div>
    </div>
  );
}