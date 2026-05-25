import { Link } from "react-router";
import { ArrowRight, ChevronLeft } from "lucide-react";

export function News() {
  const newsList = [
    {
      id: 1,
      tag: "Обновление",
      tagColor: "blue",
      date: "14 апреля 2026",
      title: "Внедрение новой системы документооборота",
      desc: "С понедельника мы переходим на обновленную платформу Project Support для всех внутренних процессов..."
    },
    {
      id: 2,
      tag: "Достижения",
      tagColor: "emerald",
      date: "10 апреля 2026",
      title: "Итоги первого квартала: мы перевыполнили план!",
      desc: "Поздравляем команду с отличными результатами. Выручка компании выросла на 15% по сравнению с прошлым годом."
    },
    // Добавь сюда еще новости...
  ];

  return (
    <div className="flex flex-col space-y-8 pb-10 w-full">
      <div>
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50 mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Назад на главную
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Все новости</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsList.map((news) => (
          <div key={news.id} className={`bg-white dark:bg-[#18181b] p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between hover:border-${news.tagColor}-500/50 transition-colors`}>
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className={`px-3 py-1 bg-${news.tagColor}-50 dark:bg-${news.tagColor}-500/10 text-${news.tagColor}-600 dark:text-${news.tagColor}-400 text-xs font-medium rounded-full`}>
                  {news.tag}
                </span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">{news.date}</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">{news.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">{news.desc}</p>
            </div>
            <Link to={`/news/${news.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-auto pt-4">
              Читать далее <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}